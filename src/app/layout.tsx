import type { Metadata, Viewport } from "next";
import { Fira_Sans_Condensed, Fraunces, Urbanist } from "next/font/google";
import { Loader } from "@/components/Loader";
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

const title = `${brand.name} | ${brand.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${brand.name}` },
  description: brand.description,
  alternates: { canonical: "/" },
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
        {/* Marks that JavaScript runs. Without it the loader never shows, so it can't block the page. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <SmoothScroll />
        <Loader />
        {children}
      </body>
    </html>
  );
}
