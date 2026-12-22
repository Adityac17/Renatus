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
  cup: () => (
    <Poster>
      <rect width="400" height="400" fill="#2f6b62" />
      <rect x="0" y="250" width="400" height="150" fill="#d2552e" />
      <ellipse cx="200" cy="300" rx="150" ry="40" fill="#e9dcc0" />
      <path d="M110 200h170v60a85 85 0 0 1-170 0z" fill="#ece4cf" />
      <path d="M280 215c40 0 40 50 0 50" stroke="#ece4cf" strokeWidth="14" fill="none" />
      <ellipse cx="195" cy="202" rx="85" ry="16" fill="#7aa05a" />
      <text x="40" y="110" fontFamily="var(--font-logo)" fontStyle="italic" fontSize="64" fill="#f3ead2">
        Sip slow
      </text>
    </Poster>
  ),
  parcel: () => (
    <Poster>
      <rect width="400" height="400" fill="#8fc0de" />
      <rect x="40" y="170" width="200" height="160" fill="#c99a63" />
      <rect x="190" y="120" width="180" height="140" fill="#b98853" />
      <rect x="190" y="250" width="190" height="150" fill="#d6aa72" />
      <path d="M40 205h200M280 120v140M190 285h190" stroke="#e9d4ad" strokeWidth="14" />
      <rect x="230" y="300" width="80" height="50" fill="#f6f1e6" />
      <path d="M240 312h60M240 324h40M240 336h50" stroke="#555" strokeWidth="3" />
    </Poster>
  ),
  frame: () => (
    <Poster>
      <rect width="400" height="400" fill="#d9cdb1" />
      <path d="M0 0l400 400H0z" fill="#c4b696" opacity=".5" />
      <rect x="80" y="40" width="250" height="320" fill="#5b4a32" />
      <rect x="92" y="52" width="226" height="296" fill="#2f5e3e" />
      <text x="110" y="100" fontFamily="var(--font-logo)" fontSize="30" fill="#f1e6c4">
        MEMBERS
      </text>
      <ellipse cx="205" cy="230" rx="80" ry="50" fill="#d9a14a" />
      <ellipse cx="205" cy="215" rx="70" ry="20" fill="#9bbf5a" />
    </Poster>
  ),
  sun: () => (
    <Poster>
      <rect width="400" height="400" fill="#e4572c" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x="196"
          y="40"
          width="8"
          height="120"
          fill="#faf4df"
          transform={`rotate(${i * 15 - 82} 200 260)`}
        />
      ))}
      <circle cx="200" cy="260" r="90" fill="#faf4df" />
      <rect y="260" width="400" height="140" fill="#204c39" />
      <text
        x="200"
        y="345"
        textAnchor="middle"
        fontFamily="var(--font-head)"
        fontWeight="800"
        fontSize="56"
        fill="#faf4df"
      >
        GOOD MORNING
      </text>
    </Poster>
  ),
  dots: () => (
    <Poster>
      <rect width="400" height="400" fill="#f4d64a" />
      {Array.from({ length: 25 }, (_, i) => (
        <circle
          key={i}
          cx={40 + (i % 5) * 80}
          cy={40 + Math.floor(i / 5) * 80}
          r={i % 3 ? 22 : 30}
          fill={i % 4 ? "#03200c" : "#e4572c"}
        />
      ))}
    </Poster>
  ),
  arches: () => (
    <Poster>
      <rect width="400" height="400" fill="#204c39" />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M${30 + i * 90} 400V${230 - i * 20}a40 40 0 0 1 80 0V400z`}
          fill={["#faf4df", "#e4572c", "#f4d64a", "#b3f426"][i]}
        />
      ))}
      <circle cx="320" cy="80" r="36" fill="#faf4df" />
    </Poster>
  ),
  waves: () => (
    <Poster>
      <rect width="400" height="400" fill="#482825" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M-20 ${70 + i * 60}q55-40 110 0t110 0 110 0 110 0`}
          stroke={i % 2 ? "#f4d64a" : "#e4572c"}
          strokeWidth="22"
          fill="none"
        />
      ))}
    </Poster>
  ),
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
