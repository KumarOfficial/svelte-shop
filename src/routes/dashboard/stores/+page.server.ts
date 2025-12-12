import { fail } from '@sveltejs/kit';
import { getDbFromPlatform, stores } from '$lib/server/db';
import { eq } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, platform }) => {
	const db = getDbFromPlatform(platform);

	const userStores = await db
		.select()
		.from(stores)
		.where(eq(stores.userId, locals.user!.id));

	return { stores: userStores };
};

export const actions: Actions = {
	create: async ({ request, locals, platform }) => {
		const db = getDbFromPlatform(platform);
		const formData = await request.formData();

		const name = formData.get('name') as string;
		const slug = formData.get('slug') as string;
		const operatingMode = formData.get('operatingMode') as 'affiliate' | 'dropship' | 'fullstore';
		const description = formData.get('description') as string;

		if (!name || !slug) {
			return fail(400, { error: 'Name and slug are required' });
		}

		// Check slug uniqueness
		const existing = await db.select().from(stores).where(eq(stores.slug, slug)).limit(1);
		if (existing.length > 0) {
			return fail(400, { error: 'Slug already taken' });
		}

		const [store] = await db
			.insert(stores)
			.values({
				userId: locals.user!.id,
				name,
				slug: slug.toLowerCase().replace(/[^a-z0-9-]/g, '-'),
				operatingMode: operatingMode || 'affiliate',
				description: description || null
			})
			.returning();

		return { success: true, store };
	},

	delete: async ({ request, locals, platform }) => {
		const db = getDbFromPlatform(platform);
		const formData = await request.formData();
		const storeId = formData.get('storeId') as string;

		await db
			.delete(stores)
			.where(eq(stores.id, storeId));

		return { success: true };
	}
};
