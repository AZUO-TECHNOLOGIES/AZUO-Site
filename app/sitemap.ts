import type { MetadataRoute } from "next";
import { SITE, UPDATED } from "./components/company";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/products"].map((path) => ({ url: `${SITE}${path}`, lastModified: UPDATED }));
}
