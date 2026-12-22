"use client";

import { useEffect, useRef } from "react";

const DOTS = 220;
const SPARKLES = 12;

const between = (min: number, max: number) => (min + Math.random() * (max - min)).toFixed(2);

/** Built in the browser: the positions are random, and 232 empty tags would only bloat the HTML. */
export function Stars() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dots = Array.from({ length: DOTS }, () => {
      const size = between(1.2, 3.4);
      return `<i style="left:${between(0, 100)}%;top:${between(0, 100)}%;width:${size}px;height:${size}px;animation-duration:${between(1.6, 5)}s;animation-delay:-${between(0, 5)}s"></i>`;
    });
    const sparkles = Array.from(
      { length: SPARKLES },
      () =>
        `<b style="left:${between(3, 97)}%;top:${between(3, 90)}%;--sz:${between(8, 16)}px;animation-duration:${between(2.5, 5)}s;animation-delay:-${between(0, 5)}s"></b>`,
    );
    if (ref.current) ref.current.innerHTML = [...dots, ...sparkles].join("");
  }, []);

  return <div ref={ref} className="stars" aria-hidden="true" />;
}
