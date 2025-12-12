import { component$ } from "@builder.io/qwik";
import { Form, routeAction$, type DocumentHead } from "@builder.io/qwik-city";
import { deleteSessionByToken } from "~/lib/auth-server";

export const useLogoutAction = routeAction$(async (_form, event) => {
  const sessionToken = event.cookie.get("session")?.value ?? null;

  if (sessionToken) {
    await deleteSessionByToken(sessionToken, event.env);
  }

  event.cookie.delete("session", { path: "/" });

  throw event.redirect(302, "/");
});

export default component$(() => {
  const action = useLogoutAction();

  return (
    <section class="auth-page">
      <div class="container auth-shell">
        <div class="auth-copy">
          <span class="eyebrow">Sign out</span>
          <h1>Ready to sign out?</h1>
          <p class="lead">Confirm below to end your session securely.</p>
          <Form action={action}>
            <button type="submit" class="button button-primary">
              Sign out
            </button>
          </Form>
          <a href="/dashboard" class="button button-secondary">
            Stay on dashboard
          </a>
        </div>
      </div>
    </section>
  );
});

export const head: DocumentHead = {
  title: "Sign out | BioPulse AI",
  meta: [
    {
      name: "robots",
      content: "noindex",
    },
  ],
};
