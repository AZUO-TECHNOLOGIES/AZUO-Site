import type { Metadata } from "next";
import { Bot, Cloud, Cpu, Eye, Mic, Workflow } from "lucide-react";
import { hrefOf, ITEMS } from "./items";
import { LINKEDIN, MAIL } from "./mail";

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
    sameAs: [LINKEDIN, "https://github.com/AZUO-TECHNOLOGIES"],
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

/** Each product with a page of its own: its title and summary for search engines, what it does, and its questions. */
export const STORIES = {
  palki: {
    title: "PALKI: satellite crop intelligence software",
    about: "PALKI is satellite crop intelligence software for crop records, field visits, procurement and insurance evidence. Use it with or without SmartAgri.",
    audience: "Agriculture departments, procurement teams and crop insurers",
    features: ["Crop estimate for each land parcel from Sentinel-1 radar", "Farmer confirmation in Telugu or English", "Crop registers and village reports", "Field visit planning", "Paddy area and arrival estimates for procurement", "Evidence reports for insurance"],
    questions: [
      ["Who can use PALKI?", "Agriculture departments, procurement teams, crop insurers and anyone else who needs to know what is growing where. We built it first for agriculture officers."],
      ["Do we need SmartAgri to use PALKI?", "No. PALKI works alone, and your team can record farmers’ answers. Adding SmartAgri lets farmers confirm their own crop from their phones."],
      ["How can a satellite see crops through cloud?", "PALKI uses radar from the Sentinel-1 satellites. Radar passes through cloud, and crops send it back differently as they grow. That change shows which crop is there."],
      ["Is PALKI in use today?", "It’s a working prototype, running on real parcels from one Telangana village. We’re open to working with a first organisation. Tell us how you’d use it."],
    ],
  },
  smartagri: {
    title: "SmartAgri: farmer advisory app with voice",
    about: "SmartAgri is a phone app for farmers with a crop plan, pest watch, mandi prices, schemes and answers by voice in Telugu and English. Works with PALKI.",
    audience: "Farmers",
    features: ["Questions by voice or text in Telugu or English", "Crop plan by growth stage", "Pest and disease watch", "Mandi prices", "Government schemes", "Natural farming guides"],
    questions: [
      ["Which crops does SmartAgri cover?", "Its crop plans cover paddy, maize, cotton, red gram, groundnut and chilli, the crops many Telangana farmers grow."],
      ["Does it work without internet?", "Farmers can answer and take photos with no network, and the app sends them later. Voice questions and fresh market prices need a connection."],
      ["How does it work with PALKI?", "PALKI asks which crop is in a field. The farmer answers in SmartAgri, and the officer sees that answer beside the satellite evidence."],
      ["Can farmers download it today?", "Not yet. It’s a working prototype that runs on real Android phones. If you work with farmers and want to try it, send us a message."],
    ],
  },
  aree: {
    title: "AREE: Delhi-NCR air quality and GRAP stages",
    about: "AREE maps live air quality across Delhi-NCR, matches readings to GRAP action stages and uses the weather forecast to show when pollution may build up.",
    audience: "Pollution-control and disaster-management teams",
    features: ["Live map of air-quality stations across Delhi-NCR", "Readings matched to GRAP stages by fixed rules", "Weather-based outlook for poor dispersion", "Station reports in PDF"],
    questions: [
      ["What is GRAP?", "The Graded Response Action Plan is the official set of steps for Delhi-NCR’s air. As air quality worsens, it moves through stages with stricter measures."],
      ["Does AREE give official orders?", "No. It shows the stage its readings point to. Only the authorities can bring a GRAP stage into force."],
      ["Does AI make the decisions?", "No. Fixed rules match the readings to a stage. AI is only used to put the reasons into plain words."],
      ["Where does the data come from?", "Government air-quality stations (CAQM and CPCB), Open-Meteo weather forecasts and NASA satellite fire detections."],
    ],
  },
};
type Story = keyof typeof STORIES;

export const PRODUCTS_ABOUT = "Six products AZUO is building: PALKI crop identification, the SmartAgri farmer app, AREE air quality, VoiceNav, Workspace and Digital Twin.";
const crumbs = (...names: [string, string][]) => ({
  "@type": "BreadcrumbList", itemListElement: names.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}` })),
});
const software = (p: (typeof ITEMS)[number]) => ({ "@type": "SoftwareApplication", "@id": `${SITE}/products#${p.id}`, url: `${SITE}${hrefOf(p)}`, name: p.name, description: p.what, applicationCategory: p.kind, creator: ORG });

export const productGraph = (id: Story) => {
  const s = STORIES[id], item = ITEMS.find((p) => p.id === id)!, path = `/products/${id}`, it = { "@id": `${SITE}/products#${id}` };
  return [
    { ...page("WebPage", path, s.title, s.about), about: it, mainEntity: it },
    { ...software(item), audience: { "@type": "Audience", audienceType: s.audience }, featureList: s.features },
    { "@type": "FAQPage", "@id": `${SITE}${path}#questions`, mainEntity: s.questions.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    crumbs(["AZUO", "/"], ["Products", "/products"], [item.name, path]),
  ];
};
export const productMeta = (id: Story): Metadata => ({
  title: STORIES[id].title, description: STORIES[id].about, alternates: { canonical: `/products/${id}` },
  openGraph: { title: STORIES[id].title, description: STORIES[id].about, url: `/products/${id}`, images: SHARE, siteName: "AZUO", type: "website", locale: "en_IN" },
});

export const productsGraph = [
  { ...page("CollectionPage", "/products", "Products AZUO is building", PRODUCTS_ABOUT), mainEntity: { "@id": `${SITE}/products#list` } },
  {
    "@type": "ItemList", "@id": `${SITE}/products#list`, numberOfItems: ITEMS.length,
    itemListElement: ITEMS.map((p, i) => ({
      "@type": "ListItem", position: i + 1,
      item: software(p),
    })),
  },
  crumbs(["AZUO", "/"], ["Products", "/products"]),
];
