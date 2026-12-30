import type { SHAPES } from "./shapes";
import { SYSTEMS } from "./systems-data";

export type Item = { id: string; name: string; tag: string; what: string; kind: string; shape: (typeof SHAPES)[number]; page?: true };
const system = (id: string, slug: string, shape: Item["shape"], kind: string, what: string): Item => {
  const s = SYSTEMS.find((x) => x.id === id)!;
  return { id: slug, name: s.name, tag: s.tagline, what, kind, shape };
};
/** Where a product's name leads: its own page, or its part of the products page until it has one. */
export const hrefOf = (p: Item) => (p.page ? `/products/${p.id}` : `/products#${p.id}`);
export const hrefById = (id: string) => hrefOf(ITEMS.find((p) => p.id === id)!);
/** Everything AZUO is building, in the order both pages show it. */
export const ITEMS: Item[] = [
  { id: "palki", name: "PALKI", tag: "Crop identification from space.", kind: "BusinessApplication", what: "PALKI is crop intelligence software built on satellite radar, used alone or with SmartAgri.", shape: "field", page: true },
  { ...system("agri", "smartagri", "phone", "BusinessApplication", "SmartAgri is a phone app that gives farmers a crop plan, pest watch and answers by voice."), page: true },
  { id: "aree", name: "AREE", tag: "Regulatory decisions for air quality.", kind: "BusinessApplication", what: "AREE is an air-quality dashboard for monitoring stations across Delhi-NCR.", shape: "air", page: true },
  system("voice", "voicenav", "voice", "BusinessApplication", "VoiceNav is a voice layer that lets people operate enterprise software by speaking."),
  system("work", "workspace", "block", "BusinessApplication", "Workspace is one place for a company’s people, tasks and AI agents."),
  system("twin", "digital-twin", "twin", "BusinessApplication", "Digital Twin is a platform that models factory machines from their sensors."),
];
