import { about } from "@/content/site";
import { FillHeading } from "../motion/FillHeading";
import { RevealGroup } from "../motion/RevealGroup";
import { Badge } from "../ui/Badge";

const cardTitle = "flex items-center gap-3 font-head text-[26px] leading-[1.55] font-extrabold uppercase";

export function About() {
  return (
    <section id="about" className="py-[clamp(60px,7vw,100px)]">
      <RevealGroup className="wrap grid items-start gap-12 min-[800px]:grid-cols-[7fr_5fr] min-[800px]:gap-16">
        <div data-reveal>
          <Badge>{about.badge}</Badge>
          <FillHeading lines={about.title} className="mt-[18px]" />
          <p className="mt-7 max-w-[30ch] text-[clamp(21px,2.2vw,27px)] leading-[1.35] font-semibold">{about.lead}</p>
          {about.paragraphs.map((text) => (
            <p key={text} className="mt-[18px] max-w-[50ch] text-[clamp(16px,1.5vw,18px)] leading-[1.6] text-ink/75">
              {text}
            </p>
          ))}
          <div className="mt-8 flex flex-wrap gap-3">
            {about.stats.map((stat) => (
              <div key={stat.title} className="rounded-lg border border-ink/8 bg-cream-2 px-[18px] py-3.5 text-sm leading-[1.55]">
                <b className="block font-head text-[34px] leading-none font-extrabold text-orange">{stat.title}</b>
                {stat.text}
              </div>
            ))}
          </div>
        </div>

        <div data-reveal className="pt-3">
          <div className="pixel-corners bg-ink p-1 transition-transform duration-500 ease-spring [transform:rotate(1.5deg)] hover:[transform:rotate(0)]">
            <div className="pixel-corners bg-green p-[30px] text-cream-2">
              <h3 className={cardTitle}>
                <span className="size-3 animate-blink bg-lime" />
                Right now
              </h3>
              <ul className="mt-4 grid gap-2.5">
                {about.now.map((item) => (
                  <li key={item} className="flex gap-3 before:mt-[9px] before:size-2 before:flex-none before:bg-orange">
                    {item}
                  </li>
                ))}
              </ul>
              <hr className="my-6 h-[3px] border-0 bg-cream/20" />
              <h3 className={cardTitle}>What I use</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {about.tools.map((tool) => (
                  <li
                    key={tool}
                    className="pixel-corners bg-cream-2 px-3 py-1.5 text-[15px] font-semibold text-ink transition-colors duration-200 [--s:3px] nth-[3n+2]:bg-yellow nth-[4n+3]:bg-orange nth-[4n+3]:text-cream hover:bg-lime! hover:text-ink!"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </RevealGroup>
    </section>
  );
}
