import type { MetadataRoute } from "next";
import { SITE, UPDATED } from "./components/company";
import { hrefOf, ITEMS } from "./components/items";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/products", ...ITEMS.filter((p) => p.page).map(hrefOf)].map((path) => ({ url: `${SITE}${path}`, lastModified: UPDATED }));
}
