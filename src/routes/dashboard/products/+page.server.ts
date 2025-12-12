import { fail } from '@sveltejs/kit';
import { getDbFromPlatform, products, stores } from '$lib/server/db';
import { eq } from 'drizzle-orm';
import { createProductSchema, parseFormData } from '$lib/server/validators';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent, platform }) => {
	const { currentStore } = await parent();
	const db = getDbFromPlatform(platform);

	// Get featured platforms for the platform selector
	const featuredPlatforms = await db
		.select()
		.from(stores)
		.where(eq(stores.featured, true));

	// Get featured brands
	const featuredBrands = await db
		.select()
		.from(stores)
		.where(eq(stores.featuredBrand, true));

	// Get user's configured affiliate IDs and brands from their current store
	const myAffiliateIds = (currentStore?.myAffiliateIds || []) as { storeId: string; affiliateId: string }[];
	const myBrandStores = (currentStore?.myBrandStores || []) as string[];

	// Filter to only show platforms user has configured affiliate IDs for
	const configuredPlatforms = featuredPlatforms.filter(p => 
		myAffiliateIds.some(a => a.storeId === p.id)
	);

	// Filter to only show brands user has added
	const configuredBrands = featuredBrands.filter(b => myBrandStores.includes(b.id));

	if (!currentStore) {
		return { products: [], platforms: configuredPlatforms, brands: configuredBrands };
	}

	const storeProducts = await db
		.select()
		.from(products)
		.where(eq(products.storeId, currentStore.id));

	return {
		products: storeProducts,
		platforms: configuredPlatforms,
		brands: configuredBrands
	};
};

export const actions: Actions = {
	create: async ({ request, platform, cookies, locals }) => {
		const db = getDbFromPlatform(platform);
		const formData = await request.formData();
		const currentStoreId = cookies.get('selected_store');

		if (!currentStoreId) {
			return fail(400, { error: 'No store selected' });
		}

		const parsed = parseFormData(createProductSchema, formData);
		if (!parsed.success) {
			return fail(400, { error: parsed.error });
		}

		const { referenceStoreId, brandStoreId, title, description, price, currency, originalUrl, imageUrl, category, subCategory, gender } = parsed.data;

		// Get the reference store (platform) for default_affiliate_id and name
		const [refStore] = await db
			.select()
			.from(stores)
			.where(eq(stores.id, referenceStoreId))
			.limit(1);

		// Get user's current store to find their affiliate ID for this platform
		const [currentStore] = await db
			.select()
			.from(stores)
			.where(eq(stores.id, currentStoreId))
			.limit(1);

		// Get user's affiliate ID for this platform from my_affiliate_ids
		const myAffiliateIds = (currentStore?.myAffiliateIds || []) as { storeId: string; affiliateId: string }[];
		const userAffiliateEntry = myAffiliateIds.find(a => a.storeId === referenceStoreId);
		const myAffiliateId = userAffiliateEntry?.affiliateId || null;

		// Get platform's default affiliate ID
		const defaultAffiliateId = refStore?.defaultAffiliateId || null;

		const [product] = await db
			.insert(products)
			.values({
				userId: locals.user!.id,
				storeId: currentStoreId,
				referenceStoreId,
				brandStoreId,
				defaultAffiliateId,
				myAffiliateId,
				title,
				description: description || null,
				currentPrice: price,
				currency,
				originalUrl,
				platform: refStore?.name || 'other',
				imageUrls: imageUrl ? [imageUrl] : null,
				category: category ?? null,
				subCategory: subCategory ?? null,
				gender: gender ?? null
			})
			.returning();

		return { success: true, product };
	},

	delete: async ({ request, platform }) => {
		const db = getDbFromPlatform(platform);
		const formData = await request.formData();
		const productId = formData.get('productId') as string;

		await db
			.delete(products)
			.where(eq(products.id, productId));

		return { success: true };
	}
};
