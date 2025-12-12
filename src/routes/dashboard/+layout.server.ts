import { getDbFromPlatform, stores } from '$lib/server/db';
import { requireAuth } from '$lib/server/guards';
import { STORE_COOKIE_NAME, STORE_COOKIE_MAX_AGE } from '$lib/constants';
import { eq } from 'drizzle-orm';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async (event) => {
	const user = requireAuth(event);
	const { platform, cookies, url } = event;
	const db = getDbFromPlatform(platform);

	const userStores = await db
		.select()
		.from(stores)
		.where(eq(stores.userId, user.id));

	let selectedStoreId = url.searchParams.get('store') || cookies.get(STORE_COOKIE_NAME);
	let currentStore = userStores.find((s) => s.id === selectedStoreId);

	if (!currentStore && userStores.length > 0) {
		currentStore = userStores[0];
		selectedStoreId = currentStore.id;
	}

	if (selectedStoreId) {
		cookies.set(STORE_COOKIE_NAME, selectedStoreId, {
			path: '/dashboard',
			maxAge: STORE_COOKIE_MAX_AGE
		});
	}

	return {
		user,
		stores: userStores,
		currentStore: currentStore ?? null
	};
};
