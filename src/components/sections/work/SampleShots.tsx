import Image from "next/image";
import type { Sample } from "@/content/samples";

/** The page on a coloured panel, with the phone version in front. The phone rises when a `group` around it is hovered. */
export function SampleShots({ sample, sizes, priority }: { sample: Sample; sizes: string; priority?: boolean }) {
  const { shot, phone, tone } = sample;

  return (
    <div className="relative aspect-[16/11] overflow-hidden rounded-lg" style={{ background: tone }}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        preload={priority}
        className={`absolute top-[9%] h-auto rounded-lg shadow-[0_10px_40px_rgb(0_0_0/.25)] transition-transform duration-800 ease-glide group-hover:[transform:translateY(-1.5%)] ${phone ? "left-[6%] w-[80%]" : "left-[8%] w-[84%]"}`}
      />
      {phone && (
        <Image
          src={phone.src}
          alt={phone.alt}
          width={phone.width}
          height={phone.height}
          sizes="(min-width: 701px) 200px, 30vw"
          className="absolute top-[31%] right-[5%] h-auto w-[25%] rounded-[clamp(10px,1.4vw,20px)] border-[clamp(3px,.4vw,6px)] border-ink shadow-[0_10px_40px_rgb(0_0_0/.35)] transition-transform duration-800 ease-glide group-hover:[transform:translateY(-6%)]"
        />
      )}
    </div>
  );
}
