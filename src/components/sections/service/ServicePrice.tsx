import type { ServicePage } from "@/content/service-pages";
import { nav, type Service } from "@/content/site";
import { ButtonLink } from "../../ui/ButtonLink";

export function ServicePrice({ service, price }: { service: Service; price: ServicePage["price"] }) {
  return (
    <section className="pt-[clamp(70px,9vw,130px)]">
      <div className="wrap">
        <div
          className="grid gap-9 rounded-[28px] p-[clamp(26px,4vw,64px)] min-[901px]:grid-cols-2 min-[901px]:gap-16"
          style={{ background: service.tone, color: service.ink }}
        >
          <div>
            <h2 className="h2 max-w-[14ch]">{price.title}</h2>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.5]">{price.note}</p>
          </div>
          <div className="flex flex-col items-start gap-6 min-[901px]:justify-end">
            <p className="font-head text-[clamp(40px,4.6vw,66px)] leading-none font-extrabold">{service.price}</p>
            <p className="text-[17px]">
              Timeline: <b className="font-bold">{service.time}</b>
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              <ButtonLink label="Book a call" href="#contact" />
              <a href={nav.pricingHref} className="font-semibold underline underline-offset-4">
                Compare the plans
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
