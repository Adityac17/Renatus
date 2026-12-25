import type { MetadataRoute } from "next";
import { serviceHref, services } from "@/content/site";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }, ...services.items.map((item) => ({ url: `${siteUrl}${serviceHref(item)}` }))];
}
