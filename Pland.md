# Implementation Plan - Multi-Tenant Store Platform

> User can create: Affiliate Storefront, Dropshipping Storefront, or Shopify-like proper store setup

## Phase 1: Project Foundation & Setup [COMPLETED]
- [x] SvelteKit project with TypeScript
- [x] Tailwind CSS v4 with shadcn-svelte theming (@theme inline)
- [x] shadcn-svelte UI components (bits-ui, tailwind-variants, lucide-svelte)
- [x] mode-watcher for dark mode support
- [x] tw-animate-css for animations
- [x] design-system.ts with unified styles and variants
- [x] Base UI components (Button, Card, Input, Badge, ThemeToggle)
- [x] wrangler.toml for Cloudflare Workers
- [x] app.d.ts with Platform types (Turso, WorkOS, Cloudflare AI, R2, KV)
- [x] .env.example with all required keys
- [x] lib/utils.ts with cn() helper and utilities

## Phase 2: Database Setup (Turso) [COMPLETED]
- [x] Full database schema implemented (users, stores, products, analytics, orders, ai_processing_queue, sessions)
- [x] Drizzle ORM with relations and type exports
- [x] Indexes for performance (stores, products, analytics, orders, ai_queue)
- [x] Edge-compatible db client using @libsql/client/web
- [x] getDbFromPlatform() helper for Cloudflare Workers
- [x] drizzle.config.ts configured for Turso dialect
- [ ] Run `npm run db:push` with valid database auth token (use: `turso db tokens create <db-name>`)

## Phase 3: Authentication (WorkOS) [COMPLETED]
- [x] WorkOS SDK installed (@workos-inc/node)
- [x] `src/lib/server/auth.ts` - AuthKit integration with session management
- [x] `src/hooks.server.ts` - Auth middleware populates locals.user
- [x] Auth routes: `/login`, `/callback`, `/logout`
- [x] Protected dashboard layout with redirect
- [x] User upsert on login, session stored in DB
- [x] Root layout passes user to all pages

## Phase 4: Store & Product Management [COMPLETED]
- [x] `/dashboard/stores` - List user stores
- [x] Store creation form with name, slug, type, description
- [x] Store CRUD server actions
- [x] `/dashboard/products` - List user products
- [x] Product creation form (store, title, URL, price, image, category)
- [x] `/store/[slug]` - Public store page
- [x] `/store/[slug]/product/[id]` - Public product page with buy button

## Phase 5: Shopify-like Dashboard [COMPLETED]
- [x] Sidebar navigation (Products, Orders, Analytics, Affiliates, Customers, Settings)
- [x] Dashboard header with search, notifications, user profile
- [x] Dashboard home with stats cards scoped to selected store
- [x] Analytics page with metrics
- [x] Orders management page
- [x] Settings page (profile, subscription, danger zone)
- [x] Affiliates page (Amazon, eBay, AliExpress settings)
- [x] Customers page (placeholder)
- [x] Store selector dropdown in sidebar (Shopify-style)
- [x] Store selection persisted in cookie
- [x] All dashboard pages scoped to selected store

## Phase 5: Core Utility Functions
- [ ] Create `src/lib/utils/coalesce.ts` for request coalescing
- [ ] Create `src/lib/utils/batch.ts` for batch operations
- [ ] Create `src/lib/server/cache.ts` for cache utilities
- [ ] Create `src/lib/server/analytics.ts` for server-side tracking
- [ ] Create `src/lib/analytics.client.ts` for client-side batched analytics

## Phase 5: Public Pages (SSG Optimized)
- [ ] Create landing page (`src/routes/+page.svelte`)
- [ ] Create about page
- [ ] Create pricing page
- [ ] Create store listing page (`src/routes/stores/+page.svelte`)
- [ ] Create individual store page (`src/routes/stores/[slug]/+page.svelte`)
- [ ] Create product listing page (`src/routes/products/+page.svelte`)
- [ ] Create product detail page (`src/routes/products/[id]/+page.svelte`)
- [ ] Configure prerendering for all public pages

