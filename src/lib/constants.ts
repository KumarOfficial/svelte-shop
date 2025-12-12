// App
export const APP_NAME = 'StorePlatform';
export const APP_VERSION = '1.0.0';

// Pagination
export const DEFAULT_PAGE_SIZE = 12;
export const MAX_PAGE_SIZE = 100;

// Limits
export const MAX_STORES_PER_USER = 10;
export const MAX_PRODUCTS_PER_STORE = 1000;
export const MAX_AFFILIATE_IDS_PER_STORE = 50;
export const MAX_BRANDS_PER_STORE = 100;

// Cache TTL (seconds)
export const CACHE_TTL = {
	SHORT: 60,
	MEDIUM: 300,
	LONG: 3600,
	DAY: 86400
} as const;

// Session
export const SESSION_COOKIE_NAME = 'session_id';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

// Store cookie
export const STORE_COOKIE_NAME = 'selected_store';
export const STORE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

// Operating modes
export const OPERATING_MODES = ['affiliate', 'dropship', 'fullstore'] as const;
export type OperatingMode = (typeof OPERATING_MODES)[number];

// Currencies
export const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR'] as const;
export type Currency = (typeof CURRENCIES)[number];

// Gender
export const GENDERS = ['men', 'women', 'boy', 'girl', 'kid', 'unisex'] as const;
export type Gender = (typeof GENDERS)[number];
