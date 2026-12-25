"use client";

import { useEffect, useRef } from "react";

type Props = { open: boolean; onToggle: () => void };

/**
 * The menu button: a small clock showing the visitor's own time. The hands fold into an X when the
 * menu is open. The server can't know the visitor's time, so the clock reads 10:10 until the page loads.
 */
export function MenuClock({ open, onToggle }: Props) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const now = new Date();
      // Counted from midnight and never wrapped, so the hands don't swing backwards on the hour.
      const minutes = now.getHours() * 60 + now.getMinutes();
      ref.current?.style.setProperty("--hour", `${minutes / 2}deg`);
      ref.current?.style.setProperty("--minute", `${minutes * 6}deg`);
      timer = setTimeout(tick, 60_000 - (now.getTime() % 60_000));
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      className="menu-clock"
      aria-expanded={open}
      aria-controls="menu"
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={onToggle}
    >
      <i className="menu-clock-hour" />
      <i className="menu-clock-minute" />
    </button>
  );
}
