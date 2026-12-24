"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import { isSiteReady, onSiteReady } from "@/lib/site-ready";

/** Eased scrolling for the whole site, kept in step with ScrollTrigger. On the home page it is locked until the loader is done. */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    if (!isSiteReady() && document.querySelector(".loader")) lenis.stop();
    const cancel = onSiteReady(() => lenis.start());

    return () => {
      cancel();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return null;
}
