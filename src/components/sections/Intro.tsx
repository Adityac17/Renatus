import { intro } from "@/content/site";
import { FillHeading } from "../motion/FillHeading";
import { Marquee } from "../motion/Marquee";
import { Badge } from "../ui/Badge";

export function Intro() {
  return (
    <section
      id="intro"
      className="relative z-2 rounded-t-[28px] bg-green pb-20 text-cream-2 shadow-[0_-30px_60px_rgb(0_0_0/.35)] min-[701px]:rounded-t-[44px]"
    >
      <div className="wrap pt-[clamp(80px,9vw,130px)] pb-10 text-center">
        <Badge>{intro.badge}</Badge>
        <FillHeading lines={[intro.title]} className="mx-auto mt-[22px] max-w-[24ch]" start="top 75%" end="bottom 40%" />
      </div>
      <div className="mt-[clamp(60px,7vw,100px)] text-center text-sm leading-[1.55] text-cream/60">
        Plugs into the tools <b className="font-medium text-lime">you already use</b>
        <div className="mt-[30px] overflow-hidden mask-[linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <Marquee className="[animation-direction:reverse] [animation-duration:32s]">
            {intro.tools.map((tool) => (
              <span
                key={tool}
                className="flex-none px-[clamp(28px,4vw,60px)] font-logo text-[26px] leading-[1.55] font-medium whitespace-nowrap text-cream/80"
              >
                {tool}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
