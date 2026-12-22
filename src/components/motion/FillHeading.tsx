"use client";

import { Fragment, useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type Props = {
  lines: string[];
  className?: string;
  /** Where in the viewport the fill starts and ends (ScrollTrigger positions). */
  start?: string;
  end?: string;
};

/** An h2 whose words go from faint to solid as it scrolls through the screen. */
export function FillHeading({ lines, className = "", start = "top 85%", end = "top 45%" }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.3 },
        { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start, end, scrub: true } },
      );
    },
    { scope: ref },
  );

  return (
    <h2 ref={ref} className={`h2 ${className}`} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {line.split(" ").map((word, j) => (
            <Fragment key={j}>
              {j > 0 && " "}
              <span data-word aria-hidden="true" className="inline-block whitespace-nowrap">
                {word}
              </span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </h2>
  );
}
