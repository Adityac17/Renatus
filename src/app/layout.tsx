import type { Metadata, Viewport } from "next";
import { Fira_Sans_Condensed, Fraunces, Urbanist } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { brand } from "@/content/site";
import { isLaunchReady, siteUrl } from "@/lib/seo";
import "./globals.css";

const fira = Fira_Sans_Condensed({ subsets: ["latin"], weight: "800", variable: "--font-fira" });
const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist" });
// Only used below the first screen, so it isn't preloaded.
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"], // letterforms adapt to their size
  variable: "--font-fraunces",
  preload: false,
});

const title = `${brand.tagline} | ${brand.name}`;

/**
 * Runs before the first paint. .js marks that JavaScript works: without it the loader never shows,
 * so it can't block the page. .booted skips the loader when it has played this session, or when the
 * visitor followed a link to a section.
 */
const bootScript = `(function(c){c.add("js");try{if(location.hash||sessionStorage.getItem("booted"))c.add("booted")}catch(e){}})(document.documentElement.classList)`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${brand.name}` },
  description: brand.description,
  openGraph: { type: "website", siteName: brand.name, title, description: brand.description, url: "/" },
  twitter: { card: "summary_large_image" },
  robots: { index: isLaunchReady, follow: true },
};

export const viewport: Viewport = { themeColor: "#111111" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fira.variable} ${urbanist.variable} ${fraunces.variable}`}
      suppressHydrationWarning // the script below adds a class before React starts
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
