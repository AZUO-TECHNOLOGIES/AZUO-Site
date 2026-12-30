import { Bot, Cloud, Cpu, Eye, Mic, Workflow } from "lucide-react";
import { ITEMS } from "./items";
import { MAIL } from "./mail";

/** The one address search engines should list. azuo.in redirects here. */
export const SITE = "https://www.azuo.in";
/** Change this when the words on the site change; the sitemap reports it. */
export const UPDATED = "2026-12-30";
export const ABOUT = "AZUO is an engineering studio in Coimbatore, India. We design and build custom AI systems, voice interfaces, computer vision, IoT and digital twins.";

export const SERVICES = [
  { Icon: Bot, name: "AI and agents", text: "Assistants, agents and models built around your own data and work.", parts: ["Agents", "language models", "knowledge search"] },
  { Icon: Mic, name: "Voice interfaces", text: "Software people can talk to, from speech to a finished action.", parts: ["Speech recognition", "intent", "realtime response"] },
  { Icon: Eye, name: "Computer vision", text: "Systems that read images, from phone cameras to satellites.", parts: ["Satellite imagery", "inspection", "recognition"] },
  { Icon: Cloud, name: "Backend and cloud", text: "The services, data and hosting that keep a product running.", parts: ["APIs", "security", "DevOps"] },
  { Icon: Cpu, name: "IoT and digital twins", text: "Live models of machines, fed by their own sensors.", parts: ["Sensors", "streaming data", "simulation"] },
  { Icon: Workflow, name: "Automation", text: "Repeated work handed to software, with people in control.", parts: ["Workflows", "integrations", "dashboards"] },
];

export const QUESTIONS = [
  ["What does AZUO do?", "AZUO is an engineering studio in Coimbatore, India. We design and build complete software systems: AI, voice, vision, IoT and the platforms around them. We also build products of our own."],
  ["Who do you work with?", "Startups, teams and businesses with a problem existing software can’t handle. Besides the industries above, we build for education, logistics and developer tools."],
  ["Do we need to know what software we want?", "No. Bring the problem. Working out the right answer is part of our job."],
  ["How do we start?", "Send us a message below. Tell us what you’re trying to solve, and add a budget or timeline if you have one."],
];

/** The picture shown when a page is shared; app/opengraph-image.png. */
export const SHARE = [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "AZUO: we engineer software that doesn’t exist yet" }];

const ORG = { "@id": `${SITE}/#org` };
const page = (type: string, path: string, name: string, description: string) => ({
  "@type": type, "@id": `${SITE}${path}#page`, url: `${SITE}${path}`, name, description, inLanguage: "en", dateModified: UPDATED, isPartOf: { "@id": `${SITE}/#site` }, about: ORG,
});

/** The company in the words search engines and assistants read. Only facts the pages also show. */
export const homeGraph = [
  {
    "@type": "Organization", ...ORG, name: "AZUO", alternateName: "AZUO Technologies", url: `${SITE}/`, description: ABOUT, email: MAIL,
    logo: { "@type": "ImageObject", url: `${SITE}/logo.png`, width: 512, height: 512 },
    address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    sameAs: ["https://github.com/AZUO-TECHNOLOGIES"],
    knowsAbout: SERVICES.map((s) => s.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog", name: "Services",
      itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.text, provider: ORG } })),
    },
  },
  { "@type": "WebSite", "@id": `${SITE}/#site`, url: `${SITE}/`, name: "AZUO", inLanguage: "en", publisher: ORG },
  page("WebPage", "/", "AZUO: custom AI software engineering studio", ABOUT),
  { "@type": "FAQPage", "@id": `${SITE}/#questions`, mainEntity: QUESTIONS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
];

export const PRODUCTS_ABOUT = "Six products AZUO is building: PALKI crop identification, the SmartAgri farmer app, AREE air quality, VoiceNav, Workspace and Digital Twin.";
export const productsGraph = [
  { ...page("CollectionPage", "/products", "Products AZUO is building", PRODUCTS_ABOUT), mainEntity: { "@id": `${SITE}/products#list` } },
  {
    "@type": "ItemList", "@id": `${SITE}/products#list`, numberOfItems: ITEMS.length,
    itemListElement: ITEMS.map((p, i) => ({
      "@type": "ListItem", position: i + 1,
      item: { "@type": "SoftwareApplication", "@id": `${SITE}/products#${p.id}`, url: `${SITE}/products#${p.id}`, name: p.name, description: p.what, applicationCategory: p.kind, creator: ORG },
    })),
  },
  {
    "@type": "BreadcrumbList",
    itemListElement: [{ "@type": "ListItem", position: 1, name: "AZUO", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Products", item: `${SITE}/products` }],
  },
];
