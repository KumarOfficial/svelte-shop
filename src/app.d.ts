// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		interface Error {
			message: string;
			code?: string;
		}

		interface Locals {
			requestId: string;
			user: {
				id: string;
				email: string;
				name: string | null;
				avatarUrl: string | null;
				subscriptionTier: 'free' | 'starter' | 'pro';
			} | null;
		}

		interface PageData {
			user?: App.Locals['user'];
		}

		// interface PageState {}

		interface Platform {
			env: {
				DATABASE_URL: string;
				TURSO_API_TOKEN: string;
				WORKOS_API_KEY: string;
				WORKOS_CLIENT_ID: string;
				LINKPREVIEW_API_KEY: string;
				BRANDFETCH_API_KEY: string;
				AI: Ai;
				CACHE?: KVNamespace;
				R2?: R2Bucket;
				SESSIONS?: DurableObjectNamespace;
			};
			context: ExecutionContext;
			caches: CacheStorage;
		}
	}
}

export {};

