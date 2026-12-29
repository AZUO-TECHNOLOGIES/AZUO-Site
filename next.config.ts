import type { NextConfig } from "next";

// Every picture is already a small WebP, so none goes through the resizer.
const images = { unoptimized: true };
// CF_PAGES=1 writes a plain static copy to ./cloudflare; without it the site builds as before.
const nextConfig: NextConfig = process.env.CF_PAGES
  ? { output: "export", distDir: "cloudflare", images }
  : { images };

export default nextConfig;
