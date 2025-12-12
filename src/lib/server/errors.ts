import { error } from '@sveltejs/kit';

export class AppError extends Error {
	constructor(
		message: string,
		public statusCode: number = 500,
		public code?: string
	) {
		super(message);
		this.name = 'AppError';
	}
}

export function notFound(message = 'Not found') {
	return error(404, { message });
}

export function unauthorized(message = 'Unauthorized') {
	return error(401, { message });
}

export function forbidden(message = 'Forbidden') {
	return error(403, { message });
}

export function badRequest(message = 'Bad request') {
	return error(400, { message });
}
