import type { Handle, HandleServerError } from '@sveltejs/kit';
import { getSession } from '$lib/server/auth';
import { logger } from '$lib/server/logger';

export const handle: Handle = async ({ event, resolve }) => {
	const requestId = crypto.randomUUID();
	event.locals.requestId = requestId;
	event.locals.user = await getSession(event);

	const response = await resolve(event);

	// Security headers
	response.headers.set('X-Request-ID', requestId);
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('X-Frame-Options', 'DENY');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

	return response;
};

export const handleError: HandleServerError = async ({ error, event }) => {
	const requestId = event.locals.requestId || 'unknown';
	const userId = event.locals.user?.id;

	logger.error('Unhandled error', error, { requestId, userId, path: event.url.pathname });

	return {
		message: 'An unexpected error occurred',
		code: 'INTERNAL_ERROR'
	};
};
