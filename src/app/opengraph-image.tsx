import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brand, hero } from "@/content/site";

export const alt = `${brand.name}: AI automation and websites`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when a link to the site is shared. It follows the brand name in content/site.ts. */
export default async function OpengraphImage() {
  const font = await readFile(join(process.cwd(), "src/assets/fira-sans-condensed-800.woff"));

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 70,
          background: "#111111",
          color: "#f5eed6",
          fontFamily: "Fira",
          textTransform: "uppercase",
        }}
      >
        <div style={{ display: "flex", fontSize: 54, color: "#b3f426" }}>{brand.name}</div>
        <div style={{ display: "flex", maxWidth: 1000, fontSize: 122, lineHeight: 0.9, letterSpacing: -3 }}>
          {hero.title}
        </div>
        <div style={{ display: "flex" }}>
          <div style={{ display: "flex", padding: "14px 26px", borderRadius: 14, background: "#e4572c", fontSize: 38 }}>
            AI automation and websites
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Fira", data: font, weight: 800 }] },
  );
}
