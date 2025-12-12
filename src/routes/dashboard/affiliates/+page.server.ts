import { fail } from '@sveltejs/kit';
import { getDbFromPlatform, stores } from '$lib/server/db';
import { eq, and, or, sql } from 'drizzle-orm';
import { addAffiliateIdSchema, updateAffiliateIdSchema, addCustomPlatformSchema, parseFormData } from '$lib/server/validators';
import type { Actions, PageServerLoad } from './$types';

const getLogo = (domain: string) => `https://cdn.brandfetch.io/${domain}`;

const COUNTRIES = [
	'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'India',
	'Japan', 'China', 'Brazil', 'Mexico', 'Italy', 'Spain', 'Netherlands', 'Singapore',
	'United Arab Emirates', 'Saudi Arabia', 'South Korea', 'Indonesia', 'Thailand'
];

export const load: PageServerLoad = async ({ parent, platform }) => {
	const { currentStore } = await parent();
	const db = getDbFromPlatform(platform);

	// Get featured platforms (not brands) - sorted by name
	const featuredPlatforms = await db
		.select()
		.from(stores)
		.where(and(
			eq(stores.featured, true),
			or(eq(stores.featuredBrand, false), sql`${stores.featuredBrand} IS NULL`)
		));

	const myAffiliateIds = currentStore?.myAffiliateIds || [];

	return {
		featuredPlatforms,
		myAffiliateIds,
		countries: COUNTRIES
	};
};

export const actions: Actions = {
	addAffiliateId: async ({ request, platform, cookies }) => {
		const db = getDbFromPlatform(platform);
		const formData = await request.formData();
		const currentStoreId = cookies.get('selected_store');

		if (!currentStoreId) {
			return fail(400, { error: 'No store selected' });
		}

		const parsed = parseFormData(addAffiliateIdSchema, formData);
		if (!parsed.success) {
			return fail(400, { error: parsed.error });
		}

		const { platformStoreId, affiliateId } = parsed.data;

		// Get current store
		const [currentStore] = await db
			.select()
			.from(stores)
			.where(eq(stores.id, currentStoreId))
			.limit(1);

		if (!currentStore) {
			return fail(400, { error: 'Store not found' });
		}

		// Update my_affiliate_ids - add or update the affiliate ID for this platform
		const myAffiliateIds = (currentStore.myAffiliateIds || []) as { storeId: string; affiliateId: string }[];
		const existingIndex = myAffiliateIds.findIndex(a => a.storeId === platformStoreId);

		if (existingIndex >= 0) {
			myAffiliateIds[existingIndex].affiliateId = affiliateId;
		} else {
			myAffiliateIds.push({ storeId: platformStoreId, affiliateId });
		}

		await db
			.update(stores)
			.set({ myAffiliateIds, updatedAt: new Date() })
			.where(eq(stores.id, currentStoreId));

		return { success: true };
	},

	addCustomPlatform: async ({ request, platform, cookies }) => {
		const db = getDbFromPlatform(platform);
		const formData = await request.formData();
		const currentStoreId = cookies.get('selected_store');

		const parsed = parseFormData(addCustomPlatformSchema, formData);
		if (!parsed.success) {
			return fail(400, { error: parsed.error });
		}

		const { name, storeUrl, affiliateId, isWorldwide, shippingCountries } = parsed.data;

		// Generate slug from name
		const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

		// Check if slug exists
		const existing = await db
			.select()
			.from(stores)
			.where(eq(stores.slug, slug))
			.limit(1);

		if (existing.length > 0) {
			return fail(400, { error: 'A platform with this name already exists' });
		}

		// Extract domain for logo using Brandfetch
		let logoUrl = null;
		try {
			const url = new URL(storeUrl);
			const domain = url.hostname.replace('www.', '');
			logoUrl = getLogo(domain);
		} catch {}

		// Create featured store (no user_id - it's a system/featured platform)
		const [newPlatform] = await db
			.insert(stores)
			.values({
				slug,
				name,
				description: storeUrl,
				logoUrl,
				themeColor: '#6366F1',
				operatingMode: 'affiliate',
				shippingCountries: isWorldwide ? null : shippingCountries,
				isWorldwide,
				featured: true
			})
			.returning();

		// If user has a store selected and provided affiliate ID, add to their my_affiliate_ids
		if (currentStoreId && affiliateId) {
			const [currentStore] = await db
				.select()
				.from(stores)
				.where(eq(stores.id, currentStoreId))
				.limit(1);

			if (currentStore) {
				const myAffiliateIds = (currentStore.myAffiliateIds || []) as { storeId: string; affiliateId: string }[];
				myAffiliateIds.push({ storeId: newPlatform.id, affiliateId });

				await db
					.update(stores)
					.set({ myAffiliateIds, updatedAt: new Date() })
					.where(eq(stores.id, currentStoreId));
			}
		}

		return { success: true, platform: newPlatform };
	},

	updateAffiliateId: async ({ request, platform, cookies }) => {
		const db = getDbFromPlatform(platform);
		const formData = await request.formData();
		const currentStoreId = cookies.get('selected_store');

		if (!currentStoreId) {
			return fail(400, { error: 'No store selected' });
		}

		const parsed = parseFormData(updateAffiliateIdSchema, formData);
		if (!parsed.success) {
			return fail(400, { error: parsed.error });
		}

		const { platformStoreId, affiliateId } = parsed.data;

		const [currentStore] = await db
			.select()
			.from(stores)
			.where(eq(stores.id, currentStoreId))
			.limit(1);

		if (!currentStore) {
			return fail(400, { error: 'Store not found' });
		}

		const myAffiliateIds = (currentStore.myAffiliateIds || []) as { storeId: string; affiliateId: string }[];
		const existingIndex = myAffiliateIds.findIndex(a => a.storeId === platformStoreId);

		if (affiliateId) {
			if (existingIndex >= 0) {
				myAffiliateIds[existingIndex].affiliateId = affiliateId;
			} else {
				myAffiliateIds.push({ storeId: platformStoreId, affiliateId });
			}
		} else {
			// Remove if empty
			if (existingIndex >= 0) {
				myAffiliateIds.splice(existingIndex, 1);
			}
		}

		await db
			.update(stores)
			.set({ myAffiliateIds, updatedAt: new Date() })
			.where(eq(stores.id, currentStoreId));

		return { success: true };
	},

	// Remove affiliate ID for a platform
	removeAffiliateId: async ({ request, platform, cookies }) => {
		const db = getDbFromPlatform(platform);
		const formData = await request.formData();
		const currentStoreId = cookies.get('selected_store');
		const platformStoreId = formData.get('platformStoreId') as string;

		if (!currentStoreId || !platformStoreId) {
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

		const myAffiliateIds = (currentStore.myAffiliateIds || []) as { storeId: string; affiliateId: string }[];
		const filtered = myAffiliateIds.filter(a => a.storeId !== platformStoreId);

		await db
			.update(stores)
			.set({ myAffiliateIds: filtered, updatedAt: new Date() })
			.where(eq(stores.id, currentStoreId));

		return { success: true };
	}
};
