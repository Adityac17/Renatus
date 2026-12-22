import type { CSSProperties } from "react";

/**
 * Text whose letters roll up when the surrounding link is hovered.
 * It is hidden from screen readers, so the link around it needs an aria-label.
 */
export function Roll({ text }: { text: string }) {
  return (
    <span className="roll" aria-hidden="true">
      {[...text].map((char, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {char}
        </span>
      ))}
    </span>
  );
}
