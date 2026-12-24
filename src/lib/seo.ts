/** Set NEXT_PUBLIC_SITE_URL to the real domain. Vercel's own address is the fallback. */
const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Without a trailing slash, so `${siteUrl}/path` is always right. */
export const siteUrl = rawUrl.replace(/\/+$/, "");

/** Search engines are kept out until SITE_LIVE=true is set in the host's settings and the site is rebuilt. */
export const isLaunchReady = process.env.SITE_LIVE === "true";
