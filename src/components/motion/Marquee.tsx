"use client";

import { useRef, type ReactNode } from "react";
import { prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  /** Classes for the moving track, e.g. a speed or hover-pause override. */
  className?: string;
};

/**
 * An endless CSS loop. The children are printed twice and the track slides by half its width.
 * Scrolling speeds it up but never turns it around, and it stops while off screen.
 * It moves right to left. Add [animation-direction:reverse] for left to right.
 */
export function Marquee({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const track = ref.current;
    const animation = track?.getAnimations()[0];
    if (!track || !animation || prefersReducedMotion()) return;

    let settle: ReturnType<typeof setTimeout>;
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        animation.playbackRate = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5);
        clearTimeout(settle);
        settle = setTimeout(() => (animation.playbackRate = 1), 150);
      },
    });

    const observer = new IntersectionObserver(([entry]) =>
      track.toggleAttribute("data-paused", !entry.isIntersecting),
    );
    observer.observe(track);

    return () => {
      clearTimeout(settle);
      observer.disconnect();
    };
  });

  return (
    <div ref={ref} className={`marquee-track flex w-max animate-marquee ${className}`}>
      <div className="flex">{children}</div>
      <div className="flex" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
