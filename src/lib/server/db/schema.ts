import { integer, real, sqliteTable, text, index } from 'drizzle-orm/sqlite-core';
import { relations } from 'drizzle-orm';

// Users table
export const users = sqliteTable('users', {
	id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
	workosUserId: text('workos_user_id').unique().notNull(),
	email: text('email').unique().notNull(),
	name: text('name'),
	avatarUrl: text('avatar_url'),
	subscriptionTier: text('subscription_tier', { enum: ['free', 'starter', 'pro'] }).default('free'),
	subscriptionExpiresAt: integer('subscription_expires_at', { mode: 'timestamp_ms' }),
	createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date()),
	updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date())
});

// Stores table (user stores + featured platform/brand stores)
export const stores = sqliteTable(
	'stores',
	{
		id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
		userId: text('user_id').references(() => users.id, { onDelete: 'cascade' }),
		slug: text('slug').unique().notNull(),
		name: text('name').notNull(),
		title: text('title'),
		subtitle: text('subtitle'),
		excerpt: text('excerpt'),
		description: text('description'),
		storeUrl: text('store_url').unique(),
		logoUrl: text('logo_url'),
		faviconUrl: text('favicon_url'),
		bannerUrl: text('banner_url'),
		themeColor: text('theme_color').default('#000000'),
		operatingMode: text('operating_mode', { enum: ['affiliate', 'dropship', 'fullstore'] })
			.notNull()
			.default('affiliate'),
		featured: integer('featured', { mode: 'boolean' }).default(false),
		featuredBrand: integer('featured_brand', { mode: 'boolean' }).default(false),
		shippingCountries: text('shipping_countries', { mode: 'json' }).$type<string[]>(),
		isWorldwide: integer('is_worldwide', { mode: 'boolean' }).default(false),
		defaultAffiliateId: text('default_affiliate_id'),
		myAffiliateIds: text('my_affiliate_ids', { mode: 'json' }).$type<
			{ storeId: string; affiliateId: string }[]
		>(),
		myBrandStores: text('my_brand_stores', { mode: 'json' }).$type<string[]>(),
		isActive: integer('is_active', { mode: 'boolean' }).default(true),
		createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date()),
		updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date())
	},
	(table) => [
		index('idx_stores_featured').on(table.featured),
		index('idx_stores_featured_brand').on(table.featuredBrand),
		index('idx_stores_slug').on(table.slug)
	]
);

// Products table
export const products = sqliteTable(
	'products',
	{
		id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
		userId: text('user_id')
			.notNull()
			.references(() => users.id, { onDelete: 'cascade' }),
		storeId: text('store_id')
			.notNull()
			.references(() => stores.id, { onDelete: 'cascade' }),
		referenceStoreId: text('reference_store_id').references(() => stores.id),
		brandStoreId: text('brand_store_id').references(() => stores.id),
		defaultAffiliateId: text('default_affiliate_id'),
		myAffiliateId: text('my_affiliate_id'),
		title: text('title').notNull(),
		description: text('description'),
		aiEnhancedDescription: text('ai_enhanced_description'),
		currentPrice: real('current_price').notNull(),
		currency: text('currency').default('USD'),
		originalUrl: text('original_url').notNull(),
		platform: text('platform').notNull(),
		imageUrls: text('image_urls', { mode: 'json' }).$type<string[]>(),
		productSku: text('product_sku'),
		category: text('category'),
		subCategory: text('sub_category'),
		gender: text('gender', { enum: ['men', 'women', 'boy', 'girl', 'kid', 'unisex'] }),
		tags: text('tags', { mode: 'json' }).$type<string[]>(),
		isActive: integer('is_active', { mode: 'boolean' }).default(true),
		createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date()),
		updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date())
	},
	(table) => [
		index('idx_products_store').on(table.storeId),
		index('idx_products_reference').on(table.referenceStoreId),
		index('idx_products_brand').on(table.brandStoreId)
	]
);

