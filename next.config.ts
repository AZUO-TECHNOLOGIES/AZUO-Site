import type { NextConfig } from "next";

// Every picture is already a small WebP, so none goes through the resizer.
const images = { unoptimized: true };
// CF_PAGES=1 writes a plain static copy to ./cloudflare; without it the site builds as before.
const nextConfig: NextConfig = process.env.CF_PAGES
  ? { output: "export", distDir: "cloudflare", images }
  : {
      images,
      poweredByHeader: false,
      headers: async () => [{
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      }],
    };

export default nextConfig;
