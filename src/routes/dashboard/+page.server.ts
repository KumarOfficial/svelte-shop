import { getDbFromPlatform, products } from '$lib/server/db';
import { eq, sql, and } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent, platform }) => {
	const { currentStore } = await parent();
	
	if (!currentStore) {
		return { stats: { products: 0, views: 0, clicks: 0 } };
	}

	const db = getDbFromPlatform(platform);

	const [productCount] = await db
		.select({ count: sql<number>`count(*)` })
		.from(products)
		.where(eq(products.storeId, currentStore.id));

	return {
		stats: {
			products: Number(productCount?.count ?? 0),
			views: 0,
			clicks: 0
		}
	};
};
