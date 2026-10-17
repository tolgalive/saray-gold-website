/**
 * Public base URL, used for canonical links, Open Graph and structured data.
 * Set NEXT_PUBLIC_SITE_URL when deploying (the domain is not decided yet).
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export function absoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
