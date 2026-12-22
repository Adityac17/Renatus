"use client";

import { useEffect, useState } from "react";
import { brand, hero } from "@/content/site";
import { prefersReducedMotion } from "@/lib/gsap";

const { terminal } = hero;

/** Types a command, prints its result, then moves on to the next one. */
export function FounderCard() {
  const [{ line, typed, showOutput }, setState] = useState({ line: 0, typed: 0, showOutput: false });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (prefersReducedMotion()) {
      timer = setTimeout(() => setState({ line: 0, typed: terminal[0].command.length, showOutput: true }), 0);
      return () => clearTimeout(timer);
    }

    const type = (current: number, count: number) => {
      setState({ line: current, typed: count, showOutput: false });
      if (count < terminal[current].command.length) {
        timer = setTimeout(() => type(current, count + 1), 70);
        return;
      }
      timer = setTimeout(() => {
        setState({ line: current, typed: count, showOutput: true });
        timer = setTimeout(() => type((current + 1) % terminal.length, 0), 2850);
      }, 350);
    };
    timer = setTimeout(() => type(0, 0), 0);
    return () => clearTimeout(timer);
  }, []);

  const { command, output } = terminal[line];
  return (
    <a href="#about" className="term" aria-label={`About ${brand.founder}, the founder`}>
      <span className="term-body">
        <span className="term-label">Founded by</span>
        <span className="term-name">{brand.founder}</span>
        <span className="term-command">
          {command.slice(0, typed)}
          <i className="term-caret" />
        </span>
        <span className="term-output">{showOutput ? `> ${output}` : "\u00a0"}</span>
      </span>
    </a>
  );
}