## Phase 6: Core UI Components
- [ ] Create `ProductCard.svelte` component
- [ ] Create `PriceHistory.svelte` component (Keepa/CamelCamel embed)
- [ ] Create `Header.svelte` component
- [ ] Create `Footer.svelte` component
- [ ] Create navigation components
- [ ] Create store theme components

## Phase 7: Dashboard - Layout & Navigation
- [ ] Create dashboard layout (`src/routes/dashboard/+layout.svelte`)
- [ ] Create dashboard layout server (`src/routes/dashboard/+layout.server.ts`)
- [ ] Create dashboard home page
- [ ] Implement auth-required middleware for dashboard routes

## Phase 8: Dashboard - Products Management
- [ ] Create products list page (`src/routes/dashboard/products/+page.svelte`)
- [ ] Create add product page (`src/routes/dashboard/products/add/+page.svelte`)
- [ ] Create edit product page
- [ ] Implement product URL parsing/scraping
- [ ] Integrate Cloudflare AI for product description enhancement

## Phase 9: Dashboard - Store Management
- [ ] Create store settings page
- [ ] Implement store customization (logo, banner, colors)
- [ ] Create affiliate ID management page (`src/routes/dashboard/affiliates/+page.svelte`)
- [ ] Implement shipping countries configuration

## Phase 10: Dashboard - Analytics
- [ ] Create analytics dashboard (`src/routes/dashboard/analytics/+page.svelte`)
- [ ] Implement visitor tracking views
- [ ] Implement CTA click tracking views
- [ ] Create time-based charts (7d, 30d, 12m)
- [ ] Implement analytics data aggregation

## Phase 11: API Endpoints
- [ ] Create batch API endpoint (`src/routes/api/batch/+server.ts`)
- [ ] Create analytics batch endpoint (`src/routes/api/analytics/batch/+server.ts`)
- [ ] Create track endpoint (`src/routes/api/track/[type]/+server.ts`)
- [ ] Create upload endpoint for R2 (`src/routes/api/upload/+server.ts`)
- [ ] Implement product scraping API

## Phase 12: Multi-Tenant Subdomain Routing
- [ ] Implement subdomain detection in hooks.server.ts
- [ ] Create subdomain-based store resolution
- [ ] Configure wrangler.toml routes for wildcard subdomains
- [ ] Handle featured stores vs user stores logic

## Phase 13: Caching & Performance Optimization
- [ ] Implement Cloudflare Cache API in hooks.server.ts
- [ ] Configure ISR (stale-while-revalidate) headers
- [ ] Set up Durable Objects for session state
- [ ] Configure R2 bucket for static assets
- [ ] Implement request coalescing for all data fetching

## Phase 14: AI Integration
- [ ] Set up Cloudflare AI binding
- [ ] Create AI processing queue worker
- [ ] Implement product description enhancement
- [ ] Implement auto-categorization and tagging
- [ ] Create retry logic for failed AI tasks

## Phase 15: Orders & Checkout (Future)
- [ ] Create order management pages
- [ ] Implement checkout flow for dropship mode
- [ ] Integrate payment processing
- [ ] Create order status tracking

## Phase 16: Testing & Quality Assurance
- [ ] Write unit tests for utility functions
- [ ] Write integration tests for API endpoints
- [ ] Test caching behavior
- [ ] Test multi-tenant routing
- [ ] Performance testing and optimization

## Phase 17: Deployment
- [ ] Set up production Turso database
- [ ] Configure production WorkOS
- [ ] Set up R2 bucket and KV namespace
- [ ] Deploy to Cloudflare Workers with wrangler
- [ ] Configure DNS and SSL
- [ ] Set up monitoring and logging

---

## Priority Order
1. **Phases 1-3**: Foundation (must have before anything else)
2. **Phases 4-6**: Core functionality and public-facing pages
3. **Phases 7-10**: Dashboard for user management
4. **Phases 11-13**: APIs and performance
5. **Phases 14-17**: Advanced features and deployment
