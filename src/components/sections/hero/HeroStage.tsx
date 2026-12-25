"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { onSiteReady } from "@/lib/site-ready";
import { useNightTime } from "@/lib/use-night-time";
import { Stars } from "./Stars";

/**
 * The hero's background and choreography. Once the loader is done the headline types itself,
 * then the tags and footer pop in. As the intro slides over, everything shrinks and dims.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const night = useNightTime() !== null;

  useGSAP(
    (_, contextSafe) => {
      const stage = ref.current;
      if (!stage || !contextSafe || prefersReducedMotion()) return;

      const chars = gsap.utils.toArray<HTMLElement>("[data-hero-char]");
      const footItems = ".hero-foot > .wrap > *";
      gsap.set(chars, { autoAlpha: 0 });
      gsap.set([".hero-kicker", ".hero-night", footItems], { autoAlpha: 0, y: 24 });
      gsap.set(".tag", { scale: 0, autoAlpha: 0 });

      const caret = document.createElement("span");
      caret.className = "type-caret";
      caret.setAttribute("aria-hidden", "true");

      const play = contextSafe(() => {
        const timeline = gsap.timeline();
        timeline.to(".hero-kicker", { autoAlpha: 1, y: 0, duration: 0.6 }, 0);

        // Hidden letters keep their space, so typing never moves the page.
        chars[0].before(caret);
        const step = 2 / chars.length;
        let at = 0.25;
        chars.forEach((char, i) => {
          const startsWord = i > 0 && char.parentElement !== chars[i - 1].parentElement;
          at += step * (0.6 + Math.random() * 0.8) + (startsWord ? step * 1.5 : 0);
          timeline.call(() => {
            gsap.set(char, { autoAlpha: 1 });
            char.after(caret);
          }, undefined, at);
        });

        timeline
          .to(".tag", { scale: 1, autoAlpha: 1, duration: 0.7, ease: "back.out(2.2)", stagger: 0.12 }, at + 0.1)
          .to([".hero-night", footItems], { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }, at + 0.2)
          .to(caret, { autoAlpha: 0, duration: 0.4 }, at + 3);
      });
      const cancel = onSiteReady(play);

      const intro = document.getElementById("intro");
      if (intro) {
        gsap.to("[data-hero-drift]", {
          scale: 0.9,
          opacity: 0.2,
          transformOrigin: "50% 40%",
          ease: "none",
          scrollTrigger: { trigger: intro, start: "top bottom", end: "top top", scrub: true },
        });
        ScrollTrigger.create({
          trigger: intro,
          start: "top top",
          end: "max",
          onEnter: () => stage.setAttribute("data-covered", ""),
          onLeaveBack: () => stage.removeAttribute("data-covered"),
        });
      }

      return () => {
        cancel();
        caret.remove();
      };
    },
    { scope: ref, dependencies: [night], revertOnUpdate: true },
  );

  return (
    <header ref={ref} className="hero" data-night={night || undefined}>
      <Stars />
      {night && <div className="moon" aria-hidden="true" />}
      {children}
    </header>
  );
}
