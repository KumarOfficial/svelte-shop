import { redirect } from '@sveltejs/kit';
import { logout } from '$lib/server/auth';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async (event) => {
	await logout(event);
	redirect(302, '/');
};

export const GET: RequestHandler = async (event) => {
	await logout(event);
	redirect(302, '/');
};
