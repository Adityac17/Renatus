import { brand, contact, contactHref, footer, phoneHref } from "@/content/site";
import { Avatar } from "../../art/Avatar";
import { FillHeading } from "../../motion/FillHeading";
import { Badge } from "../../ui/Badge";
import { ButtonLink } from "../../ui/ButtonLink";
import { RollLink } from "../../ui/RollLink";
import { GiantWordmark } from "./GiantWordmark";
import { NewsletterForm } from "./NewsletterForm";

const row =
  "grid gap-10 px-[clamp(20px,2.4vw,40px)] py-[clamp(28px,3vw,44px)] min-[801px]:grid-cols-2";
const contactLink = "mb-6 inline-block font-head text-[clamp(20px,1.8vw,26px)] leading-[1.55] font-extrabold";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative mt-5 rounded-t-[28px] bg-green text-cream-2 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[repeating-linear-gradient(135deg,rgb(250_244_223/.03)_0_1px,transparent_1px_7px)] min-[701px]:rounded-t-[44px]"
    >
      <div className="wrap relative z-3 flex flex-col items-center gap-5 pt-[clamp(80px,9vw,130px)] pb-[60px] text-center">
        <Badge>{footer.badge}</Badge>
        <FillHeading lines={footer.title} className="mb-3 max-w-[18ch]" />
        <ButtonLink label={footer.cta} href={contactHref} />
      </div>

      <div className="wrap">
        <div className="relative z-3 border border-b-0 border-cream/12">
          <div className={`border-b border-cream/12 ${row}`}>
            <div>
              <p className="mb-6 max-w-[24ch] indent-[3em] text-[clamp(18px,1.6vw,22px)] leading-[1.35]">{footer.pitch}</p>
              <div className="inline-flex items-center gap-3 rounded-full border border-cream/15 py-1.5 pr-[18px] pl-1.5">
                <div className="size-11 overflow-hidden rounded-full">
                  <Avatar />
                </div>
                <div>
                  <b className="font-bold">{brand.founder}</b>
                  <span className="block text-xs leading-[1.55] uppercase opacity-75">{brand.founderRole}</span>
                </div>
              </div>
            </div>
            <NewsletterForm />
          </div>

          <div className="relative flex min-h-[clamp(260px,25vw,380px)] flex-col justify-end overflow-hidden">
            <GiantWordmark />
            <div className={`relative z-1 flex-1 ${row}`}>
              <div>
                <span className="mb-1.5 block text-[15px]">Phone</span>
                <a href={phoneHref} className={contactLink}>
                  {contact.phone}
                </a>
                <span className="mb-1.5 block text-[15px]">Email</span>
                <a href={`mailto:${contact.email}`} className={`underline [text-underline-position:under] ${contactLink}`}>
                  {contact.email}
                </a>
              </div>
              <div className="grid grid-flow-col auto-cols-fr gap-5 text-[15px]">
                {footer.columns.map((column) => (
                  <div key={column.title}>
                    <h3 className="mb-3.5 text-xs leading-[1.55] font-medium tracking-[.04em] uppercase opacity-80">
                      {column.title}
                    </h3>
                    {column.links.map((link) => (
                      <RollLink key={link.label} {...link} className="mb-1.5 block" />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative z-1 flex flex-wrap justify-between gap-3 border-t border-cream/12 bg-linear-to-b/srgb from-transparent to-black/12 px-[clamp(20px,2.4vw,40px)] pt-[18px] pb-[22vw] text-sm leading-[1.55] min-[701px]:pb-[18px]">
              <span>{footer.legal}</span>
              <span>Terms · Privacy</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
