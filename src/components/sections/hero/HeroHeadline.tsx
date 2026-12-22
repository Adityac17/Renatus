"use client";

import { Fragment } from "react";
import { hero } from "@/content/site";
import { useNightTime } from "@/lib/use-night-time";

/** The server always sends the day headline. Night visitors get theirs swapped in behind the loader. */
export function HeroHeadline() {
  const time = useNightTime();
  const title = time ? hero.night.title : hero.title;

  return (
    <>
      <p className="hero-kicker">
        <b>{time ? `(${time})` : hero.kicker.highlight}</b> {time ? hero.night.kickerText : hero.kicker.text}
      </p>
      <div className="hero-title">
        {/* The key remounts the heading when the text changes, so the typing starts from clean letters. */}
        <h1 key={title} className="h1" aria-label={title}>
          {title.split(" ").map((word, i) => (
            <Fragment key={i}>
              {i > 0 && " "}
              <span className="hero-word" aria-hidden="true">
                {[...word].map((char, j) => (
                  <span key={j} data-hero-char>
                    {char}
                  </span>
                ))}
              </span>
            </Fragment>
          ))}
        </h1>
        {hero.tags.map((tag, i) => (
          <span key={tag} className={`tag ${i === 0 ? "tag-a" : "tag-b"}`}>
            {tag}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 2l18 8-8 3-3 8z" />
            </svg>
          </span>
        ))}
      </div>
    </>
  );
}
