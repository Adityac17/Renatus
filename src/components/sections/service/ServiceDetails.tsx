import type { ServicePage } from "@/content/service-pages";
import type { Service } from "@/content/site";
import { RevealGroup } from "../../motion/RevealGroup";
import { Badge } from "../../ui/Badge";

export function ServiceDetails({ service, details }: { service: Service; details: ServicePage["details"] }) {
  return (
    <section className="pt-[clamp(70px,9vw,130px)]">
      <div className="wrap">
        <Badge>What you get</Badge>
        <h2 className="h2 mt-[18px] mb-[clamp(32px,4vw,52px)] max-w-[18ch]">Everything in {service.name}</h2>
        <RevealGroup className="grid gap-5 min-[701px]:grid-cols-2">
          {service.includes.map((title, i) => (
            <div key={title} data-reveal className="rounded-2xl border-2 border-ink bg-cream-2 p-[clamp(22px,2.4vw,34px)] shadow-[6px_6px_0_var(--color-ink)]">
              <h3 className="h4">{title}</h3>
              <p className="mt-3 max-w-[44ch] text-[17px] leading-[1.5]">{details[i]}</p>
            </div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
