import { Fragment, type ReactNode } from "react";

/** A shape drawn once, then reused behind itself with a thick white outline. */
function Sticker({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 120 120" className="h-auto w-full">
      <g id={id}>{children}</g>
      <use href={`#${id}`} stroke="#fff" strokeWidth="12" strokeLinejoin="round" />
      <use href={`#${id}`} />
    </svg>
  );
}

export const stickers = {
  monitor: () => (
    <Sticker id="sticker-monitor">
      <rect x="14" y="18" width="92" height="66" rx="10" fill="#faf4df" />
      <rect x="24" y="28" width="72" height="46" rx="4" fill="#204c39" />
      <circle cx="48" cy="51" r="10" fill="#faf4df" />
      <circle cx="74" cy="51" r="10" fill="#faf4df" />
      <circle cx="50" cy="53" r="4" fill="#0b110d" />
      <circle cx="76" cy="53" r="4" fill="#0b110d" />
      <path d="M40 84h40l8 18H32z" fill="#e4572c" />
    </Sticker>
  ),
  palette: () => (
    <Sticker id="sticker-palette">
      <path
        d="M60 12c30 0 50 20 50 44 0 18-16 18-26 18-8 0-10 8-6 14 6 10-4 22-18 22-30 0-50-22-50-50s20-48 50-48z"
        fill="#f4d64a"
      />
      <circle cx="38" cy="44" r="9" fill="#e4572c" />
      <circle cx="64" cy="32" r="9" fill="#204c39" />
      <circle cx="88" cy="46" r="9" fill="#7b2fbe" />
      <circle cx="36" cy="74" r="9" fill="#2f6be4" />
      <ellipse cx="56" cy="62" rx="5" ry="7" fill="#0b110d" />
      <ellipse cx="72" cy="62" rx="5" ry="7" fill="#0b110d" />
    </Sticker>
  ),
  megaphone: () => (
    <Sticker id="sticker-megaphone">
      <path d="M20 50l60-30v80L20 70z" fill="#e4572c" />
      <rect x="10" y="48" width="18" height="24" rx="4" fill="#204c39" />
      <path d="M30 70l8 28h14l-6-24" fill="#f4d64a" />
      <path d="M92 40l16-10M96 60h18M92 80l16 10" stroke="#204c39" strokeWidth="6" strokeLinecap="round" />
    </Sticker>
  ),
  film: () => (
    <Sticker id="sticker-film">
      <rect x="16" y="30" width="88" height="60" rx="8" fill="#0b110d" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Fragment key={i}>
          <rect x={24 + i * 17} y="36" width="9" height="7" fill="#faf4df" />
          <rect x={24 + i * 17} y="77" width="9" height="7" fill="#faf4df" />
        </Fragment>
      ))}
      <path d="M50 48l24 12-24 12z" fill="#f4d64a" />
    </Sticker>
  ),
};
