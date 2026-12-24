import { chat } from "@/content/chat";
import { FillHeading } from "../../motion/FillHeading";
import { Badge } from "../../ui/Badge";
import { ChatFace } from "./ChatFace";
import { ChatShortcut } from "./ChatShortcut";
import { ChatWindow } from "./ChatWindow";

/** Sits after pricing, where the questions start. What it says is in content/chat.ts. */
export function Chat() {
  return (
    <section id="ask" className="py-[clamp(60px,7vw,100px)]">
      <div className="wrap grid items-center gap-[clamp(32px,5vw,76px)] min-[901px]:grid-cols-[5fr_7fr]">
        <div>
          <Badge>{chat.badge}</Badge>
          <FillHeading lines={chat.title} className="mt-4 mb-5 text-[clamp(48px,6.4vw,92px)] leading-[.88]" />
          <p className="max-w-[32ch] text-[clamp(18px,1.6vw,21px)] leading-[1.45] font-medium">{chat.lead}</p>
          <ChatFace />
        </div>
        <div>
          <ChatWindow />
          <p className="mt-5 text-sm text-ink/75">{chat.note}</p>
        </div>
      </div>
      <ChatShortcut />
    </section>
  );
}
