/**
 * Sample work: six landing pages for made-up businesses, and one dashboard design.
 * None of it is client work, so nothing here may claim a client or a result.
 * To add a piece, put its pictures in public/work/pages and copy an entry.
 */

const LIVE = "https://adityac17.github.io/renatus-samples";

export type Shot = { src: string; width: number; height: number; alt: string };

export type Sample = {
  slug: string;
  name: string;
  category: string;
  /** One sentence for the home page card. */
  line: string;
  description: string;
  features: string[];
  fonts?: string;
  shot: Shot;
  phone?: Shot;
  /** The panel colour behind the pictures. */
  tone: string;
  /** Leave out for a piece that has no page to visit. */
  href?: string;
  creditsHref?: string;
  /** Shown under the pictures, for a design that was never built. */
  caption?: string;
};

type LandingPage = Omit<Sample, "shot" | "phone" | "href" | "creditsHref" | "caption"> & {
  business: string;
  shotAlt?: string;
};

/** Fills in the picture paths and links, which follow the same pattern for every landing page. */
const landingPage = ({ business, shotAlt, ...page }: LandingPage): Sample => ({
  ...page,
  shot: {
    src: `/work/pages/${page.slug}.webp`,
    width: 2000,
    height: 1250,
    alt: shotAlt ?? `Sample landing page for ${page.name}, ${business}.`,
  },
  phone: { src: `/work/pages/${page.slug}-phone.webp`, width: 720, height: 1465, alt: "" },
  href: `${LIVE}/${page.slug}/`,
  creditsHref: `${LIVE}/${page.slug}/credits.html`,
});

export const flagship = landingPage({
  slug: "hvac-flagship",
  name: "Ordway Heating & Air",
  category: "Furnace and AC repair",
  business: "a fictional furnace and AC repair company in Omaha",
  shotAlt:
    "Symptom checker on the sample landing page for Ordway Heating & Air, a fictional furnace and AC repair company in Omaha. It shows likely causes, a sample price and a house drawing.",
  line: "A furnace and AC repair page where homeowners check a symptom and see the likely cause and a sample price before they call.",
  description:
    "The page is built around a symptom checker. A homeowner picks one of 12 symptoms and sees how urgent it is, the likely causes in order, what to try first, a sample price, and a small house drawing that highlights where to look. One button then fills the booking form with that symptom.",
  features: [
    "Symptom checker with 12 symptoms and urgency levels, which works without JavaScript",
    "House diagram that highlights the part to check",
    "A button that fills the booking form with the chosen symptom",
    "Sample price list, questions and a three-step \"what happens next\" list",
  ],
  fonts: "Source Serif 4 and Libre Franklin",
  tone: "#204c39",
});

const roofing = landingPage({
  slug: "roofing",
  name: "Larkbrook Roofing",
  category: "Roof replacement",
  business: "a fictional roof replacement company in Denver",
  line: "A roof replacement page for Denver homeowners, built around a free inspection and a written quote.",
  description:
    "A page for a roofing company that replaces asphalt, metal and cedar roofs in one to three days. It shows services with sample prices, walks through the three days of a replacement, and answers common questions before asking the visitor to book an inspection.",
  features: [
    "Services with sample prices",
    "A roof replacement told day by day, with photos that stay pinned as you scroll",
    "Questions on timing, hail-damage insurance claims, winter work and payment",
    "Inspection booking form",
  ],
  fonts: "Zilla Slab and Rethink Sans",
  tone: "#e4572c",
});

const dental = landingPage({
  slug: "dental-implants",
  name: "Bellwyn Dental Implants",
  category: "Dental implants",
  business: "a fictional dental implant clinic in Scottsdale",
  line: "A dental implant clinic page for Scottsdale, with treatment prices and a consult planned on a 3D scan.",
  description:
    "A page for a clinic offering single implants, implant bridges and full-arch implants. It shows treatments with sample prices, presents the implant plan as a single page, and answers questions on pain, lifespan, insurance and monthly payment.",
  features: [
    "Implant treatments with sample prices",
    "An implant plan section with a photo that develops as you scroll",
    "Questions on pain, lifespan, bone loss, insurance and monthly payment",
    "Consult booking form with phone and preferred day",
  ],
  fonts: "Schibsted Grotesk",
  tone: "#f4d64a",
});

