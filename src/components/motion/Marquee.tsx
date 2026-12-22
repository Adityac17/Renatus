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
 * Scrolling speeds it up, scrolling back up reverses it, and it stops while off screen.
 */
export function Marquee({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const track = ref.current;
    const animation = track?.getAnimations()[0];
    if (!track || !animation || prefersReducedMotion()) return;

    // Start many loops in: a reversed animation freezes when it reaches time zero.
    const loop = Number(animation.effect?.getComputedTiming().duration);
    animation.currentTime = loop * 1000;

    let direction = 1;
    let settle: ReturnType<typeof setTimeout>;
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        if (Math.abs(velocity) > 20) direction = velocity > 0 ? 1 : -1;
        animation.playbackRate = direction * (1 + Math.min(Math.abs(velocity) / 400, 5));
        clearTimeout(settle);
        settle = setTimeout(() => (animation.playbackRate = direction), 150);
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
