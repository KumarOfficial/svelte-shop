import { drizzle, type LibSQLDatabase } from 'drizzle-orm/libsql';
import { createClient, type Client } from '@libsql/client/web';
import * as schema from './schema';

export * from './schema';

export type Database = LibSQLDatabase<typeof schema>;

let cachedClient: Client | null = null;
let cachedDb: Database | null = null;

type DbConfig = {
	url: string;
	authToken?: string;
};

/**
 * Get database instance for Cloudflare Workers
 * Uses platform.env for configuration
 */
export function getDb(config: DbConfig): Database {
	if (cachedDb && cachedClient) {
		return cachedDb;
	}

	const client = createClient({
		url: config.url,
		authToken: config.authToken
	});

	cachedClient = client;
	cachedDb = drizzle(client, { schema });

	return cachedDb;
}

/**
 * Helper to get db from SvelteKit platform
 */
export function getDbFromPlatform(platform: App.Platform | undefined): Database {
	if (!platform?.env?.DATABASE_URL) {
		throw new Error('DATABASE_URL is not configured in platform.env');
	}

	return getDb({
		url: platform.env.DATABASE_URL,
		authToken: platform.env.TURSO_API_TOKEN
	});
}
