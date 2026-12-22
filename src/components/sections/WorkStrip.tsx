import { workStrip } from "@/content/site";
import { posters } from "../art/posters";
import { Marquee } from "../motion/Marquee";

export function WorkStrip() {
  return (
    <section aria-label="Recent visuals" className="overflow-hidden pt-[clamp(50px,6vw,80px)] pb-10">
      <Marquee className="hover:[animation-play-state:paused]">
        {workStrip.map((name) => {
          const Poster = posters[name];
          return (
            <div
              key={name}
              className="mr-4 aspect-[1.03] w-[clamp(220px,30vw,430px)] flex-none overflow-hidden rounded-lg transition-transform duration-500 ease-glide hover:[transform:translateY(-10px)_rotate(-1.5deg)]"
            >
              <Poster />
            </div>
          );
        })}
      </Marquee>
    </section>
  );
}
