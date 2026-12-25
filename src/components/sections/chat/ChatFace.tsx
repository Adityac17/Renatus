"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

/** The O from the wordmark, large. Its eyes follow the pointer. */
export function ChatFace() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const look = (event: PointerEvent) => {
      const face = ref.current;
      const box = face?.getBoundingClientRect();
      if (!face || !box?.width || box.bottom < 0 || box.top > window.innerHeight) return;
      const x = event.clientX - box.left - box.width / 2;
      const y = event.clientY - box.top - box.height / 2;
      const distance = Math.hypot(x, y) || 1;
      const reach = Math.min(1, distance / 200) * 0.05;
      face.style.setProperty("--eye-x", `${((x / distance) * reach).toFixed(3)}em`);
      face.style.setProperty("--eye-y", `${((y / distance) * reach).toFixed(3)}em`);
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="chat-face">
      <span className="oface" />
    </div>
  );
}
