/**
 * What the intern says. The answers are written in advance: the one whose words match the
 * question best wins. Prices, timelines and tools come from site.ts, so the chat and the
 * page always agree.
 */
import { about, brand, contact, intro, nav, pricing, serviceHref, services, type Plan, type Service } from "./site";

export const chat = {
  badge: "No question too small",
  title: ["Ask the intern"],
  lead: `It knows the services, the prices and the timelines. When it doesn't know, it says so and sends you to ${brand.founder}.`,
  name: "The intern",
  status: "Ready-made answers",
  reset: "Start over",
  placeholder: "Ask about prices, timing, tools...",
  note: `The answers are written in advance, not by an AI. ${brand.founder} confirms every price.`,
  shortcut: "Ask the intern",
};

export type Ticket = { title: string; price: string; items: string[]; link: { label: string; href: string } };

export type Reply = {
  text: string;
  chips: string[];
  link?: { label: string; href: string };
  ticket?: Ticket;
};

/** Where the visitor is in the plan finder. "start" means not in it. */
export type Step = "start" | "need" | { service: Service };

type Answer = {
  words: RegExp;
  /** How much each matching word counts. */
  weight: number;
  reply: () => Reply;
  next?: Step;
};

const [automation, websites, leads, clips] = services.items;
const [small, middle, full] = pricing.plans;

const TALK = `Talk to ${brand.founder}`;
const COST = "What does it cost?";
const FIT = "Which plan fits me?";
const TIME = "How long does it take?";
const AUTOMATE = "What can you automate?";
const PROCESS = "How does it work?";
const JUST_THAT = "Just that";
const WHOLE_SETUP = "The whole setup";
const whatIsIn = (plan: Plan) => `What is in ${plan.name}?`;

const START = [COST, FIT, TIME, AUTOMATE];
const toContact = { label: "Go to contact", href: nav.cta.href };

export const greeting: Reply = {
  text: "Hi, I'm the intern. I work the late shift, so ask whenever.",
  chips: START,
};

/** "From $900 / month" becomes "from $900/mo". */
const short = (price: string) => price.replace(/^From/, "from").replace(" / month", "/mo");

const serviceTicket = (service: Service): Ticket => ({
  title: service.name,
  price: short(service.price),
  items: service.includes,
  link: { label: "See the full service", href: serviceHref(service) },
});

const planTicket = (plan: Plan): Ticket => ({
  title: plan.name,
  price: `from ${plan.price}`,
  items: plan.includes,
  link: { label: "See it on the price list", href: nav.pricingHref },
});

const planAnswer = (plan: Plan, other: string): Answer => ({
  // The last word of the name: "The Spark" is found by "spark".
  words: new RegExp(`\\b${plan.name.split(" ").at(-1)}\\b`, "gi"),
  weight: 3,
  reply: () => ({ text: plan.note, ticket: planTicket(plan), chips: [other, TALK] }),
});

/** First question of the plan finder, and the service each choice points to. */
const NEEDS: Record<string, Service> = {
  "Less busywork": automation,
  "A better website": websites,
  "More leads": leads,
  "More content": clips,
};

const care = small.addOns.find((item) => item.name === "Monthly care");

