"use client";

import { useRef, useState } from "react";
import { loader } from "@/content/site";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { isSiteReady, markSiteReady } from "@/lib/site-ready";
import { Wordmark } from "./ui/Wordmark";

const steps = [...loader.steps.map((text) => ({ text, status: "OK" })), { text: loader.finalStep, status: "READY" }];

/**
 * Counts to 100% while the boot lines tick off, then slides away and starts the hero. Takes about a second.
 * It plays once per browser session: layout.tsx adds .booted when it has already played.
 */
export function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      if (isSiteReady() || prefersReducedMotion() || document.documentElement.classList.contains("booted")) {
        markSiteReady();
        setDone(true);
        return;
      }

      const progress = { value: 0 };
      const select = gsap.utils.selector(ref);
      const [fill] = select("[data-fill]");
      const [count] = select("[data-count]");

      const timeline = gsap.timeline({
        onComplete: () => {
          rememberBoot();
          setDone(true);
        },
      });
      timeline.to(progress, {
        value: 100,
        duration: 0.55,
        ease: "none",
        onUpdate: () => {
          count.textContent = `${Math.round(progress.value)}%`;
          fill.style.width = `${progress.value}%`;
        },
      }, 0);
      select("li").forEach((line, i) => {
        const at = i * 0.12;
        timeline
          .to(line, { autoAlpha: 1, y: 0, duration: 0.15, ease: "power2.out" }, at)
          .to(line.querySelector("b"), { autoAlpha: 1, scale: 1, duration: 0.18, ease: "back.out(3)" }, at + 0.08);
      });
      timeline
        .to(".boot", { y: -60, autoAlpha: 0, duration: 0.25, ease: "power3.in" }, "+=0.05")
        .to(ref.current, { yPercent: -100, duration: 0.45, ease: "power3.inOut" }, "<0.05")
        .add(markSiteReady, "-=0.25");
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

function rememberBoot() {
  try {
    sessionStorage.setItem("booted", "1");
  } catch {
    // Storage can be blocked. The loader then plays on each visit to the home page.
  }
}
