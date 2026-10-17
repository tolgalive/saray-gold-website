import type { Locale } from "@/lib/i18n";

/** Every internal URL is built here so slugs stay consistent across TR and EN. */
export const routes = {
  home: (locale: Locale) => `/${locale}`,
  collections: (locale: Locale) => `/${locale}/collections`,
  category: (locale: Locale, category: string) => `/${locale}/collections/${category}`,
  piece: (locale: Locale, category: string, id: string) => `/${locale}/collections/${category}/${id}`,
  gallery: (locale: Locale) => `/${locale}/gallery`,
  about: (locale: Locale) => `/${locale}/about`,
  contact: (locale: Locale) => `/${locale}/contact`,
  privacy: (locale: Locale) => `/${locale}/privacy`,
};

/** Locale-independent path of a page, e.g. "/collections" — used for hreflang. */
export function stripLocale(pathname: string): string {
  const rest = pathname.split("/").slice(2).join("/");
  return rest ? `/${rest}` : "";
}
