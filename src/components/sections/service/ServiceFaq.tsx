import type { ServicePage } from "@/content/service-pages";
import { Badge } from "../../ui/Badge";

/** Always open, so visitors and crawlers read the same text. */
export function ServiceFaq({ faq }: { faq: ServicePage["faq"] }) {
  return (
    <section className="pt-[clamp(70px,9vw,130px)]">
      <div className="wrap grid items-start gap-10 min-[901px]:grid-cols-[2fr_3fr] min-[901px]:gap-16">
        <div className="min-[901px]:sticky min-[901px]:top-[110px]">
          <Badge>Good to know</Badge>
          <h2 className="h2 mt-[18px]">Common questions</h2>
        </div>
        <div className="border-t-2 border-ink">
          {faq.map(({ question, answer }) => (
            <div key={question} className="border-b-2 border-ink py-7">
              <h3 className="text-[clamp(19px,1.7vw,23px)] leading-[1.3] font-bold">{question}</h3>
              <p className="mt-3 max-w-[62ch] text-[17px] leading-[1.6]">{answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
