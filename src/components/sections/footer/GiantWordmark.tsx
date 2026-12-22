"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { Wordmark } from "../../ui/Wordmark";

/** The faded brand name behind the contact row. Its letters rise in on first view. */
export function GiantWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[class*=giant-letter]", {
        yPercent: 100,
        stagger: 0.06,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 95%" },
      });
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden px-[clamp(12px,1.6vw,28px)] leading-none text-cream/7 [&_.oface]:opacity-25 [&_.wordmark]:mb-[-.04em] [&_.wordmark]:flex [&_.wordmark]:justify-between [&_.wordmark]:text-[31vw] min-[701px]:[&_.wordmark]:text-[clamp(90px,24.5vw,350px)]"
    >
      <Wordmark letterClassName="giant-letter inline-block" />
    </div>
  );
}
