import { ABOUT, QUESTIONS, SERVICES, SITE, STORIES } from "../components/company";
import { hrefOf, ITEMS } from "../components/items";
import { LINKEDIN, MAIL } from "../components/mail";

export const dynamic = "force-static";

/** A plain-text summary for AI assistants that look for one. It is written from the same words the pages use. */
export function GET() {
  const text = `# AZUO

> ${ABOUT}

## Pages

- [Home](${SITE}/): what AZUO does, its services, industries and how a project runs
- [Products](${SITE}/products): the products AZUO is building
${ITEMS.filter((p) => p.page).map((p) => `- [${p.name}](${SITE}${hrefOf(p)}): ${STORIES[p.id as keyof typeof STORIES].about}`).join("\n")}

## Services

${SERVICES.map((s) => `- ${s.name}: ${s.text}`).join("\n")}

## Products being built

${ITEMS.map((p) => `- [${p.name}](${SITE}${hrefOf(p)}): ${p.what}`).join("\n")}

## Common questions

${QUESTIONS.map(([q, a]) => `- ${q} ${a}`).join("\n")}

## Contact

- [${MAIL}](mailto:${MAIL})
- [LinkedIn](${LINKEDIN})
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
