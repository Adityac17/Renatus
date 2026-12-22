"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

const GLYPHS = "ABCDEFGHJKLMNOPRSTUVWXYZ#%&*+?";

/** Decodes itself from random letters when the link around it is hovered. */
export function ScrambleText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    const link = element?.closest("a");
    if (!element || !link || prefersReducedMotion()) return;

    let raf = 0;
    const start = () => {
      cancelAnimationFrame(raf);
      let frame = 0;
      const run = () => {
        const solved = Math.floor(frame++ / 2);
        element.textContent = [...text]
          .map((char, i) => (char === " " || i < solved ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("");
        if (solved < text.length) raf = requestAnimationFrame(run);
      };
      run();
    };
    link.addEventListener("mouseenter", start);
    return () => {
      cancelAnimationFrame(raf);
      link.removeEventListener("mouseenter", start);
    };
  }, [text]);

  return <span ref={ref}>{text}</span>;
}
