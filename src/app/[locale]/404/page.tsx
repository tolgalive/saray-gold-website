import type { Metadata } from "next";
import NotFound from "@/app/[locale]/not-found";

/**
 * Exported as /tr/404.html and /en/404.html. Cloudflare serves the nearest
 * 404.html (with a 404 status) for any unknown path, e.g. /tr/typo, so the
 * visitor sees the branded page in the right layout. A copy of /tr/404.html
 * becomes the root /404.html for paths outside both locales (scripts/postbuild.mjs).
 */
export const metadata: Metadata = {
  title: "404",
  robots: { index: false, follow: false },
};

export default function NotFoundPage() {
  return <NotFound />;
}
