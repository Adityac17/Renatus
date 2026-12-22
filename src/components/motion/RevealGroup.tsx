"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

type Props = { children: ReactNode; className?: string };

/** Fades in any child marked with `data-reveal`. Children that arrive together are staggered. */
export function RevealGroup({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion() || !contextSafe) return;
      ScrollTrigger.batch(gsap.utils.toArray<HTMLElement>("[data-reveal]"), {
        start: "top 88%",
        onEnter: contextSafe((items: Element[]) => {
          gsap.fromTo(
            items,
            { autoAlpha: 0.25, y: 50 },
            { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12, ease: "power3.out", overwrite: true },
          );
        }),
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
