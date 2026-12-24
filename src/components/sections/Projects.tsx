import { work } from "@/content/site";
import { posters } from "../art/posters";
import { RevealGroup } from "../motion/RevealGroup";
import { ScrambleText } from "../motion/ScrambleText";
import { Badge } from "../ui/Badge";
import { ButtonLink } from "../ui/ButtonLink";
import { Lines } from "../ui/Lines";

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
          </div>
          {work.allHref && <ButtonLink label="See all work" href={work.allHref} />}
        </div>

        <RevealGroup className="grid gap-x-10 gap-y-12 min-[701px]:grid-cols-2">
          {work.projects.map((project) => {
            const Poster = posters[project.art];
            const Card = project.href ? "a" : "div";
            return (
              <Card key={project.name} href={project.href} data-reveal className="group block">
                <div className="relative aspect-[1/1.06] overflow-hidden rounded-lg" aria-hidden="true">
                  <div className="absolute inset-0 transition-transform duration-800 ease-glide group-hover:[transform:scale(1.05)]">
                    <Poster />
                  </div>
                  <div
                    className={`absolute inset-0 grid place-items-center font-logo font-medium text-[clamp(30px,3.6vw,54px)] leading-[1.55] tracking-[-.01em] text-cream text-shadow-[0_2px_20px_rgb(0_0_0/.2)] ${project.logoItalic ? "italic" : ""}`}
                  >
                    {project.logo}
                  </div>
                </div>
                <div className="mt-[18px] flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="grid size-[38px] place-items-center rounded-full font-logo font-medium text-lg leading-[1.55] text-cream"
                    style={{ background: project.color }}
                  >
                    {project.name[0]}
                  </span>
                  <h3 className="h4 flex-1">
                    <ScrambleText text={project.name} />
                  </h3>
                  <span className="flex items-center gap-2 text-sm leading-[1.55] before:size-[5px] before:rounded-full before:bg-ink">
                    {project.sample && "Sample · "}
                    {project.category}
                  </span>
                </div>
              </Card>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
