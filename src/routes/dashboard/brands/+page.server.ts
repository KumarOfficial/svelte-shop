import { fail } from '@sveltejs/kit';
import { getDbFromPlatform, stores } from '$lib/server/db';
import { eq } from 'drizzle-orm';
import { addBrandSchema, addCustomBrandSchema, parseFormData } from '$lib/server/validators';
import type { Actions, PageServerLoad } from './$types';

const getLogo = (domain: string) => `https://cdn.brandfetch.io/${domain}`;

export const load: PageServerLoad = async ({ parent, platform }) => {
	const { currentStore } = await parent();
	const db = getDbFromPlatform(platform);

	// Get all featured brands from DB
	const featuredBrands = await db
		.select()
		.from(stores)
		.where(eq(stores.featuredBrand, true));

	// Get current store's my_brand_stores
	const myBrandStores = currentStore?.myBrandStores || [];

	return {
		featuredBrands,
		myBrandStores
	};
};

export const actions: Actions = {
	addBrand: async ({ request, platform, cookies }) => {
		const db = getDbFromPlatform(platform);
		const formData = await request.formData();
		const currentStoreId = cookies.get('selected_store');

		if (!currentStoreId) {
			return fail(400, { error: 'No store selected' });
		}

		const parsed = parseFormData(addBrandSchema, formData);
		if (!parsed.success) {
			return fail(400, { error: parsed.error });
		}

		const { brandStoreId } = parsed.data;

		// Get current store
		const [currentStore] = await db
			.select()
			.from(stores)
			.where(eq(stores.id, currentStoreId))
			.limit(1);

		if (!currentStore) {
			return fail(400, { error: 'Store not found' });
		}

		// Add brand to my_brand_stores
		const myBrandStores = (currentStore.myBrandStores || []) as string[];
		if (!myBrandStores.includes(brandStoreId)) {
			myBrandStores.push(brandStoreId);

			await db
				.update(stores)
				.set({ myBrandStores, updatedAt: new Date() })
				.where(eq(stores.id, currentStoreId));
		}

		return { success: true };
	},

	addCustomBrand: async ({ request, platform, cookies }) => {
		const db = getDbFromPlatform(platform);
		const formData = await request.formData();
		const currentStoreId = cookies.get('selected_store');

		const parsed = parseFormData(addCustomBrandSchema, formData);
		if (!parsed.success) {
			return fail(400, { error: parsed.error });
		}

		const { name, storeUrl } = parsed.data;

		// Check if store_url already exists
		const existingByUrl = await db
			.select()
			.from(stores)
			.where(eq(stores.storeUrl, storeUrl))
			.limit(1);

		if (existingByUrl.length > 0) {
			// Store URL exists, just add to user's brands if they have a store
			if (currentStoreId) {
				const [currentStore] = await db
					.select()
					.from(stores)
					.where(eq(stores.id, currentStoreId))
					.limit(1);

				if (currentStore) {
					const myBrandStores = (currentStore.myBrandStores || []) as string[];
					if (!myBrandStores.includes(existingByUrl[0].id)) {
						myBrandStores.push(existingByUrl[0].id);
						await db
							.update(stores)
							.set({ myBrandStores, updatedAt: new Date() })
							.where(eq(stores.id, currentStoreId));
					}
				}
			}
			return { success: true, brand: existingByUrl[0] };
		}

		// Generate slug from name
		const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

		// Check if slug exists
		const existingBySlug = await db
			.select()
			.from(stores)
			.where(eq(stores.slug, slug))
			.limit(1);

		const finalSlug = existingBySlug.length > 0 ? `${slug}-${Date.now()}` : slug;

		// Extract domain for logo using Brandfetch
		let logoUrl = null;
		try {
			const url = new URL(storeUrl);
			const domain = url.hostname.replace('www.', '');
			logoUrl = getLogo(domain);
		} catch {}

		// Create featured brand store
		const [newBrand] = await db
			.insert(stores)
			.values({
				slug: finalSlug,
				name,
				storeUrl,
				logoUrl,
				themeColor: '#6366F1',
				operatingMode: 'affiliate',
				featuredBrand: true,
				featured: true,
				isWorldwide: true
			})
			.returning();

		// Add to user's my_brand_stores if they have a store selected
		if (currentStoreId) {
			const [currentStore] = await db
				.select()
				.from(stores)
				.where(eq(stores.id, currentStoreId))
				.limit(1);

			if (currentStore) {
				const myBrandStores = (currentStore.myBrandStores || []) as string[];
				myBrandStores.push(newBrand.id);

				await db
					.update(stores)
					.set({ myBrandStores, updatedAt: new Date() })
					.where(eq(stores.id, currentStoreId));
			}
		}

		return { success: true, brand: newBrand };
	},

	// Remove brand from user's store
	removeBrand: async ({ request, platform, cookies }) => {
		const db = getDbFromPlatform(platform);
		const formData = await request.formData();
		const currentStoreId = cookies.get('selected_store');
		const brandStoreId = formData.get('brandStoreId') as string;

		if (!currentStoreId || !brandStoreId) {
			return fail(400, { error: 'Missing required fields' });
		}

		const [currentStore] = await db
			.select()
			.from(stores)
			.where(eq(stores.id, currentStoreId))
			.limit(1);

		if (!currentStore) {
			return fail(400, { error: 'Store not found' });
		}

		const myBrandStores = (currentStore.myBrandStores || []) as string[];
		const filtered = myBrandStores.filter(id => id !== brandStoreId);

		await db
			.update(stores)
			.set({ myBrandStores: filtered, updatedAt: new Date() })
			.where(eq(stores.id, currentStoreId));

		return { success: true };
	}
};
