import Image from "next/image";
import { workShots } from "@/content/site";
import { Marquee } from "../motion/Marquee";

/** Proof of work. It slides right to left, opposite to the tools strip above it. */
export function WorkStrip() {
  return (
    <section aria-label="Work shots" className="overflow-hidden pt-[clamp(50px,6vw,80px)] pb-10">
      <Marquee className="[animation-duration:60s] hover:[animation-play-state:paused]">
        {workShots.map((shot) => (
          <figure
            key={shot.src}
            className="relative mr-4 h-[clamp(270px,29vw,420px)] flex-none overflow-hidden rounded-lg transition-transform duration-500 ease-glide hover:[transform:translateY(-10px)_rotate(-1.2deg)]"
            style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
          >
            <Image src={shot.src} alt="" width={shot.width} height={shot.height} className="size-full object-cover" />
            <figcaption className="absolute bottom-3 left-3 rounded-lg bg-cream-2 px-3.5 py-2 text-[15px] leading-[1.2] font-bold">
              {shot.name}
            </figcaption>
          </figure>
        ))}
      </Marquee>
      {workShots.some((shot) => shot.sample) && (
        <p className="wrap mt-4 text-sm text-ink/75">Sample pictures, not client work.</p>
      )}
    </section>
  );
}
