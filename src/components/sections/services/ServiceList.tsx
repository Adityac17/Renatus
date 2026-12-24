"use client";

import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type MouseEvent, type ReactNode } from "react";
import { serviceHref, type Service } from "@/content/site";

type Props = { services: Service[]; stickers: ReactNode[] };

const CARD_WIDTH = 300;
const GAP = 30;

/** Big rows with a preview card that eases after the cursor and tilts with its speed. */
export function ServiceList({ services, stickers }: Props) {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const { peekRef, aim } = useFollower();

  // A row focused by keyboard can scroll away from its card, so close it unless the mouse is here.
  useEffect(() => {
    if (active === null) return;
    const onScroll = () => {
      if (!listRef.current?.matches(":hover")) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [active]);

  const aimAtCursor = (event: MouseEvent, jump: boolean) => {
    const fitsRight = event.clientX + GAP <= window.innerWidth - CARD_WIDTH - GAP;
    aim(fitsRight ? event.clientX + GAP : event.clientX - CARD_WIDTH - GAP, event.clientY - 140, jump);
  };

  const onRowFocus = (event: FocusEvent<HTMLAnchorElement>, index: number) => {
    const box = event.currentTarget.getBoundingClientRect();
    aim(box.right - 360, box.top - 60, active === null);
    setActive(index);
  };

  return (
    <div
      ref={listRef}
      className="svc-list"
      data-active={active !== null || undefined}
      onMouseMove={(event) => aimAtCursor(event, false)}
      onMouseLeave={() => setActive(null)}
    >
      {services.map((service, i) => (
        <a
          key={service.name}
          href={serviceHref(service)}
          className="svc-row"
          data-on={active === i || undefined}
          onMouseEnter={(event) => {
            aimAtCursor(event, active === null);
            setActive(i);
          }}
          onFocus={(event) => onRowFocus(event, i)}
          onBlur={() => setActive(null)}
        >
          <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="svc-name">{service.name}</h3>
          <span className="svc-meta">{service.time}</span>
          <span className="svc-arrow" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 15L15 5M7 5h8v8" />
            </svg>
          </span>
          <span className="svc-more">
            <span>{service.text}</span>
            <b>{service.price}</b>
          </span>
        </a>
      ))}

      <div ref={peekRef} className="peek" aria-hidden="true">
        {services.map((service, i) => (
          <div
            key={service.name}
            className="peek-card"
            data-on={active === i || undefined}
            style={{ "--tone": service.tone, "--tone-ink": service.ink } as CSSProperties}
          >
            <div className="flex items-start justify-between gap-2.5">
              <span className="font-head text-[30px] leading-[.95] font-extrabold uppercase">{service.name}</span>
              <span className="-mt-1.5 -mr-1 w-[70px] flex-none">{stickers[i]}</span>
            </div>
            <p>{service.text}</p>
            <div className="peek-tags">
              {service.includes.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="peek-foot">
              <span>{service.time}</span>
              <b>{service.price}</b>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Moves an element toward a target each frame, and stops the loop once it has arrived. */
function useFollower() {
  const peekRef = useRef<HTMLDivElement>(null);
  const motion = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, raf: 0 });

  useEffect(() => {
    const state = motion.current;
    return () => cancelAnimationFrame(state.raf);
  }, []);

  const aim = (x: number, y: number, jump: boolean) => {
    const state = motion.current;
    state.targetX = x;
    state.targetY = y;
    if (jump) Object.assign(state, { x, y });

    const step = () => {
      const dx = state.targetX - state.x;
      const dy = state.targetY - state.y;
      state.x += dx * 0.14;
      state.y += dy * 0.14;
      const peek = peekRef.current;
      if (peek) {
        peek.style.translate = `${state.x}px ${state.y}px`;
        peek.style.rotate = `${Math.max(-12, Math.min(12, dx * 0.08))}deg`;
      }
      state.raf = Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2 ? requestAnimationFrame(step) : 0;
    };
    if (!state.raf) state.raf = requestAnimationFrame(step);
  };

  return { peekRef, aim };
}
