import { hero } from "@/content/site";
import { FlowStrip } from "./FlowStrip";
import { FounderCard } from "./FounderCard";
import { HeroHeadline } from "./HeroHeadline";
import { HeroStage } from "./HeroStage";

export function Hero() {
  return (
    <HeroStage>
      <div className="wrap hero-in" data-hero-drift>
        <HeroHeadline />
        <FlowStrip />
      </div>
      <div className="hero-foot" data-hero-drift>
        <div className="wrap">
          <FounderCard />
          <p className="hero-blurb">{hero.blurb}</p>
          <a href="#intro" className="scroll-hint">
            Scroll <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </HeroStage>
  );
}
