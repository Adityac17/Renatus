import type { ServicePage } from "@/content/service-pages";
import { nav, type Service } from "@/content/site";
import { stickers } from "../../art/stickers";
import { ButtonLink } from "../../ui/ButtonLink";

/** The opening panel, in the same colours as the service's card on the home page. */
export function ServiceHero({ service, page }: { service: Service; page: ServicePage }) {
  const Sticker = stickers[service.sticker];

  return (
    <header
      className="rounded-b-[28px] pt-[clamp(110px,12vw,160px)] pb-[clamp(50px,6vw,90px)] min-[701px]:rounded-b-[44px]"
      style={{ background: service.tone, color: service.ink }}
    >
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold">
          <ol className="flex flex-wrap gap-2">
            <li>
              <a href={nav.homeHref} className="underline underline-offset-4">
                Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{service.name}</li>
          </ol>
        </nav>
        <div className="mt-8 grid items-center gap-10 min-[901px]:grid-cols-[1fr_minmax(0,300px)] min-[901px]:gap-16">
          <div>
            <h1 className="h1 max-w-[14ch] text-balance">{page.h1}</h1>
            <p className="mt-7 max-w-[38ch] text-[clamp(18px,1.7vw,23px)] leading-[1.4] font-medium">{page.lead}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-9 gap-y-6">
              <ButtonLink label="Book a call" href="#contact" />
              <dl className="flex gap-9">
                <Fact label="Price" value={service.price} />
                <Fact label="Timeline" value={service.time} />
              </dl>
            </div>
          </div>
          <div aria-hidden="true" className="hidden rotate-6 min-[901px]:block">
            <Sticker />
          </div>
        </div>
      </div>
    </header>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm">{label}</dt>
      <dd className="font-head text-[22px] leading-[1.2] font-extrabold">{value}</dd>
    </div>
  );
}