const answers: Answer[] = [
  {
    words: /\b(hi|hey|hello|yo|good (morning|evening|afternoon))\b/gi,
    weight: 0.5,
    reply: () => ({ text: "Hi! Ask me about prices, timing or what we build.", chips: START }),
  },
  {
    words: /\b(costs?|prices?|pricing|much|budget|rates?|expensive|cheap|quote|fees?)\b/gi,
    weight: 1,
    reply: () => ({
      text: `Project prices start at:\n${pricing.plans.map((plan) => `${plan.name}: ${plan.price}`).join("\n")}\n\n${leads.name} and ${clips.name} are monthly, ${short(leads.price)} and ${short(clips.price)}.`,
      chips: [FIT, whatIsIn(middle), TIME],
    }),
  },
  {
    words: /\b(automat\w*|n8n|workflows?|agents?|zapier|crm|inbox|emails?|repetitive|busywork|data entry)\b/gi,
    weight: 1.5,
    reply: () => ({
      text: `${automation.text} It usually takes ${automation.time}.`,
      ticket: serviceTicket(automation),
      chips: ["Which tools do you connect?", FIT],
    }),
  },
  {
    words: /\b(websites?|web ?apps?|sites?|landing|next\.?js|supabase|redesign|online store)\b/gi,
    weight: 1.5,
    reply: () => ({
      text: `${websites.text} Plan on ${websites.time}.`,
      ticket: serviceTicket(websites),
      chips: [whatIsIn(middle), PROCESS],
    }),
  },
  {
    words: /\b(leads?|outreach|prospect\w*|cold|customers|sales|clients)\b/gi,
    weight: 1.5,
    reply: () => ({ text: leads.text, ticket: serviceTicket(leads), chips: [FIT, TALK] }),
  },
  {
    words: /\b(clips?|clipping|ugc|videos?|reels?|shorts|tiktok|youtube|podcasts?|content|captions?)\b/gi,
    weight: 1.5,
    reply: () => ({ text: clips.text, ticket: serviceTicket(clips), chips: [COST, TALK] }),
  },
  planAnswer(small, whatIsIn(middle)),
  planAnswer(middle, whatIsIn(full)),
  planAnswer(full, FIT),
  {
    words: /\b(long|time|timeline|weeks?|fast|soon|deadline|when|quick\w*|start)\b/gi,
    weight: 1.2,
    reply: () => ({
      text: `Single automations take ${automation.time}, websites ${websites.time}.\n\nFull projects:\n${pricing.plans.map((plan) => `${plan.name}: ${plan.timeline}`).join("\n")}`,
      chips: [PROCESS, COST],
    }),
  },
  {
    words: /\b(process|steps?|how does it work|how do you work|onboard\w*|revisions?|handoff|hand over)\b/gi,
    weight: 1.2,
    reply: () => ({
      text: "For an automation: first we audit how you work now, then we build the n8n workflow, add the AI steps, and hand it over with docs so your team can run it.",
      chips: [TIME, "What happens after launch?"],
    }),
  },
  {
    words: /\b(support|maintenance|maintain|after|break\w*|care|fix)\b/gi,
    weight: 1.6,
    reply: () => ({
      text: `${full.name} includes three months of support.${care ? ` On ${small.name} you can add monthly care for ${care.price}.` : ""}`,
      chips: [COST, TALK],
    }),
  },
  {
    words: /\b(tools?|integrat\w*|connect\w*|hubspot|slack|gmail|notion|gohighlevel|ghl|shopify|whatsapp|sheets|stripe|calendly|airtable|stack)\b/gi,
    weight: 1.7,
    reply: () => ({
      text: `We plug into tools like ${intro.tools.slice(0, -1).join(", ")} and ${intro.tools.at(-1)}. If yours is not on that list, ask ${brand.founder}.`,
      chips: [AUTOMATE, TALK],
    }),
  },
  {
    words: new RegExp(`\\b(${brand.founder}|founder|who (are|is|runs|owns)|team|about you)\\b`, "gi"),
    weight: 1.4,
    reply: () => ({
      text: `${brand.founder} runs the studio. In ${brand.founder}'s own words: "${about.lead}"`,
      chips: [TALK, AUTOMATE],
    }),
  },
  {
    words: /\b(are you (an? )?(ai|bot|robot|real|human)|chatgpt|claude)\b/gi,
    weight: 3,
    reply: () => ({
      text: "Not a person, and not an AI yet either. I pick from answers written in advance.",
      chips: START,
    }),
  },
  {
    words: /\b(talk|speak|call|contact|human|person|reach|meeting|book)\b/gi,
    weight: 2.5,
    reply: () => ({
      text: `The best way to reach ${brand.founder} is ${contact.email}. Say what eats most of your week and it'll be a useful first call.`,
      link: toContact,
      chips: [COST, FIT],
    }),
  },
  {
    words: /\b(thanks|thank you|thx|cheers|great|cool|perfect)\b/gi,
    weight: 0.5,
    reply: () => ({ text: "Any time. I'm here all night.", chips: START }),
  },
  {
    words: /\b(which plan|fits? me|recommend\w*|right for me|what do i need|help me (choose|pick))\b/gi,
    weight: 3,
    reply: () => ({ text: "Two quick questions. What would help most right now?", chips: Object.keys(NEEDS) }),
    next: "need",
  },
];

/** The plan the finder lands on, from what they need and how much of it. */
function recommend(service: Service): Reply {
  if (service === automation) {
    return {
      text: `Start with ${small.name}. One automation, built and handed over.`,
      ticket: planTicket(small),
      chips: [PROCESS, TALK],
    };
  }
  if (service === websites) {
    return {
      text: `If you only need the site, a website build is enough. ${middle.name} at ${middle.price} adds the automations behind it.`,
      ticket: serviceTicket(websites),
      chips: [whatIsIn(middle), TALK],
    };
  }
  return {
    text: "That one runs monthly, so there is no project price.",
    ticket: serviceTicket(service),
    chips: [COST, TALK],
  };
}

/** Answers one question. Keep the returned step and pass it back with the next one. */
export function answer(question: string, step: Step): { reply: Reply; step: Step } {
  if (step === "need" && Object.hasOwn(NEEDS, question)) {
    return {
      reply: {
        text: "Got it. Just that, or the whole setup: website, agents and leads together?",
        chips: [JUST_THAT, WHOLE_SETUP],
      },
      step: { service: NEEDS[question] },
    };
  }
  if (typeof step === "object") {
    if (question === JUST_THAT) return { reply: recommend(step.service), step: "start" };
    if (question === WHOLE_SETUP) {
      return {
        reply: { text: `Then ${full.name}. One team does all of it.`, ticket: planTicket(full), chips: [TIME, TALK] },
        step: "start",
      };
    }
  }

  let best: Answer | undefined;
  let top = 0;
  for (const candidate of answers) {
    const score = (question.match(candidate.words)?.length ?? 0) * candidate.weight;
    if (score > top) [top, best] = [score, candidate];
  }
  if (best) return { reply: best.reply(), step: best.next ?? "start" };

  return {
    reply: {
      text: `I don't know that one, and I'd rather not guess. ${brand.founder} will: ${contact.email}`,
      link: toContact,
      chips: START,
    },
    step: "start",
  };
}
