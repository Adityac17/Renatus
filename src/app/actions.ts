"use server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Newsletter sign-up. Sends { name, email } to the n8n webhook in NEWSLETTER_WEBHOOK_URL.
 * That address stays on the server. The returned string is shown under the form.
 */
export async function subscribe(_previous: string, form: FormData) {
  const name = String(form.get("name") ?? "").trim().slice(0, 100);
  const email = String(form.get("email") ?? "").trim().slice(0, 200);
  if (!name || !EMAIL.test(email)) return "Please add your name and a valid email.";

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!webhook) return "Sign-ups aren't connected yet, so nothing was saved.";

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Webhook answered ${response.status}`);
    return "Thanks! You're on the list.";
  } catch (error) {
    console.error("Newsletter sign-up failed", error);
    return "That didn't go through. Please try again in a minute.";
  }
}
