import type { NextConfig } from "next";

/**
 * Static export: `next build` writes plain HTML/CSS/JS to /out, which is served
 * by Cloudflare (see wrangler.jsonc). There is no Node.js server, so:
 * - the "/" → "/tr" redirect lives in public/_redirects (not proxy.ts),
 * - unknown paths get the nearest 404.html (see app/[locale]/404),
 * - images are served as-is: they are already resized WebP files
 *   (npm run images), so Next's image optimizer is not needed.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
