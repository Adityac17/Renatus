import { serviceHref, services } from "@/content/site";

export function OtherServices({ current }: { current: string }) {
  return (
    <section className="py-[clamp(70px,9vw,130px)]">
      <div className="wrap">
        <h2 className="h4 mb-6">More of what we do</h2>
        <ul className="grid gap-x-10 border-t-2 border-ink min-[801px]:grid-cols-3">
          {services.items
            .filter((item) => item.slug !== current)
            .map((item) => (
              <li key={item.slug} className="border-b-2 border-ink">
                <a href={serviceHref(item)} className="group block py-6">
                  <span className="font-head text-[clamp(26px,2.5vw,36px)] leading-none font-extrabold uppercase transition-colors group-hover:text-orange">
                    {item.name}
                  </span>
                  <span className="mt-2 block">{item.price}</span>
                </a>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
