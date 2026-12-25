"use client";

import { useActionState } from "react";
import { sendContact } from "@/app/actions";
import { contactForm } from "@/content/site";

const field =
  "w-full border-b border-cream/25 py-2 text-base leading-[normal] text-cream placeholder:text-cream/60 focus:border-orange focus:outline-none";
const label = "block text-[15px] leading-[1.55]";

export function ContactForm() {
  const [{ message, values }, action, pending] = useActionState(sendContact, { message: "" });

  return (
    <form action={action}>
      <h3 className="mb-5 font-head text-[clamp(34px,3.4vw,50px)] leading-[.95] font-extrabold tracking-[-.015em] uppercase">
        {contactForm.title}
      </h3>
      <div className="grid gap-x-[22px] gap-y-4 min-[521px]:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={label}>
            Your name *
          </label>
          <input id="contact-name" name="name" required maxLength={100} autoComplete="name" defaultValue={values?.name} className={field} />
        </div>
        <div>
          <label htmlFor="contact-email" className={label}>
            Email *
          </label>
          <input id="contact-email" name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={values?.email} className={field} />
        </div>
      </div>

      {/* The key redraws the options after each try, so the chosen one stays chosen. */}
      <fieldset key={values?.purpose} className="mt-6">
        <legend className={`mb-2.5 ${label}`}>{contactForm.purposeLabel} *</legend>
        <div className="flex flex-wrap gap-2">
          {contactForm.purposes.map((purpose) => (
            <label
              key={purpose}
              className="relative flex min-h-11 cursor-pointer items-center rounded-full border-[1.5px] border-cream/40 px-4 py-1.5 font-semibold transition-colors duration-200 hover:border-cream-2 has-checked:border-lime has-checked:bg-lime has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-orange"
            >
              <input
                type="radio"
                name="purpose"
                value={purpose}
                required
                defaultChecked={purpose === values?.purpose}
                className="absolute inset-0 size-full cursor-pointer opacity-0"
              />
              {purpose}
            </label>
          ))}
        </div>
      </fieldset>

      <label htmlFor="contact-details" className={`mt-6 ${label}`}>
        {contactForm.detailsLabel}
      </label>
      <textarea
        id="contact-details"
        name="details"
        rows={3}
        maxLength={1500}
        placeholder={contactForm.detailsPlaceholder}
        defaultValue={values?.details}
        className={`block resize-y ${field}`}
      />

      {/* A trap for bots. People and screen readers never meet it. */}
      <div hidden>
        <input name="leave_blank" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-[22px] min-h-12 rounded-md bg-orange px-[22px] py-3 font-semibold text-ink transition-colors duration-300 hover:bg-cream disabled:opacity-60"
      >
        {pending ? "Sending..." : contactForm.submit}
      </button>
      <output aria-live="polite" className="mt-3 block leading-[1.55] font-semibold text-lime">
        {message}
      </output>
    </form>
  );
}
