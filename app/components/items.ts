import type { SHAPES } from "./shapes";
import { SYSTEMS } from "./systems-data";

export type Item = { id: string; name: string; tag: string; shape: (typeof SHAPES)[number] };
const system = (id: string, slug: string, shape: Item["shape"]): Item => {
  const s = SYSTEMS.find((x) => x.id === id)!;
  return { id: slug, name: s.name, tag: s.tagline, shape };
};
/** Everything AZUO is building, in the order both pages show it. */
export const ITEMS: Item[] = [
  { id: "palki", name: "PALKI", tag: "Crop identification from space.", shape: "field" },
  system("agri", "smartagri", "phone"),
  { id: "aree", name: "AREE", tag: "Regulatory decisions for air quality.", shape: "air" },
  system("voice", "voicenav", "voice"),
  system("work", "workspace", "block"),
  system("twin", "digital-twin", "twin"),
];
