"use client";

import { useRef, useState } from "react";
import { loader } from "@/content/site";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { isSiteReady, markSiteReady } from "@/lib/site-ready";
import { Wordmark } from "./ui/Wordmark";

const steps = [...loader.steps.map((text) => ({ text, status: "OK" })), { text: loader.finalStep, status: "READY" }];

/** Counts to 100% while the boot lines tick off, then slides away and starts the hero. */
export function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      if (isSiteReady() || prefersReducedMotion()) {
        markSiteReady();
        setDone(true);
        return;
      }

      const progress = { value: 0 };
      const select = gsap.utils.selector(ref);
      const [fill] = select("[data-fill]");
      const [count] = select("[data-count]");

      const timeline = gsap.timeline({ onComplete: () => setDone(true) });
      timeline.to(progress, {
        value: 100,
        duration: 1.7,
        ease: "none",
        onUpdate: () => {
          count.textContent = `${Math.round(progress.value)}%`;
          fill.style.width = `${progress.value}%`;
        },
      }, 0);
      select("li").forEach((line, i) => {
        const at = 0.1 + i * 0.4;
        timeline
          .to(line, { autoAlpha: 1, y: 0, duration: 0.25, ease: "power2.out" }, at)
          .to(line.querySelector("b"), { autoAlpha: 1, scale: 1, duration: 0.3, ease: "back.out(3)" }, at + 0.25);
      });
      timeline
        .to(".boot", { y: -60, autoAlpha: 0, duration: 0.5, ease: "power3.inOut" }, "+=0.25")
        .to(ref.current, { yPercent: -100, duration: 0.75, ease: "power3.inOut" }, "<0.1")
        .add(markSiteReady, "-=0.45");
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div ref={ref} className="loader" aria-hidden="true">
      <div className="boot">
        <Wordmark />
        <ol className="boot-lines">
          {steps.map((step) => (
            <li key={step.text}>
              <i>›</i>
              {step.text}
              <b>{step.status}</b>
            </li>
          ))}
        </ol>
        <div className="boot-bar">
          <span data-fill />
          <em data-count>0%</em>
        </div>
      </div>
    </div>
  );
}
