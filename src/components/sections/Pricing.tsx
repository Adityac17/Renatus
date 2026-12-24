import { Fragment, type CSSProperties } from "react";
import { pricing, serviceHref, services, type Plan } from "@/content/site";
import { FillHeading } from "../motion/FillHeading";
import { Badge } from "../ui/Badge";
import { ButtonLink } from "../ui/ButtonLink";

/** Card colour, text colour and tick colour, by position. */
const looks = [
  { card: "bg-green", text: "text-cream-2", rule: "border-cream/18", tick: "before:bg-cream-2 before:text-green" },
  { card: "bg-brown", text: "text-cream-2", rule: "border-cream/18", tick: "before:bg-cream-2 before:text-brown" },
  { card: "bg-yellow", text: "text-ink", rule: "border-ink/15", tick: "before:bg-ink before:text-yellow" },
];

/**
 * No JavaScript: every card is sticky at the same height, and each folder tab sits
 * further right, so a covered card still shows its tab.
 */
export function Pricing() {
  return (
    <section id="pricing" className="py-[clamp(70px,9vw,130px)]">
      <div className="wrap">
        <div className="mb-[clamp(36px,4vw,56px)] flex flex-col items-center gap-[18px] text-center">
          <Badge>{pricing.badge}</Badge>
          <FillHeading lines={pricing.title} />
          <p className="max-w-[52ch] text-[17px]">
            {pricing.note}{" "}
            {services.items.map((service, i, all) => (
              <Fragment key={service.slug}>
                {i > 0 && (i === all.length - 1 ? " or " : ", ")}
                <a href={serviceHref(service)} className="font-semibold underline underline-offset-4 hover:text-orange">
                  {service.name}
                </a>
              </Fragment>
            ))}
            .
          </p>
        </div>
        {/* The bottom padding gives earlier cards room to stay stuck while the last one lands. */}
        <div className="mx-auto max-w-[1080px] pt-10 pb-[90px]">
          {pricing.plans.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const look = looks[index % looks.length];
  const pad = "px-[clamp(20px,2.4vw,36px)]";

  return (
    <article
      className={`sticky top-[clamp(80px,12vh,120px)] mb-[clamp(60px,8vh,90px)] last:mb-0 ${look.text}`}
      style={{ "--n": index } as CSSProperties}
    >
      <div
        aria-hidden="true"
        className={`absolute bottom-full left-[calc(var(--n)*33%+1%)] flex h-[38px] w-[31%] items-center justify-center gap-2 rounded-t-[10px] text-xs leading-[1.55] font-semibold [clip-path:polygon(10%_0,90%_0,100%_100%,0_100%)] min-[761px]:left-[calc(var(--n)*26%+6%)] min-[761px]:w-[24%] min-[761px]:text-sm min-[761px]:leading-[1.55] ${look.card}`}
      >
        <svg width="14" viewBox="0 0 20 20" fill="currentColor" className="hidden min-[761px]:block">
          <path d="M10 0l2.5 7.5L20 10l-7.5 2.5L10 20l-2.5-7.5L0 10l7.5-2.5z" />
        </svg>
        {plan.name}
      </div>

      <div className={`rounded-[10px] py-[clamp(20px,2.4vw,32px)] ${pad} ${look.card}`}>
        <div className={`flex items-center justify-between border-b pb-[22px] ${look.rule}`}>
          <h3 className="h4">{plan.name}</h3>
          <span className="flex items-center gap-2 text-sm leading-[1.55] font-medium before:size-[5px] before:rounded-full before:bg-orange">
            Per project
          </span>
        </div>
        <div className="grid gap-[30px] pt-[26px] min-[761px]:grid-cols-[1.3fr_1fr]">
          <div>
            <div>Starts at</div>
            <div className="mt-1.5 mb-5 font-head text-[clamp(46px,5vw,68px)] leading-none font-extrabold">
              {plan.price}
              <span className="font-body text-sm leading-none font-medium"> /project</span>
            </div>
            <div className="flex gap-[clamp(30px,8vw,120px)] text-sm leading-[1.55]">
              <PlanFact label="Timeline" value={plan.timeline} />
              <PlanFact label="Revisions" value={plan.revisions} />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-6 text-[15px]">
            <p>{plan.note}</p>
            <ButtonLink label="Get started" href="#contact" className="btn-orange self-stretch [&>.btn-label]:flex-1" />
          </div>
        </div>
      </div>

      <div className="grid gap-1.5 bg-cream pt-1.5 min-[761px]:grid-cols-2">
        <div className={`rounded-[10px] py-6 text-[15px] ${pad} ${look.card}`}>
          What&apos;s included
          <ul className="mt-3.5 grid gap-2.5">
            {plan.includes.map((item) => (
              <PlanItem key={item} tick={look.tick} label={item} />
            ))}
          </ul>
        </div>
        <div className={`rounded-[10px] py-6 text-[15px] ${pad} ${look.card}`}>
          Add-ons
          <ul className="mt-3.5 grid gap-2.5">
            {plan.addOns.map((item) => (
              <PlanItem key={item.name} tick={look.tick} label={item.name} price={item.price} />
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function PlanFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      {label}
      <b className="mt-1 block text-base leading-[1.55] font-semibold">{value}</b>
    </div>
  );
}

function PlanItem({ tick, label, price }: { tick: string; label: string; price?: string }) {
  return (
    <li
      className={`flex items-center gap-2.5 before:grid before:size-[18px] before:flex-none before:place-items-center before:rounded-full before:text-[11px] before:font-bold before:content-['✓'] ${tick}`}
    >
      {label}
      {price && <span className="ml-auto">{price}</span>}
    </li>
  );
}
