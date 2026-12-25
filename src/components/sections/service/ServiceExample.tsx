import type { ServicePage } from "@/content/service-pages";
import { isLaunchReady } from "@/lib/seo";
import { Badge } from "../../ui/Badge";

/** A real project. Before launch a missing one shows as a marked gap. After launch it shows nothing. */
export function ServiceExample({ example }: { example: ServicePage["example"] }) {
  if (!example && isLaunchReady) return null;

  return (
    <section className="pt-[clamp(70px,9vw,130px)]">
      <div className="wrap">
        <Badge>Real example</Badge>
        {example ? (
          <div className="mt-[18px] grid gap-8 min-[901px]:grid-cols-[2fr_1fr]">
            <div>
              <h2 className="h2">{example.title}</h2>
              <p className="mt-6 max-w-[60ch] text-[17px] leading-[1.6]">{example.text}</p>
            </div>
            <p className="font-head text-[clamp(26px,2.6vw,38px)] leading-[1.1] font-extrabold text-orange">{example.result}</p>
          </div>
        ) : (
          <div className="mt-[18px] rounded-2xl border-2 border-dashed border-ink/45 p-[clamp(24px,3vw,44px)]">
            <p className="h4">Placeholder: your real project goes here</p>
            <p className="mt-3 max-w-[60ch] text-[17px] leading-[1.5]">
              What the client struggled with, what was built and one true number that changed. This box disappears at
              launch if it is still empty.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
