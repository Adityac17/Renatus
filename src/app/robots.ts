import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// Crawling stays allowed before launch too: a blocked crawler could never see the noindex tag.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
