import { z } from 'zod';
import { OPERATING_MODES, CURRENCIES, GENDERS } from '$lib/constants';

// Common
export const idSchema = z.string().uuid();
export const urlSchema = z.string().url().max(2048);
export const slugSchema = z.string().min(2).max(64).regex(/^[a-z0-9-]+$/, 'Only lowercase letters, numbers, and hyphens');

// Store
export const createStoreSchema = z.object({
	name: z.string().min(2).max(100).trim(),
	slug: slugSchema,
	description: z.string().max(500).optional(),
	operatingMode: z.enum(OPERATING_MODES)
});

export const storeIdSchema = z.string().uuid();

// Product
export const createProductSchema = z.object({
	referenceStoreId: z.string().uuid(),
	brandStoreId: z.string().uuid().nullable().optional(),
	title: z.string().min(1).max(500).trim(),
	description: z.string().max(5000).optional(),
	price: z.number().positive().max(1000000),
	currency: z.enum(CURRENCIES).default('USD'),
	originalUrl: urlSchema,
	imageUrl: urlSchema.optional(),
	category: z.string().max(100).optional(),
	subCategory: z.string().max(100).optional(),
	gender: z.enum(GENDERS).nullable().optional()
});

// Affiliate
export const addAffiliateIdSchema = z.object({
	platformStoreId: z.string().uuid(),
	affiliateId: z.string().min(1).max(200).trim()
});

export const updateAffiliateIdSchema = z.object({
	platformStoreId: z.string().uuid(),
	affiliateId: z.string().max(200).trim()
});

export const addCustomPlatformSchema = z.object({
	name: z.string().min(2).max(100).trim(),
	storeUrl: urlSchema,
	affiliateId: z.string().max(200).optional(),
	isWorldwide: z.boolean().default(true),
	shippingCountries: z.array(z.string().max(100)).optional()
});

// Brand
export const addBrandSchema = z.object({
	brandStoreId: z.string().uuid()
});

export const addCustomBrandSchema = z.object({
	name: z.string().min(2).max(100).trim(),
	storeUrl: urlSchema
});

// Fetch Product
export const fetchProductSchema = z.object({
	url: urlSchema
});

// Helper to parse FormData with Zod
export function parseFormData<T extends z.ZodType>(
	schema: T,
	formData: FormData
): { success: true; data: z.infer<T> } | { success: false; error: string } {
	const obj: Record<string, unknown> = {};
	
	for (const [key, value] of formData.entries()) {
		if (key === 'price') {
			obj[key] = parseFloat(value as string);
		} else if (key === 'isWorldwide') {
			obj[key] = value === 'on';
		} else if (key === 'shippingCountries') {
			if (!obj[key]) obj[key] = [];
			(obj[key] as string[]).push(value as string);
		} else if (value === '') {
			obj[key] = undefined;
		} else {
			obj[key] = value;
		}
	}

	const result = schema.safeParse(obj);
	
	if (!result.success) {
		const firstError = result.error.issues[0];
		return { success: false, error: `${firstError.path.join('.')}: ${firstError.message}` };
	}
	
	return { success: true, data: result.data };
}
