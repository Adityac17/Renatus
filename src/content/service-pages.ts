import { intro, pricing, services, type Service } from "./site";

/**
 * Copy for the pages at /services/<slug>. Names, prices, timelines and the "what you get" titles
 * come from site.ts, so a price only ever changes in one place.
 */
export type ServicePage = {
  /** Browser tab and Google result. The studio name is added after it. */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  problem: { title: string; points: string[] };
  /** One line for each entry in the service's `includes`, in the same order. */
  details: [string, string, string, string];
  /** A real project. While it is missing, a marked placeholder shows until launch, then nothing. */
  example?: { title: string; text: string; result: string };
  price: { title: string; note: string };
  faq: { question: string; answer: string }[];
};

const [spark, fizz, firework] = pricing.plans;

const service = (slug: string) => {
  const match = services.items.find((item) => item.slug === slug);
  if (!match) throw new Error(`No service with the slug "${slug}" in site.ts`);
  return match;
};
const from = (item: Service) => item.price.replace("From ", "").replace(" / ", " a ");
const addOn = (plan: typeof spark, name: string) => {
  const match = plan.addOns.find((item) => item.name === name);
  if (!match) throw new Error(`No add-on called "${name}" in ${plan.name}`);
  return match.price;
};

const automation = service("ai-automation");
const websites = service("websites");
const leads = service("lead-generation");
const clips = service("clipping-ugc");

export type ServiceSlug = "ai-automation" | "websites" | "lead-generation" | "clipping-ugc";

