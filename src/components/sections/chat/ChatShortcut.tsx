"use client";

import { useEffect, useState } from "react";
import { chat } from "@/content/chat";

/** A button that follows you down the page. It hides over the hero, the chat itself and the footer. */
export function ChatShortcut() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      }
      setHidden(inView.size > 0);
    });
    document.querySelectorAll("#top, #ask, #contact").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <a href="#ask" className="chat-shortcut" data-hidden={hidden || undefined}>
      <span className="oface" aria-hidden="true" />
      {chat.shortcut}
    </a>
  );
}
