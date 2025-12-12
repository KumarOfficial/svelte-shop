import { getDbFromPlatform, users, sessions } from './db';
import { eq } from 'drizzle-orm';
import { SESSION_COOKIE_NAME, SESSION_MAX_AGE } from '$lib/constants';
import type { RequestEvent } from '@sveltejs/kit';

export type AuthUser = {
	id: string;
	email: string;
	name: string | null;
	avatarUrl: string | null;
	subscriptionTier: 'free' | 'starter' | 'pro';
};

const WORKOS_API_BASE = 'https://api.workos.com';

type WorkOSUser = {
	id: string;
	email: string;
	first_name: string | null;
	last_name: string | null;
	profile_picture_url: string | null;
};

type WorkOSAuthResponse = {
	user: WorkOSUser;
	access_token: string;
	refresh_token: string;
};

export function getAuthorizationUrl(platform: App.Platform, redirectUri?: string): string {
	const clientId = platform.env.WORKOS_CLIENT_ID;
	const redirect = redirectUri ?? 'http://localhost:5173/callback';

	const params = new URLSearchParams({
		client_id: clientId,
		redirect_uri: redirect,
		response_type: 'code',
		provider: 'authkit'
	});

	return `${WORKOS_API_BASE}/user_management/authorize?${params.toString()}`;
}

async function exchangeCodeForUser(
	code: string,
	clientId: string,
	apiKey: string
): Promise<WorkOSUser> {
	const response = await fetch(`${WORKOS_API_BASE}/user_management/authenticate`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			grant_type: 'authorization_code',
			client_id: clientId,
			client_secret: apiKey,
			code
		})
	});

	if (!response.ok) {
		const error = await response.text();
		throw new Error(`WorkOS auth failed: ${error}`);
	}

	const data: WorkOSAuthResponse = await response.json();
	return data.user;
}

export async function handleCallback(
	event: RequestEvent,
	code: string
): Promise<{ user: AuthUser; sessionId: string }> {
	const { platform, cookies } = event;
	if (!platform) throw new Error('Platform not available');

	const db = getDbFromPlatform(platform);
	const workosUser = await exchangeCodeForUser(
		code,
		platform.env.WORKOS_CLIENT_ID,
		platform.env.WORKOS_API_KEY
	);

	// Upsert user - check by workos_user_id OR email
	let [user] = await db
		.select()
		.from(users)
		.where(eq(users.workosUserId, workosUser.id))
		.limit(1);

	if (!user) {
		[user] = await db
			.select()
			.from(users)
			.where(eq(users.email, workosUser.email))
			.limit(1);
	}

	const userName = workosUser.first_name
		? `${workosUser.first_name} ${workosUser.last_name ?? ''}`.trim()
		: null;

	if (!user) {
		[user] = await db
			.insert(users)
			.values({
				workosUserId: workosUser.id,
				email: workosUser.email,
				name: userName,
				avatarUrl: workosUser.profile_picture_url
			})
			.returning();
	} else {
		await db
			.update(users)
			.set({
				workosUserId: workosUser.id,
				email: workosUser.email,
				name: userName,
				avatarUrl: workosUser.profile_picture_url,
				updatedAt: new Date()
			})
			.where(eq(users.id, user.id));
	}

	// Create session
	const sessionId = crypto.randomUUID();
	const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000);

	await db.insert(sessions).values({
		id: sessionId,
		userId: user.id,
		expiresAt
	});

	cookies.set(SESSION_COOKIE_NAME, sessionId, {
		path: '/',
		httpOnly: true,
		secure: true,
		sameSite: 'lax',
		maxAge: SESSION_MAX_AGE
	});

	return {
		user: {
			id: user.id,
			email: user.email,
			name: user.name,
			avatarUrl: user.avatarUrl,
			subscriptionTier: (user.subscriptionTier as AuthUser['subscriptionTier']) ?? 'free'
		},
		sessionId
	};
}

export async function getSession(event: RequestEvent): Promise<AuthUser | null> {
	const { platform, cookies } = event;
	if (!platform) return null;

	const sessionId = cookies.get(SESSION_COOKIE_NAME);
	if (!sessionId) return null;

	const db = getDbFromPlatform(platform);

	const [session] = await db
		.select()
		.from(sessions)
		.where(eq(sessions.id, sessionId))
		.limit(1);

	if (!session || session.expiresAt < new Date()) {
		if (session) {
			await db.delete(sessions).where(eq(sessions.id, sessionId));
		}
		cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
		return null;
	}

	const [user] = await db
		.select()
		.from(users)
		.where(eq(users.id, session.userId))
		.limit(1);

	if (!user) {
		await db.delete(sessions).where(eq(sessions.id, sessionId));
		cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
		return null;
	}

	return {
		id: user.id,
		email: user.email,
		name: user.name,
		avatarUrl: user.avatarUrl,
		subscriptionTier: (user.subscriptionTier as AuthUser['subscriptionTier']) ?? 'free'
	};
}

export async function logout(event: RequestEvent): Promise<void> {
	const { platform, cookies } = event;
	const sessionId = cookies.get(SESSION_COOKIE_NAME);

	if (sessionId && platform) {
		const db = getDbFromPlatform(platform);
		await db.delete(sessions).where(eq(sessions.id, sessionId));
	}

	cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
}

export function requireAuth(user: AuthUser | null): asserts user is AuthUser {
	if (!user) {
		throw new Error('UNAUTHORIZED');
	}
}
