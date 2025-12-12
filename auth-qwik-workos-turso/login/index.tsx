import { component$, useSignal, useTask$ } from "@builder.io/qwik";
import { Form, routeAction$, useLocation, type DocumentHead } from "@builder.io/qwik-city";
import { buildWorkosAuthorizeUrl, resolveWorkosConfig } from "~/lib/workos";
import { getWorkosAuthorizationUrl } from "~/lib/workos-server";

export const useAuthLoginAction = routeAction$(async (_form, event) => {
  const requestUrl = new URL(event.request.url);
  const modeParam = requestUrl.searchParams.get("mode") === "sign_up" ? "sign_up" : "sign_in";
  const targetState = requestUrl.searchParams.get("state") ?? `${requestUrl.origin}/dashboard`;

  try {
    const authorizeUrl = getWorkosAuthorizationUrl(event.env, requestUrl.origin, modeParam, targetState);
    console.info("WorkOS authorize URL generated", {
      redirect: requestUrl.origin,
      mode: modeParam,
    });
    throw event.redirect(302, authorizeUrl);
  } catch (error) {
    console.error("WorkOS authorization session failed", error);
    const config = resolveWorkosConfig(event.env, requestUrl.origin);
    const fallbackUrl = buildWorkosAuthorizeUrl(config, {
      mode: modeParam,
      state: targetState,
    });
    throw event.redirect(302, fallbackUrl);
  }
});

export default component$(() => {
  const location = useLocation();
  const action = useAuthLoginAction();
  const hasSubmitted = useSignal(false);
  const hasError = location.url.searchParams.has("error");

  useTask$(({ track }) => {
    track(() => action.isRunning);
    if (typeof document === "undefined") {
      return;
    }
    if (hasError || hasSubmitted.value) {
      return;
    }

    queueMicrotask(() => {
      const form = document.querySelector<HTMLFormElement>("form[data-auto-submit='true']");
      if (!form || hasSubmitted.value) {
        return;
      }
      hasSubmitted.value = true;
      form.requestSubmit();
    });
  });

  return (
    <section class="auth-page">
      <div class="container auth-shell">
        <div class="auth-copy">
          <span class="eyebrow">Secure authentication</span>
          <h1>Redirecting to WorkOS…</h1>
          {hasError ? (
            <div class="auth-error" role="alert">
              We were unable to authenticate with WorkOS. Try again or verify the redirect URL configuration.
            </div>
          ) : (
            <p class="lead">Please hold on while we open the hosted authentication flow.</p>
          )}
        </div>
      </div>

      <Form action={action} data-auto-submit="true" class={hasError ? undefined : "sr-only"}>
        <button type="submit" class={hasError ? "button button-primary" : undefined}>
          {hasError ? "Try again" : "Continue"}
        </button>
      </Form>
    </section>
  );
});

export const head: DocumentHead = {
  title: "WorkOS Sign In | BioPulse AI",
  meta: [
    {
      name: "robots",
      content: "noindex",
    },
  ],
};
