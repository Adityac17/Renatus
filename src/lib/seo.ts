import { contact } from "@/content/site";

/** Set NEXT_PUBLIC_SITE_URL to the real domain. Vercel's own address is the fallback. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Search engines are kept out until the placeholder ".example" email in content/site.ts is replaced. */
export const isLaunchReady = !contact.email.endsWith(".example");
