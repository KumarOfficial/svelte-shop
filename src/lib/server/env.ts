import { z } from 'zod';

const envSchema = z.object({
	TURSO_DATABASE_URL: z.string().url(),
	TURSO_AUTH_TOKEN: z.string().min(1),
	WORKOS_CLIENT_ID: z.string().min(1),
	WORKOS_CLIENT_SECRET: z.string().min(1),
	WORKOS_REDIRECT_URI: z.string().url(),
	PUBLIC_APP_URL: z.string().url().optional()
});

export type Env = z.infer<typeof envSchema>;

let validated = false;

export function validateEnv(env: Record<string, unknown>): Env {
	if (validated) return env as Env;
	
	const result = envSchema.safeParse(env);
	
	if (!result.success) {
		const missing = result.error.issues.map(i => i.path.join('.')).join(', ');
		throw new Error(`Missing or invalid environment variables: ${missing}`);
	}
	
	validated = true;
	return result.data;
}
