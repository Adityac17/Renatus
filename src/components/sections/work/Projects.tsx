import { flagship, homeSamples, samples } from "@/content/samples";
import { nav, work } from "@/content/site";
import { RevealGroup } from "../../motion/RevealGroup";
import { Badge } from "../../ui/Badge";
import { ButtonLink } from "../../ui/ButtonLink";
import { Lines } from "../../ui/Lines";
import { SampleLinks } from "./SampleLinks";
import { SampleShots } from "./SampleShots";

/** The home page's pick of the sample work: the flagship across the full width, then four more. */
export function Projects() {
  return (
    <section id="work" className="py-[clamp(70px,9vw,130px)]">
      <div className="wrap">
        <div className="mb-[clamp(36px,4vw,56px)] flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col items-start gap-[18px]">
            <Badge>{work.badge}</Badge>
            <h2 className="h2">
              <Lines lines={work.title} />
            </h2>
            <p className="max-w-[52ch] text-[17px]">{work.note}</p>
          </div>
          <ButtonLink label={`See all ${samples.length} pieces`} href={nav.workHref} />
        </div>

        <RevealGroup className="grid gap-x-10 gap-y-14 min-[701px]:grid-cols-2">
          <article
            data-reveal
            className="group grid items-center gap-x-10 gap-y-6 min-[701px]:col-span-2 min-[901px]:grid-cols-[1.7fr_1fr]"
          >
            <SampleShots sample={flagship} sizes="(min-width: 1320px) 640px, (min-width: 901px) 50vw, 80vw" />
            <div>
              <p className="text-sm font-semibold">{flagship.category}</p>
              <h3 className="mt-2 font-head text-[clamp(30px,3.2vw,46px)] leading-none font-extrabold uppercase">
                {flagship.name}
              </h3>
              <p className="mt-4 mb-7 max-w-[44ch] text-[17px] leading-[1.5]">{flagship.line}</p>
              <SampleLinks sample={flagship} />
            </div>
          </article>

          {homeSamples.map((sample) => (
            <article key={sample.slug} data-reveal className="group flex flex-col">
              <SampleShots sample={sample} sizes="(min-width: 1320px) 510px, (min-width: 701px) 40vw, 80vw" />
              <p className="mt-5 text-sm font-semibold">{sample.category}</p>
              <h3 className="h4 mt-1.5">{sample.name}</h3>
              <p className="mt-3 mb-5 max-w-[52ch] leading-[1.5]">{sample.line}</p>
              <div className="mt-auto">
                <SampleLinks sample={sample} />
              </div>
            </article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
