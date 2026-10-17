import { business } from "@/content/data/business";
import type { Locale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";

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
 * JewelryStore JSON-LD from confirmed data only (docs/BUSINESS_INFO.md).
 * Omits email, reviews/ratings and price range — none are confirmed or wanted.
 */
export function buildLocalBusinessJsonLd(locale: Locale) {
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
    "@id": absoluteUrl("/#store"),
    name: business.name,
    alternateName: [business.localName, business.social.facebookName],
    url: absoluteUrl(`/${locale}`),
    image: [absoluteUrl("/images/store/V-06.webp"), absoluteUrl("/images/store/V-01.webp")],
    logo: absoluteUrl("/brand/logo-stacked.svg"),
    foundingDate: String(business.foundedYear),
    telephone: business.phone.landline.tel,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: business.phone.mobile.tel,
        contactType: "customer service",
        availableLanguage: ["Turkish", "English"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    hasMap: business.maps.directions,
    paymentAccepted: "Cash, Credit Card",
    sameAs: [business.social.instagram, business.social.facebook, business.maps.yandex],
    openingHoursSpecification,
  };
}

/** Breadcrumb JSON-LD for collection, category and piece pages. */
export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Serialises JSON-LD safely for a <script> tag (no closing-tag injection). */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