export const servicePages: Record<ServiceSlug, ServicePage> = {
  "ai-automation": {
    metaTitle: "n8n Automation Agency: AI Agents and Workflows",
    metaDescription: `n8n workflows and AI agents that handle inboxes, follow-ups, reports and data entry. From ${from(automation)}, built in ${automation.time} with full hand-off docs.`,
    h1: "n8n automation and AI agents",
    lead: "We find the task your team repeats all week, then build a workflow that does it for them.",
    problem: {
      title: "Your team is doing a computer's job",
      points: [
        "Someone copies the same details from email to a sheet to your CRM.",
        "Leads wait hours for a reply because everyone is busy.",
        "The weekly report takes half a morning to put together.",
      ],
    },
    details: [
      "We map how the work happens today and pick the step worth automating first.",
      "The workflow connects the tools you already use, so nobody has to switch apps.",
      "Claude handles the parts that need reading, sorting or writing.",
      "You get written docs and a recorded walkthrough, so your team can run it without us.",
    ],
    price: {
      title: "What an n8n automation costs",
      note: `That covers one workflow in ${spark.name}: the audit, the build, an AI step and the walkthrough. Each extra workflow starts at ${addOn(spark, "Extra workflow")}.`,
    },
    faq: [
      {
        question: "How long does an automation take to build?",
        answer: `Most take ${automation.time}, from the first audit call to hand-off. How many tools it connects makes the biggest difference.`,
      },
      {
        question: "Which tools can you connect?",
        answer: `Common ones are ${intro.tools.slice(0, -1).join(", ")} and ${intro.tools.at(-1)}. If your tool has an API, n8n can usually reach it.`,
      },
      {
        question: "What happens after hand-off?",
        answer: `The workflow is yours, with docs your team can follow. If you'd rather have us look after it, monthly care is ${addOn(spark, "Monthly care")} a month.`,
      },
      {
        question: "What is the difference between a workflow and an AI agent?",
        answer:
          "A workflow follows fixed steps, such as saving every invoice to a sheet. An AI agent reads the situation and picks the next step, such as answering a customer or passing them to a person. Many projects use both.",
      },
    ],
  },
  websites: {
    metaTitle: "Next.js Web Development with Supabase",
    metaDescription: `Fast Next.js and Supabase websites and web apps, designed in Figma and launched in ${websites.time}. From ${from(websites)}, with hosting set up for you.`,
    h1: "Fast Next.js websites and web apps",
    lead: "We design and build sites that load quickly, move nicely and make the next step obvious.",
    problem: {
      title: "A slow site loses people before they read it",
      points: [
        "Visitors leave while the page is still loading on their phone.",
        "It looks like every other template in your industry.",
        "Enquiries land in an inbox and nobody follows up.",
      ],
    },
    details: [
      "You see and approve every page before any code is written.",
      "Pages arrive ready to read, which helps both visitors and search engines.",
      "Logins, forms and data live in one place that can grow with you.",
      "We put it on your domain, set up hosting and check it on real phones.",
    ],
    price: {
      title: "What a Next.js website costs",
      note: `That is for the website on its own. ${fizz.name} adds lead capture and CRM automation, and starts at ${fizz.price}.`,
    },
    faq: [
      {
        question: "How long does a website take?",
        answer: `Most take ${websites.time}, from first design to launch. ${fizz.name} takes ${fizz.timeline} because it includes the automations too.`,
      },
      {
        question: "Why Next.js?",
        answer:
          "It sends each page as finished HTML, so visitors see it quickly and search engines can read it. The same project can grow into a full web app later.",
      },
      {
        question: "Can I add pages or features later?",
        answer: `Yes. An extra page starts at ${addOn(fizz, "Extra page")} and a booking system at ${addOn(fizz, "Booking system")}.`,
      },
      {
        question: "Do you set up hosting?",
        answer: "Yes. Launch and hosting setup are part of every build, so you don't need to find someone else for it.",
      },
    ],
  },
  "lead-generation": {
    metaTitle: "Automated Lead Generation and Outreach",
    metaDescription: `Targeted lead lists, enrichment and automated outreach that fill your calendar without cold calling. From ${from(leads)}, with a weekly report.`,
    h1: "Automated lead generation",
    lead: "We find the people who fit, reach out for you and pass on the ones who reply.",
    problem: {
      title: "Finding clients eats the time you need for clients",
      points: [
        "Outreach stops whenever client work gets busy.",
        "Bought lists are full of people who would never buy.",
        "You can't tell which messages work and which get ignored.",
      ],
    },
    details: [
      "We agree on exactly who you want to talk to before we collect a single name.",
      "Each lead gets the context a message needs, such as role, company and tools.",
      "Messages and follow-ups go out on schedule, even in your busiest week.",
      "You see who was contacted, who replied and what we are changing next.",
    ],
    price: {
      title: "What lead generation costs",
      note: `This is an ongoing monthly service. If you also need a website and an AI agent, ${firework.name} includes the lead generation setup and starts at ${firework.price}.`,
    },
    faq: [
      {
        question: "Do you guarantee a number of leads?",
        answer:
          "No. Results depend on your offer, your market and your price, so a fixed promise would be a guess. The weekly report shows what is really happening.",
      },
      {
        question: "What do I get every week?",
        answer: "A report with who was contacted, who replied and what we plan to change. Replies reach you as they come in.",
      },
      {
        question: "Can leads go straight into my CRM?",
        answer: "Yes. New leads and replies can go into tools such as HubSpot, Airtable or Google Sheets.",
      },
      {
        question: "What do you need from me?",
        answer: "A clear offer, examples of your best clients and someone who can take the calls.",
      },
    ],
  },
  "clipping-ugc": {
    metaTitle: "Podcast Clipping Service and UGC Videos",
    metaDescription: `Short clips cut from your long videos, with captions, UGC scripts and a posting schedule. From ${from(clips)}. See what is included.`,
    h1: "Podcast clipping and UGC videos",
    lead: "You record once. We turn it into short videos people watch to the end.",
    problem: {
      title: "Your best moments are buried an hour in",
      points: [
        "You publish a long episode, and most people never see the good part.",
        "Editing short videos takes longer than recording did.",
        "Posting stops after two weeks because nobody has time.",
      ],
    },
    details: [
      "We watch the whole recording and pick the moments that work on their own.",
      "Every clip gets captions, tight cuts and a strong first few seconds.",
      "Scripts sound like a person talking, not like an advert.",
      "You know what goes out, where and when, before the month starts.",
    ],
    price: {
      title: "What podcast clipping costs",
      note: `UGC videos can be added to ${firework.name} from ${addOn(firework, "UGC videos")}.`,
    },
    faq: [
      {
        question: "What do I need to send you?",
        answer: "The full recording. Podcasts, webinars, livestreams and long YouTube videos all work.",
      },
      {
        question: "Which platforms are the clips for?",
        answer: "TikTok, Instagram Reels, YouTube Shorts and LinkedIn. Each clip is edited to feel native to where it will be posted.",
      },
      {
        question: "What is a UGC video?",
        answer:
          "UGC stands for user-generated content. It is a short video that looks like a customer made it, and brands use it for ads and social posts.",
      },
      {
        question: "Can I approve clips before they go out?",
        answer: "Yes. You see the clips and the posting schedule first.",
      },
    ],
  },
};
