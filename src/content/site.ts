/**
 * Every word, price and link on the site lives in this file.
 * Rename the studio by changing `brand.name`: the wordmark, page title,
 * loader and footer all read from it.
 */

const name = "Wobbo";

export const brand = {
  name,
  founder: "Aditya",
  founderRole: "Founder",
  tagline: "AI Automation Agency for Small Teams",
  description:
    "AI agents, n8n automations and fast Next.js websites for small teams. See starting prices and timelines, then book a call.",
};

export const contact = {
  // PLACEHOLDERS: replace all three before launch.
  email: "hello@wobbo.example",
  phone: "+1 (555) 010-0420",
  /** A Cal.com or Calendly link. When set, the footer button opens it instead of an email. */
  bookingUrl: "",
};

export const contactHref = contact.bookingUrl || `mailto:${contact.email}`;
export const phoneHref = `tel:${contact.phone.replace(/[^+\d]/g, "")}`;

/** Real profile links only. While this is empty, the footer hides its "Elsewhere" column. */
export const socials: NavLink[] = [];

export type NavLink = { label: string; href: string };

const links = {
  home: { label: "Home", href: "/#top" },
  work: { label: "Work", href: "/#work" },
  services: { label: "Services", href: "/#services" },
  pricing: { label: "Pricing", href: "/#pricing" },
  about: { label: "About", href: "/#about" },
  // Every page ends with the footer, so this one never leaves the page.
  contact: { label: "Contact", href: "#contact" },
} satisfies Record<string, NavLink>;

export const nav = {
  bar: [links.home, links.work, links.services, links.about],
  menu: [links.home, links.work, links.services, links.pricing, links.about, links.contact],
  cta: { label: "Say hello", href: "#contact" },
  homeHref: links.home.href,
  pricingHref: links.pricing.href,
};

export const loader = {
  steps: ["Waking up the agents", "Connecting your CRM", "Brewing night-shift coffee"],
  finalStep: "All systems go",
};

export const hero = {
  kicker: { highlight: "AI automation", text: "and web studio" },
  title: "We build AI that works overtime",
  /** Sits under the headline from 8pm to 6am in the visitor's own time zone. Preview with ?night or ?day. */
  nightLine: "Your rivals sleep. Our agents don't.",
  tags: ["AI agents", "Next.js sites"],
  flow: ["New lead", "AI qualifies", "CRM updated", "Call booked ✓"],
  flowLabel: "Example workflow: new lead, AI qualifies, CRM updated, call booked",
  blurb:
    "Agents, automations and fast websites that win you leads while your team gets its evenings back.",
  terminal: [
    { command: "status", output: "shipping an n8n lead agent" },
    { command: "uptime", output: "agents running while you sleep" },
    { command: "ls ./stack", output: "n8n  next.js  supabase  claude" },
    { command: "book --call", output: "opening calendar... see you there" },
  ],
};

export const intro = {
  badge: "Who we are",
  title: `At ${name} we turn copy-paste busywork into quiet automations and slow sites into fast ones, so your team spends its time on customers, not on tabs.`,
  tools: [
    "Gmail", "Slack", "HubSpot", "Notion", "GoHighLevel",
    "WhatsApp", "Google Sheets", "Stripe", "Calendly", "Airtable",
  ],
};

export type WorkShot = {
  name: string;
  /** A file in public/work, with its real size in pixels. */
  src: string;
  width: number;
  height: number;
  /** A drawn stand-in. The "Sample pictures" line shows until no shot has this. */
  sample?: boolean;
};

/** Keep at least five, so the strip always fills a wide screen. */
export const workShots: WorkShot[] = [
  { name: "n8n workflow", src: "/work/n8n-workflow.webp", width: 1260, height: 840, sample: true },
  { name: "Short clip", src: "/work/short-clip.webp", width: 521, height: 840, sample: true },
  { name: "Website build", src: "/work/website-build.webp", width: 1176, height: 840, sample: true },
  { name: "UGC video", src: "/work/ugc-video.webp", width: 521, height: 840, sample: true },
  { name: "Results dashboard", src: "/work/results-dashboard.webp", width: 1092, height: 840, sample: true },
  { name: "Chat agent", src: "/work/chat-agent.webp", width: 605, height: 840, sample: true },
];

export type Project = {
  name: string;
  category: string;
  /** Text drawn over the artwork. */
  logo: string;
  logoItalic?: boolean;
  art: "peach" | "rings" | "soft" | "bolt";
  color: string;
  /** The case study page. Without it the card is not a link. */
  href?: string;
  /** Puts a "Sample" label on the card. Remove it once the project is real. */
  sample?: boolean;
};

export const work = {
  badge: "Featured work",
  title: ["Less busywork.", `More ${name}.`],
  /** Set this to the page that lists every project. The button is hidden until then. */
  allHref: "",
  projects: [
    { name: "Inbox Autopilot", category: "n8n automation", logo: "inbox/pilot", art: "peach", color: "#e4572c", sample: true },
    { name: "Clinic Booking Agent", category: "AI agent", logo: "BookBot", art: "rings", color: "#1d2a5a", sample: true },
    { name: "Lead Engine", category: "Lead generation", logo: "Lead Engine", logoItalic: true, art: "soft", color: "#8a9a3a", sample: true },
    { name: "Clip Factory", category: "Clipping & UGC", logo: "CLIP FACTORY", art: "bolt", color: "#7b2fbe", sample: true },
  ] satisfies Project[] as Project[],
};

