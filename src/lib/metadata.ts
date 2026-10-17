import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

type PageMetadataInput = {
  locale: Locale;
  /** Path after the locale, e.g. "/collections" ("" for the home page). */
  path: string;
  title: string;
  description: string;
  /** Use the title as-is instead of "Title | Saray Gold & Diamond". */
  absoluteTitle?: boolean;
  image?: { src: string; width: number; height: number; alt: string };
};

const DEFAULT_OG = { src: "/og/og.jpg", width: 1200, height: 630 };

/** Canonical URL, TR/EN alternates and Open Graph for one page. */
export function pageMetadata({ locale, path, title, description, absoluteTitle, image }: PageMetadataInput): Metadata {
  const og = image ?? { ...DEFAULT_OG, alt: "Saray Gold & Diamond" };
  return {
    metadataBase: new URL(siteUrl),
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        tr: `/tr${path}`,
        en: `/en${path}`,
        "x-default": `/tr${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "Saray Gold & Diamond",
      locale: locale === "tr" ? "tr_TR" : "en_GB",
      alternateLocale: locale === "tr" ? "en_GB" : "tr_TR",
      url: `/${locale}${path}`,
      title,
      description,
      images: [{ url: og.src, width: og.width, height: og.height, alt: og.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [og.src],
    },
  };
}
