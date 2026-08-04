import { business } from "@/content/data/business";
import type { Locale } from "@/lib/i18n";

const WEEKDAY_SCHEMA: Record<string, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

/**
 * JewelryStore JSON-LD built only from confirmed data (docs/BUSINESS_INFO.md).
 * Deliberately omits telephone, email, reviews, and price range — none are
 * confirmed. See docs/MISSING_INFORMATION.md.
 */
export function buildLocalBusinessJsonLd(locale: Locale, siteUrl: string) {
  const openingHoursSpecification = business.hours
    .filter((entry) => !entry.closed)
    .map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: WEEKDAY_SCHEMA[entry.day],
      opens: entry.open,
      closes: entry.close,
    }));

  return {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: business.name,
    alternateName: business.localName,
    url: `${siteUrl}/${locale}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
    },
    sameAs: [business.social.instagram, business.social.facebook, business.social.yandexMaps],
    openingHoursSpecification,
  };
}
