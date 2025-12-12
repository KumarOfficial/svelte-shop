import { error } from '@sveltejs/kit';
import { getDbFromPlatform, stores, products } from '$lib/server/db';
import { eq, and } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, platform }) => {
	const db = getDbFromPlatform(platform);

	const [store] = await db
		.select()
		.from(stores)
		.where(and(eq(stores.slug, params.slug), eq(stores.isActive, true)))
		.limit(1);

	if (!store) {
		error(404, 'Store not found');
	}

	const [product] = await db
		.select()
		.from(products)
		.where(and(
			eq(products.id, params.id),
			eq(products.storeId, store.id),
			eq(products.isActive, true)
		))
		.limit(1);

	if (!product) {
		error(404, 'Product not found');
	}

	return { store, product };
};
