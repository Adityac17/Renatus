import { services } from "@/content/site";
import { stickers } from "../../art/stickers";
import { Badge } from "../../ui/Badge";
import { Lines } from "../../ui/Lines";
import { ServiceList } from "./ServiceList";

export function Services() {
  return (
    <section id="services" className="pb-[clamp(70px,9vw,130px)]">
      <div className="wrap">
        <div className="mb-[clamp(36px,4vw,56px)] flex flex-col items-center gap-[18px] text-center">
          <Badge>{services.badge}</Badge>
          <h2 className="h2">
            <Lines lines={services.title} />
          </h2>
        </div>
        <ServiceList
          services={services.items}
          // Drawn on the server, so the artwork stays out of the JavaScript bundle.
          stickers={services.items.map(({ sticker }) => {
            const Sticker = stickers[sticker];
            return <Sticker key={sticker} />;
          })}
        />
      </div>
    </section>
  );
}
