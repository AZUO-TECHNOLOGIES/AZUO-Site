/** Facts about the page for search engines, in the page as it is served. */
export function JsonLd({ graph }: { graph: object[] }) {
  const data = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />;
}
