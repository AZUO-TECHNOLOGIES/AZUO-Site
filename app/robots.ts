import type { MetadataRoute } from "next";
import { SITE } from "./components/company";

export const dynamic = "force-static";

/** Everything is public. The second group names the crawlers behind AI search answers, so a later rule for others can't shut them out by accident. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Bingbot", "Applebot"], allow: "/" },
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
