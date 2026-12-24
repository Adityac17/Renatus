"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { answer, chat, greeting, type Reply, type Step, type Ticket } from "@/content/chat";
import { prefersReducedMotion } from "@/lib/gsap";

type Message = { from: "visitor"; text: string } | ({ from: "intern" } & Reply);

/** How long the dots show before an answer, in milliseconds. */
const TYPING_TIME = 750;

const opening: Message[] = [{ from: "intern", ...greeting }];

/** The chat itself. Nothing typed here leaves the browser. */
export function ChatWindow() {
  const [messages, setMessages] = useState(opening);
  const [typing, setTyping] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const step = useRef<Step>("start");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Bring the newest message to the top of the log, or as far up as it goes, so a long answer is read from its start.
  useEffect(() => {
    const newest = log.current?.querySelector<HTMLElement>("[data-newest]");
    if (messages === opening || !newest) return;
    log.current?.scrollTo({ top: newest.offsetTop - 12, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [messages, typing]);

  function send(text: string) {
    const question = text.trim();
    if (!question || typing) return;
    setMessages((all) => [...all, { from: "visitor", text: question }]);
    setTyping(true);

    timer.current = window.setTimeout(() => {
      const next = answer(question, step.current);
      step.current = next.step;
      setMessages((all) => [...all, { from: "intern", ...next.reply }]);
      setTyping(false);
    }, prefersReducedMotion() ? 0 : TYPING_TIME);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (typing) return;
    const form = event.currentTarget;
    send(String(new FormData(form).get("question") ?? ""));
    form.reset();
  }

  function pick(chip: string) {
    // The chip is about to disappear, so keep keyboard users inside the chat.
    log.current?.focus({ preventScroll: true });
    send(chip);
  }

  function reset() {
    window.clearTimeout(timer.current);
    step.current = "start";
    setTyping(false);
    setMessages(opening);
  }

  const last = messages[messages.length - 1];

  return (
    <div className="chat" data-typing={typing || undefined}>
      <div className="chat-top">
        <span className="oface" aria-hidden="true" />
        <div>
          <b>{chat.name}</b>
          <small>{chat.status}</small>
        </div>
        <button type="button" onClick={reset}>
          {chat.reset}
        </button>
      </div>

      {/* data-lenis-prevent lets the wheel scroll this box instead of the page. */}
      <div ref={log} className="chat-log" role="log" aria-label="Chat with the intern" tabIndex={0} data-lenis-prevent>
        {messages.map((message, i) => (
          <div key={i} className={`chat-turn from-${message.from}`} data-newest={message === last || undefined}>
            <p className="chat-bubble">
              {message.text}
              {message.from === "intern" && message.link && (
                <>
                  <br />
                  <a href={message.link.href}>{message.link.label}</a>
                </>
              )}
            </p>
            {message.from === "intern" && message.ticket && <PriceTicket ticket={message.ticket} />}
          </div>
        ))}
        {typing && (
          <div className="chat-bubble chat-dots" role="img" aria-label="The intern is typing">
            <i />
            <i />
            <i />
          </div>
        )}
      </div>

      <div className="chat-chips" role="group" aria-label="Suggested questions">
        {!typing &&
          last.from === "intern" &&
          last.chips.map((chip) => (
            <button key={chip} type="button" onClick={() => pick(chip)}>
              {chip}
            </button>
          ))}
      </div>

      <form className="chat-form" onSubmit={submit}>
        <input name="question" maxLength={400} autoComplete="off" placeholder={chat.placeholder} aria-label="Your question" />
        <button type="submit" aria-label="Send">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M2 10h15M11 4l6 6-6 6" />
          </svg>
        </button>
      </form>
    </div>
  );
}

function PriceTicket({ ticket }: { ticket: Ticket }) {
  return (
    <div className="chat-ticket">
      <div>
        <b>{ticket.title}</b>
        <strong>{ticket.price}</strong>
      </div>
      <ul>
        {ticket.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <a href={ticket.link.href}>{ticket.link.label}</a>
    </div>
  );
}
