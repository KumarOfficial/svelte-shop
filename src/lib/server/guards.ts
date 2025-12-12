import { redirect } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';

export function requireAuth(event: RequestEvent) {
	if (!event.locals.user) {
		throw redirect(303, '/login');
	}
	return event.locals.user;
}

export function requireStore(event: RequestEvent, currentStore: unknown) {
	requireAuth(event);
	if (!currentStore) {
		throw redirect(303, '/dashboard/stores?msg=select_store');
	}
	return currentStore;
}