const kitchen = landingPage({
  slug: "kitchen-bath",
  name: "Hollis Lane Kitchens & Baths",
  category: "Kitchen and bath remodeling",
  business: "a fictional kitchen and bathroom remodeling company in Charlotte",
  line: "A kitchen and bath remodeling page for Charlotte, with one designer throughout and a fixed price signed before demolition.",
  description:
    "A page for a company that remodels kitchens and bathrooms. It shows remodels with sample prices, walks through a six-week kitchen remodel, and answers questions about living at home, permits and price changes.",
  features: [
    "Remodel types with sample prices",
    "A six-week kitchen remodel told through scroll-pinned photos",
    "Questions on living at home, permits, fixed price and payment",
    "Design visit booking form",
  ],
  fonts: "Bricolage Grotesque and Figtree",
  tone: "#482825",
});

const heating = landingPage({
  slug: "hvac",
  name: "Tallis Heating & Air",
  category: "Heating and air repair",
  business: "a fictional heating and air repair company in Salt Lake City",
  line: "A heating and air repair page for Salt Lake City, with same-day weekday visits and a flat price before work starts.",
  description:
    "A page for a company that repairs furnaces, heat pumps and central air. It lists services with sample prices, explains how a repair visit goes in three steps, and answers the usual questions about brands, fees and repair or replace.",
  features: [
    "Services with sample prices",
    "A repair visit told in three scroll-pinned photo steps",
    "Questions on response time, brands, visit fee, repair or replace, and payment",
    "Service visit booking form",
  ],
  fonts: "Hanken Grotesk",
  tone: "#204c39",
});

const medSpa = landingPage({
  slug: "med-spa",
  name: "Oriel Skin Studio",
  category: "Medical spa",
  business: "a fictional medical spa in Austin",
  line: "A med spa page for Austin where every treatment starts with a free skin consult and a written plan.",
  description:
    "A page for a skin studio offering facials, laser hair removal, peels and wrinkle relaxers. It lists treatments with sample prices, answers first-visit questions, and asks visitors to book a free consult.",
  features: [
    "Treatments with sample prices",
    "Text that highlights word by word as you scroll",
    "Questions on who does treatments, laser sessions, peel downtime and payment",
    "Consult booking form with phone and preferred day",
  ],
  fonts: "Red Hat Display and Red Hat Text",
  tone: "#e4572c",
});

const dashboard: Sample = {
  slug: "second-call-dashboard",
  name: "Second Call dashboard",
  category: "Design concept",
  line: "A dashboard design for win-back campaigns, showing jobs booked, quotes won back and AI replies waiting for approval.",
  description:
    "A home service owner sees at a glance what a win-back campaign brought in: jobs booked from past customers, what they are worth, and how many people opened, replied and booked. AI drafts the replies, and nothing goes out until the owner sends it.",
  features: [
    "One headline number, with every booked job stacked by week",
    "AI replies the owner can edit or send",
    "The steps from email sent to booked job",
    "Old quotes won back, with the value of each",
  ],
  shot: {
    src: "/work/pages/second-call-dashboard.webp",
    width: 2000,
    height: 1306,
    alt: "Second Call dashboard design for Demo HVAC Co, with sample figures: 12 jobs booked from past customers, three AI replies waiting for approval, jobs booked per week and $18,400 of old quotes won back.",
  },
  tone: "#204c39",
  caption: "Design concept, sample data.",
};

/** The flagship leads, then these four sit under it on the home page. */
export const homeSamples = [roofing, dental, kitchen, dashboard];

/** Everything, in the order the work page shows it. */
export const samples = [flagship, roofing, heating, dental, medSpa, kitchen, dashboard];
