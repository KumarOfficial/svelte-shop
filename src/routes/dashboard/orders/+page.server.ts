import { getDbFromPlatform, orders } from '$lib/server/db';
import { eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent, platform }) => {
	const { currentStore } = await parent();

	if (!currentStore) {
		return { orders: [] };
	}

	const db = getDbFromPlatform(platform);

	const storeOrders = await db
		.select()
		.from(orders)
		.where(eq(orders.storeId, currentStore.id));

	return { orders: storeOrders };
};
