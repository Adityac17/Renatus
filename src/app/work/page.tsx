import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/footer/Footer";
import { SampleLinks } from "@/components/sections/work/SampleLinks";
import { SampleShots } from "@/components/sections/work/SampleShots";
import { JsonLd } from "@/components/ui/JsonLd";
import { samples } from "@/content/samples";
import { brand, nav, workPage } from "@/content/site";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: workPage.metaTitle,
  description: workPage.metaDescription,
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    siteName: brand.name,
    title: `${workPage.metaTitle} | ${brand.name}`,
    description: workPage.metaDescription,
    url: "/work",
    images: "/opengraph-image",
  },
};

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: workPage.h1, item: `${siteUrl}/work` },
  ],
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <Navbar solid />
      <main>
        <header className="wrap pt-[clamp(110px,12vw,160px)]">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold">
            <ol className="flex flex-wrap gap-2">
              <li>
                <a href={nav.homeHref} className="underline underline-offset-4">
                  Home
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{workPage.h1}</li>
            </ol>
          </nav>
          <h1 className="h1 mt-8">{workPage.h1}</h1>
          <p className="mt-7 max-w-[46ch] text-[clamp(18px,1.7vw,23px)] leading-[1.4] font-medium">{workPage.lead}</p>
        </header>

        <div className="wrap mt-[clamp(50px,6vw,90px)] mb-[clamp(70px,9vw,130px)]">
          {samples.map((sample, i) => (
            <article
              key={sample.slug}
              id={sample.slug}
              className="group grid scroll-mt-20 items-center gap-x-14 gap-y-7 border-t-2 border-ink py-[clamp(36px,5vw,70px)] min-[901px]:grid-cols-[1.35fr_1fr]"
            >
              <SampleShots sample={sample} sizes="(min-width: 1320px) 560px, (min-width: 901px) 45vw, 80vw" priority={i === 0} />
              <div>
                <p className="text-sm font-semibold">{sample.category}</p>
                <h2 className="mt-2 font-head text-[clamp(30px,3.2vw,46px)] leading-none font-extrabold uppercase">
                  {sample.name}
                </h2>
                <p className="mt-4 text-[17px] leading-[1.5]">{sample.description}</p>
                <ul className="mt-5 mb-7 grid gap-2">
                  {sample.features.map((feature) => (
                    <li key={feature} className="flex gap-3 before:mt-[9px] before:size-[7px] before:flex-none before:rounded-full before:bg-orange">
                      {feature}
                    </li>
                  ))}
                </ul>
                {sample.fonts && <p className="mb-6 text-sm">Fonts: {sample.fonts}</p>}
                <SampleLinks sample={sample} />
              </div>
            </article>
          ))}
          <p className="border-t-2 border-ink pt-7 text-[15px]">{workPage.stack}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
