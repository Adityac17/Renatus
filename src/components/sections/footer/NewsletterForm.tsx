"use client";

import { useActionState } from "react";
import { subscribe } from "@/app/actions";

const input =
  "w-full border-b border-cream/25 py-2 text-base leading-[normal] text-cream focus:border-orange focus:outline-none";

export function NewsletterForm() {
  const [message, action, pending] = useActionState(subscribe, "");

  return (
    <form action={action}>
      <h3 className="mb-3 text-[22px] leading-[1.55] font-medium">Newsletter</h3>
      <label htmlFor="nl-name" className="mt-4 block text-[13px] leading-[1.55]">
        Your name *
      </label>
      <input id="nl-name" name="name" required maxLength={100} autoComplete="name" className={input} />
      <label htmlFor="nl-email" className="mt-4 block text-[13px] leading-[1.55]">
        Email *
      </label>
      <input id="nl-email" name="email" type="email" required maxLength={200} autoComplete="email" className={input} />
      <button
        type="submit"
        disabled={pending}
        className="mt-[22px] rounded-md bg-orange px-[22px] py-3 font-medium text-cream transition-colors duration-300 hover:bg-cream hover:text-green"
      >
        Subscribe
      </button>
      <output aria-live="polite" className="mt-3 block text-sm leading-[1.55] text-lime">
        {message}
      </output>
    </form>
  );
}
