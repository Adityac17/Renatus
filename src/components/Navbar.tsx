"use client";

import { useEffect, useRef, useState } from "react";
import { brand, contact, nav } from "@/content/site";
import { ButtonLink } from "./ui/ButtonLink";
import { RollLink } from "./ui/RollLink";
import { Wordmark } from "./ui/Wordmark";

/** `solid` keeps the cream bar at the top of the page too, for pages without the dark hero. */
export function Navbar({ solid: alwaysSolid = false }: { solid?: boolean }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const active = useActiveSection();

  // Cream bar after 60px. Slides away on the way down, returns on the first scroll up.
  const lastY = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      if (y < 120 || y < lastY.current - 4) setHidden(false);
      else if (y > lastY.current + 4) setHidden(true);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav
      className="nav"
      aria-label="Main"
      data-solid={alwaysSolid || solid || undefined}
      data-hidden={(hidden && !open) || undefined}
    >
      <div className="wrap nav-in">
        <div className="nav-left">
          <button
            type="button"
            className="nav-dots"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
            <i />
            <i />
          </button>
          <span className="nav-rule" />
          <div className="nav-links">
            {nav.bar.map((link) => (
              <RollLink key={link.href} {...link} aria-current={active === link.href || undefined} />
            ))}
          </div>
        </div>
        <a href={nav.homeHref} aria-label={`${brand.name} home`} className="contents">
          <Wordmark />
        </a>
        <div className="nav-right">
          <ButtonLink {...nav.cta} className="btn-coal" />
        </div>
      </div>

      <div id="menu" className="menu" data-open={open || undefined}>
        <div className="mb-2.5 text-xs leading-[1.55] font-semibold tracking-[.08em] uppercase opacity-60">Menu</div>
        <div className="menu-links border-b border-ink/12 pb-5">
          {nav.menu.map((link) => (
            <RollLink key={link.href} {...link} onClick={() => setOpen(false)} />
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-3 pt-4 font-medium">
          <span>{contact.email}</span>
          <span>{contact.phone}</span>
        </div>
      </div>
    </nav>
  );
}

/** The nav link whose section is crossing the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`/#${entry.target.id}`);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.bar.forEach(({ href }) => {
      const section = document.getElementById(href.split("#")[1]);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}
