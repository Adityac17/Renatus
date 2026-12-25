import type { Sample } from "@/content/samples";
import { ButtonLink } from "../../ui/ButtonLink";

/** The way out to the live page, or the caption of a piece that has none. */
export function SampleLinks({ sample }: { sample: Sample }) {
  if (!sample.href) return sample.caption && <p className="text-[15px] font-semibold">{sample.caption}</p>;

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <ButtonLink label="View live page" href={sample.href} newTab />
      {sample.creditsHref && (
        <a
          href={sample.creditsHref}
          target="_blank"
          rel="noopener"
          className="py-2 text-sm underline underline-offset-4 hover:text-orange"
        >
          Photo credits
        </a>
      )}
    </div>
  );
}
