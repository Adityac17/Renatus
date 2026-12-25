"use server";

import { contact, contactForm } from "@/content/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactState = {
  message: string;
  /** What the visitor typed, handed back when sending failed so nothing is lost. */
  values?: { name: string; email: string; purpose: string; details: string };
};

/**
 * Contact form. Sends { name, email, purpose, details } to the n8n webhook in CONTACT_WEBHOOK_URL.
 * That address stays on the server. The returned message is shown under the form.
 */
export async function sendContact(_previous: ContactState, form: FormData): Promise<ContactState> {
  const read = (field: string, max: number) => String(form.get(field) ?? "").trim().slice(0, max);
  const values = {
    name: read("name", 100),
    email: read("email", 200),
    purpose: read("purpose", 100),
    details: read("details", 1500),
  };
  const sent = { message: `Thanks, ${values.name}. I'll write back to ${values.email}.` };

  // People can't see this field, so only a bot fills it in. Let it think it worked.
  if (read("leave_blank", 100)) return sent;

  if (!values.name || !EMAIL.test(values.email)) {
    return { message: "Please add your name and a valid email.", values };
  }
  if (!contactForm.purposes.includes(values.purpose)) {
    return { message: "Please pick what it's about.", values };
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return { message: `This form isn't connected yet, so nothing was sent. Please write to ${contact.email}.`, values };
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Webhook answered ${response.status}`);
    return sent;
  } catch (error) {
    console.error("Contact form failed", error);
    return { message: `That didn't go through. Please try again, or write to ${contact.email}.`, values };
  }
}