// Analytics table (optimized for batched updates)
export const analytics = sqliteTable(
	'analytics',
	{
		id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
		productId: text('product_id')
			.notNull()
			.references(() => products.id, { onDelete: 'cascade' }),
		uniqueVisitors: integer('unique_visitors').default(0),
		uniqueVisitors7d: text('unique_visitors_7d', { mode: 'json' }).$type<number[]>(),
		uniqueVisitors30d: text('unique_visitors_30d', { mode: 'json' }).$type<number[]>(),
		uniqueVisitors12m: text('unique_visitors_12m', { mode: 'json' }).$type<number[]>(),
		uniqueVisitorsLifetime: text('unique_visitors_lifetime', { mode: 'json' }).$type<
			Record<string, number>
		>(),
		ctaClicks: integer('cta_clicks').default(0),
		ctaClicks7d: text('cta_clicks_7d', { mode: 'json' }).$type<number[]>(),
		ctaClicks30d: text('cta_clicks_30d', { mode: 'json' }).$type<number[]>(),
		ctaClicks12m: text('cta_clicks_12m', { mode: 'json' }).$type<number[]>(),
		ctaClicksLifetime: text('cta_clicks_lifetime', { mode: 'json' }).$type<
			Record<string, number>
		>(),
		updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date())
	},
	(table) => [index('idx_analytics_product').on(table.productId)]
);

// Orders table
export const orders = sqliteTable(
	'orders',
	{
		id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
		storeId: text('store_id')
			.notNull()
			.references(() => stores.id, { onDelete: 'cascade' }),
		customerEmail: text('customer_email').notNull(),
		customerName: text('customer_name'),
		shippingAddress: text('shipping_address'),
		shippingCountry: text('shipping_country'),
		totalAmount: real('total_amount').notNull(),
		currency: text('currency').notNull(),
		quantity: integer('quantity').default(1),
		status: text('status', {
			enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded']
		}).default('pending'),
		paymentIntentId: text('payment_intent_id'),
		products: text('products', { mode: 'json' }).$type<
			{ productId: string; quantity: number; price: number }[]
		>(),
		createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date()),
		updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date())
	},
	(table) => [index('idx_orders_store').on(table.storeId)]
);

// AI processing queue
export const aiProcessingQueue = sqliteTable(
	'ai_processing_queue',
	{
		id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
		productId: text('product_id')
			.notNull()
			.references(() => products.id, { onDelete: 'cascade' }),
		status: text('status', { enum: ['pending', 'processing', 'completed', 'failed'] }).default(
			'pending'
		),
		taskType: text('task_type', { enum: ['enhance_description', 'categorize', 'generate_tags'] }).notNull(),
		retryCount: integer('retry_count').default(0),
		errorMessage: text('error_message'),
		createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date()),
		processedAt: integer('processed_at', { mode: 'timestamp_ms' })
	},
	(table) => [index('idx_ai_queue_status').on(table.status)]
);

// Sessions table for auth
export const sessions = sqliteTable('sessions', {
	id: text('id').primaryKey(),
	userId: text('user_id')
		.notNull()
		.references(() => users.id, { onDelete: 'cascade' }),
	expiresAt: integer('expires_at', { mode: 'timestamp_ms' }).notNull(),
	createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date())
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
	stores: many(stores),
	products: many(products),
	sessions: many(sessions)
}));

export const storesRelations = relations(stores, ({ one, many }) => ({
	user: one(users, { fields: [stores.userId], references: [users.id] }),
	products: many(products),
	orders: many(orders)
}));

export const productsRelations = relations(products, ({ one, many }) => ({
	user: one(users, { fields: [products.userId], references: [users.id] }),
	store: one(stores, { fields: [products.storeId], references: [stores.id] }),
	referenceStore: one(stores, { fields: [products.referenceStoreId], references: [stores.id] }),
	brandStore: one(stores, { fields: [products.brandStoreId], references: [stores.id] }),
	analytics: many(analytics),
	aiQueue: many(aiProcessingQueue)
}));

export const analyticsRelations = relations(analytics, ({ one }) => ({
	product: one(products, { fields: [analytics.productId], references: [products.id] })
}));

export const ordersRelations = relations(orders, ({ one }) => ({
	store: one(stores, { fields: [orders.storeId], references: [stores.id] })
}));

export const aiProcessingQueueRelations = relations(aiProcessingQueue, ({ one }) => ({
	product: one(products, { fields: [aiProcessingQueue.productId], references: [products.id] })
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
	user: one(users, { fields: [sessions.userId], references: [users.id] })
}));

// Type exports
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Store = typeof stores.$inferSelect;
export type NewStore = typeof stores.$inferInsert;
export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type Analytics = typeof analytics.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
export type AiProcessingQueue = typeof aiProcessingQueue.$inferSelect;
export type Session = typeof sessions.$inferSelect;
