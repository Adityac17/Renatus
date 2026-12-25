import type { ReactNode } from "react";

/** Code-drawn stand-ins. To use a real picture, return a next/image <Image fill /> instead. */
function Poster({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="size-full font-medium" aria-hidden="true">
      {children}
    </svg>
  );
}

export const posters = {
  peach: () => (
    <Poster>
      <defs>
        <radialGradient id="pg" cx=".35" cy=".3">
          <stop offset="0" stopColor="#ffcf9e" />
          <stop offset="1" stopColor="#e4572c" />
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="#f1b27a" />
      <circle cx="130" cy="290" r="120" fill="url(#pg)" />
      <circle cx="300" cy="140" r="95" fill="url(#pg)" />
      <path d="M300 45c20-30 60-30 70-10-30 10-50 15-70 10z" fill="#5f8a3a" />
    </Poster>
  ),
  rings: () => (
    <Poster>
      <rect width="400" height="400" fill="#141b3a" />
      {[150, 120, 90, 60, 30].map((r, i) => (
        <circle key={i} cx="200" cy="200" r={r} fill="none" stroke={i % 2 ? "#b3f426" : "#3e57c9"} strokeWidth="12" />
      ))}
    </Poster>
  ),
  soft: () => (
    <Poster>
      <defs>
        <filter id="bl">
          <feGaussianBlur stdDeviation="30" />
        </filter>
      </defs>
      <rect width="400" height="400" fill="#efc7a8" />
      <g filter="url(#bl)">
        <circle cx="90" cy="260" r="140" fill="#2e2b29" />
        <circle cx="310" cy="110" r="130" fill="#b9c27a" />
        <circle cx="290" cy="330" r="120" fill="#e9b48a" />
      </g>
    </Poster>
  ),
  bolt: () => (
    <Poster>
      <rect width="400" height="400" fill="#b3271f" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M${-40 + i * 100} 0l60 140-40 0 70 160-40 0 50 100`}
          stroke="#f4d64a"
          strokeWidth="10"
          fill="none"
          opacity=".85"
        />
      ))}
      <rect x="90" y="150" width="220" height="140" rx="8" fill="#7d1a15" />
    </Poster>
  ),
};
