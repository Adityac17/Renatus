import { brand } from "@/content/site";

const letters = brand.name.toUpperCase();
// Only a name ending in "o" gets the face. Any other name is set as plain letters.
const hasFace = letters.endsWith("O");
const plain = hasFace ? letters.slice(0, -1) : letters;

/** Pass `letterClassName` to wrap every letter in its own span, for animation. */
export function Wordmark({ letterClassName }: { letterClassName?: string }) {
  return (
    <span className="wordmark">
      {letterClassName
        ? [...plain].map((char, i) => (
            <span key={i} className={letterClassName}>
              {char}
            </span>
          ))
        : plain}
      {hasFace && <span className={`oface ${letterClassName ?? ""}`} />}
    </span>
  );
}
