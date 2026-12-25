import type { MetadataRoute } from "next";
import { nav, serviceHref, services } from "@/content/site";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }, { url: `${siteUrl}${nav.workHref}` }, ...services.items.map((item) => ({ url: `${siteUrl}${serviceHref(item)}` }))];
}
