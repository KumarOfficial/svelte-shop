import { component$ } from '@builder.io/qwik';
import { routeLoader$ } from '@builder.io/qwik-city';
import { WorkOSAuthKitClient } from '~/lib/workos-authkit';
import { DatabaseService } from '~/lib/database-service';
import { tursoClient } from '~/lib/turso';

export const useAuthCallbackLoader = routeLoader$(async ({ request, redirect, cookie, env }) => {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const error = url.searchParams.get('error');
  const userAgent = request.headers.get('user-agent') || '';
  const isSafari = userAgent.includes('Safari') && !userAgent.includes('Chrome');

  if (error) {
    throw redirect(302, '/?error=authentication_failed');
  }

  if (!code) {
    throw redirect(302, '/?error=no_code');
  }

  try {
    // Create WorkOS AuthKit client
    const workos = new WorkOSAuthKitClient(env);

        // Exchange code for tokens using WorkOS AuthKit
        const authResponse = await workos.exchangeCodeForTokens(code);

    // Create or update user in database
    const userData = {
      id: authResponse.user.id,
      workos_id: authResponse.user.id,
      email: authResponse.user.email,
      first_name: authResponse.user.first_name,
      last_name: authResponse.user.last_name,
      profile_picture_url: authResponse.user.profile_picture_url,
    };

        try {
          await DatabaseService.createUser(userData, env);
        } catch {
          // Continue anyway - user might already exist
        }

    // Create session token
    const sessionToken = `workos-session-${authResponse.session_id}`;

    // Store session in database
    try {
      const db = tursoClient(env);
      await db.execute({
        sql: `
          INSERT INTO sessions (id, user_id, session_token, expires_at, created_at)
          VALUES (?, ?, ?, ?, ?)
        `,
        args: [
          crypto.randomUUID(),
          authResponse.user.id,
          sessionToken,
          Math.floor(Date.now() / 1000) + 86400, // 24 hours from now
          Math.floor(Date.now() / 1000)
        ],
      });
        } catch {
          // Continue anyway
        }

    // Set session cookie - Safari compatible
    cookie.set('session', sessionToken, {
      path: '/',
      maxAge: 86400, // 24 hours
      secure: false, // Safari needs false for localhost
      sameSite: 'lax',
      httpOnly: false
    });

        // Safari-compatible redirect
        if (isSafari) {
          // Use a more explicit redirect for Safari
          throw redirect(302, '/dashboard?auth=success');
        } else {
          throw redirect(302, '/dashboard');
        }

      } catch (err) {
        // Check if this is a redirect (expected behavior in QwikCity)
        if (err && typeof err === 'object' && (
          err.constructor.name === 'RedirectMessage' ||
          err.constructor.name === 'K' ||
          'status' in err && err.status === 302 ||
          'message' in err && err.message === 'RedirectMessage'
        )) {
          // This is a redirect, re-throw it
          throw err;
        }
        
        console.error('OAuth callback error:', err);
        throw redirect(302, '/?error=authentication_failed');
      }
});

export default component$(() => {
  return (
    <section class="auth-page">
      <div class="container auth-shell">
        <div class="auth-copy">
          <span class="eyebrow">Authenticating</span>
          <h1>Completing sign in…</h1>
          <p class="lead">Hang tight, we are finalizing your BioPulse session.</p>
        </div>
      </div>
    </section>
  );
});

export const head = {
  title: "Auth Callback | BioPulse AI",
};
