import { redirect, error, isRedirect, isHttpError } from '@sveltejs/kit';
import { handleCallback } from '$lib/server/auth';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async (event) => {
	const code = event.url.searchParams.get('code');

	if (!code) {
		error(400, 'Missing authorization code');
	}

	try {
		await handleCallback(event, code);
	} catch (err) {
		if (isRedirect(err) || isHttpError(err)) throw err;
		console.error('Auth callback error:', err);
		error(500, 'Authentication failed');
	}

	redirect(302, '/dashboard');
};
