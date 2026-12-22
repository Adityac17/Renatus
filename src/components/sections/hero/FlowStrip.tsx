"use client";

import type { AnimationEvent, CSSProperties } from "react";
import { hero } from "@/content/site";
import { popConfetti } from "./confetti";

/** Confetti follows the last step's own CSS animation, so the two can never drift apart. */
export function FlowStrip() {
  const celebrate = (event: AnimationEvent<HTMLSpanElement>) => {
    if (event.animationName !== "step-on") return;
    const step = event.currentTarget;
    setTimeout(() => popConfetti(step), 220); // the moment the pill bumps up
  };

  return (
    <div className="flow" role="img" aria-label={hero.flowLabel}>
      <span className="flow-dot" />
      {hero.flow.map((label, i) => {
        const isLast = i === hero.flow.length - 1;
        return (
          <span
            key={label}
            className="step"
            style={{ "--i": i } as CSSProperties}
            onAnimationStart={isLast ? celebrate : undefined}
            onAnimationIteration={isLast ? celebrate : undefined}
          >
            <i className="step-dot" />
            {label}
          </span>
        );
      })}
    </div>
  );
}
