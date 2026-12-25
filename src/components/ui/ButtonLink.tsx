import { Roll } from "./Roll";

type Props = { label: string; href: string; className?: string; newTab?: boolean };

/** `className` accepts btn-coal or btn-orange, plus any layout classes. */
export function ButtonLink({ label, href, className = "", newTab }: Props) {
  return (
    <a
      href={href}
      aria-label={newTab ? `${label} (opens in a new tab)` : label}
      className={`btn ${className}`}
      {...(newTab && { target: "_blank", rel: "noopener" })}
    >
      <span className="btn-label">
        <Roll text={label} />
      </span>
      <span className="btn-arrow">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M2 10h12M9 5l5 5-5 5M18 4v12" />
        </svg>
      </span>
    </a>
  );
}
