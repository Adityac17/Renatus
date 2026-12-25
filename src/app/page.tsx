import type { Metadata } from "next";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/sections/About";
import { Chat } from "@/components/sections/chat/Chat";
import { Footer } from "@/components/sections/footer/Footer";
import { Hero } from "@/components/sections/hero/Hero";
import { Intro } from "@/components/sections/Intro";
import { Pricing } from "@/components/sections/Pricing";
import { Services } from "@/components/sections/services/Services";
import { Projects } from "@/components/sections/work/Projects";
import { WorkStrip } from "@/components/sections/WorkStrip";
import { JsonLd } from "@/components/ui/JsonLd";
import { brand, socials } from "@/content/site";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: brand.name,
  url: siteUrl,
  description: brand.description,
  founder: { "@type": "Person", name: brand.founder },
  ...(socials.length && { sameAs: socials.map((link) => link.href) }),
};

export default function Home() {
  return (
    <>
      <JsonLd data={organization} />
      <Loader />
      <Navbar />
      <main>
        {/* The hero stays pinned inside this box while the intro slides over it. */}
        <div id="top" className="relative">
          <Hero />
          <Intro />
        </div>
        <WorkStrip />
        <Projects />
        <Services />
        <Pricing />
        <Chat />
        <About />
      </main>
      <Footer />
    </>
  );
}