export type Service = {
  name: string;
  /** The page address: /services/<slug>. Its copy is in service-pages.ts. */
  slug: string;
  time: string;
  price: string;
  text: string;
  includes: string[];
  sticker: "monitor" | "palette" | "megaphone" | "film";
  /** Preview card colours: background and text. */
  tone: string;
  ink: string;
};

export const serviceHref = (service: Pick<Service, "slug">) => `/services/${service.slug}`;

export const services = {
  badge: "What we do",
  title: ["AI, websites and leads.", "All in one place."],
  items: [
    {
      name: "AI automation", slug: "ai-automation", time: "1 to 3 weeks", price: "From $1,200", sticker: "monitor",
      tone: "#204c39", ink: "#f5eed6",
      text: "n8n workflows and AI agents that take the repetitive work off your team: inboxes, follow-ups, reports and data entry.",
      includes: ["Process audit", "n8n workflows", "AI agents with Claude", "Hand-off and docs"],
    },
    {
      name: "Website builds", slug: "websites", time: "2 to 4 weeks", price: "From $1,800", sticker: "palette",
      tone: "#e4572c", ink: "#f5eed6",
      text: "Fast Next.js and Supabase sites and web apps, with the kind of motion that makes people stay a little longer.",
      includes: ["Design in Figma", "Next.js build", "Supabase backend", "Launch and hosting"],
    },
    {
      name: "Lead generation", slug: "lead-generation", time: "Ongoing", price: "From $900 / month", sticker: "megaphone",
      tone: "#f4d64a", ink: "#03200c",
      text: "Targeted lead lists and automated outreach so your calendar fills without cold-calling all day.",
      includes: ["Ideal customer list", "Enrichment", "Automated outreach", "Weekly report"],
    },
    {
      name: "Clipping & UGC", slug: "clipping-ugc", time: "Ongoing", price: "From $700 / month", sticker: "film",
      tone: "#03200c", ink: "#f5eed6",
      text: "Short clips cut from your long videos, plus UGC-style content that feels native to each platform.",
      includes: ["Clip selection", "Captions and edits", "UGC scripts", "Posting schedule"],
    },
  ] satisfies Service[] as Service[],
};

export type Plan = {
  name: string;
  price: string;
  timeline: string;
  revisions: string;
  note: string;
  includes: string[];
  addOns: { name: string; price: string }[];
};

export const pricing = {
  badge: "Simple pricing",
  title: ["Honest prices,", "no plot twists."],
  note: "Plans put the pieces together for you. Need just one service? See prices for",
  plans: [
    {
      name: "The Spark", price: "$1,200", timeline: "3 weeks", revisions: "2 rounds",
      note: "One automation that saves your team hours every week, built and handed over.",
      includes: ["Process audit call", "One n8n workflow", "AI step with Claude", "Loom walkthrough"],
      addOns: [{ name: "Extra workflow", price: "$600" }, { name: "Monthly care", price: "$150" }],
    },
    {
      name: "The Fizz", price: "$3,200", timeline: "5 weeks", revisions: "3 rounds",
      note: "A fast website plus the automations behind it, so every lead is captured and followed up.",
      includes: ["Next.js website", "Supabase backend", "Lead capture flow", "CRM automation"],
      addOns: [{ name: "Extra page", price: "$300" }, { name: "Booking system", price: "$800" }],
    },
    {
      name: "The Firework", price: "$6,500", timeline: "7 weeks", revisions: "4 rounds",
      note: "Website, AI agents and a lead engine from one team, start to finish.",
      includes: ["Everything in The Fizz", "Custom AI agent", "Lead generation setup", "Three months of support"],
      addOns: [{ name: "Clipping package", price: "$700/mo" }, { name: "UGC videos", price: "$1,200" }],
    },
  ] satisfies Plan[] as Plan[],
};

export const about = {
  badge: "About me",
  title: ["A bit about me"],
  lead: `I'm ${brand.founder}, a college student and developer who builds AI automations, agents and full-stack web apps.`,
  paragraphs: [
    `${name} is an AI automation and web studio. It also covers lead generation, clipping and UGC content, so one team can take a business from first click to booked call.`,
    "I like shipping fast, honest numbers and systems that keep working after I hand them over.",
  ],
  stats: [
    { title: "AI", text: "agents and n8n" },
    { title: "Web", text: "Next.js and Supabase" },
    { title: "Growth", text: "leads and content" },
  ],
  now: ["Building AI agents with Claude Code", "Wiring n8n workflows into client CRMs", "Shipping this site"],
  tools: ["Claude Code", "n8n", "Next.js", "Supabase", "Google AI Studio", "GSAP", "Lenis", "Figma"],
};

export const footer = {
  badge: "Got a hunch?",
  title: ["Let's automate the boring bits"],
  cta: "Say hello",
  pitch: "Tired of doing the same task twenty times a week? Tell us what eats your day and we will automate it.",
  columns: [
    { title: "Quick links", links: [links.home, links.work, links.pricing, links.about] },
    { title: "Services", links: services.items.map((item) => ({ label: item.name, href: serviceHref(item) })) },
    ...(socials.length ? [{ title: "Elsewhere", links: socials }] : []),
  ],
  legal: `© 2026 ${name}. Sample brand and content for a layout study.`,
};

/** The form in the footer. Each message carries one of these purposes. */
export const contactForm = {
  title: "Contact me",
  purposeLabel: "What's it about?",
  purposes: [...services.items.map((service) => service.name), "Something else"],
  detailsLabel: "Anything I should know?",
  detailsPlaceholder: "What eats most of your week?",
  submit: "Send message",
};
