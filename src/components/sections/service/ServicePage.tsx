import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/footer/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { servicePages, type ServiceSlug } from "@/content/service-pages";
import { brand, serviceHref, services } from "@/content/site";
import { siteUrl } from "@/lib/seo";
import { OtherServices } from "./OtherServices";
import { ServiceDetails } from "./ServiceDetails";
import { ServiceExample } from "./ServiceExample";
import { ServiceFaq } from "./ServiceFaq";
import { ServiceHero } from "./ServiceHero";
import { ServicePrice } from "./ServicePrice";
import { ServiceProblem } from "./ServiceProblem";

function findService(slug: ServiceSlug) {
  const service = services.items.find((item) => item.slug === slug);
  if (!service) throw new Error(`No service with the slug "${slug}" in site.ts`);
  return { service, page: servicePages[slug] };
}

export function serviceMetadata(slug: ServiceSlug): Metadata {
  const { service, page } = findService(slug);
  const url = serviceHref(service);
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: brand.name,
      title: `${page.metaTitle} | ${brand.name}`,
      description: page.metaDescription,
      url,
      images: "/opengraph-image",
    },
  };
}

export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const { service, page } = findService(slug);
  const url = `${siteUrl}${serviceHref(service)}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.h1,
        serviceType: service.name,
        description: page.metaDescription,
        url,
        provider: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: brand.name, url: siteUrl },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: service.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <Navbar solid />
      <main>
        <ServiceHero service={service} page={page} />
        <ServiceProblem problem={page.problem} />
        <ServiceDetails service={service} details={page.details} />
        <ServiceExample example={page.example} />
        <ServicePrice service={service} price={page.price} />
        <ServiceFaq faq={page.faq} />
        <OtherServices current={service.slug} />
      </main>
      <Footer />
    </>
  );
}
