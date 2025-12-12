import { redirect } from '@sveltejs/kit';
import { getAuthorizationUrl } from '$lib/server/auth';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, platform }) => {
	if (locals.user) {
		redirect(302, '/dashboard');
	}

	if (!platform) {
		return { authUrl: '#' };
	}

	const authUrl = getAuthorizationUrl(platform);
	return { authUrl };
};
