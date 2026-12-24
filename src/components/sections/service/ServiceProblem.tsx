import type { ServicePage } from "@/content/service-pages";
import { FillHeading } from "../../motion/FillHeading";
import { Badge } from "../../ui/Badge";

export function ServiceProblem({ problem }: { problem: ServicePage["problem"] }) {
  return (
    <section className="pt-[clamp(70px,9vw,130px)]">
      <div className="wrap grid gap-10 min-[901px]:grid-cols-2 min-[901px]:gap-16">
        <div>
          <Badge>Sound familiar?</Badge>
          <FillHeading lines={[problem.title]} className="mt-[18px] max-w-[14ch]" />
        </div>
        <ul className="border-t-2 border-ink">
          {problem.points.map((point) => (
            <li key={point} className="border-b-2 border-ink py-6 text-[clamp(19px,1.8vw,24px)] leading-[1.35] font-semibold">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
