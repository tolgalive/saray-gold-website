export type Weekday =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export type DayHours = {
  day: Weekday;
  open?: string;
  close?: string;
  closed: boolean;
};

/** Keys only — the visible labels live in the dictionaries. */
export type ServiceKey =
  | "repair"
  | "ringResizing"
  | "customOrders"
  | "nameEngraving"
  | "goldExchange"
  | "goldTrading";

export type TrustKey =
  | "invoice"
  | "diamondCertificate"
  | "guarantee"
  | "exchange";

export type PaymentKey = "creditCard" | "cash";

/**
 * Confirmed business information only — mirrors docs/BUSINESS_INFO.md.
 * Everything here was confirmed by the owner. Do not add unconfirmed facts
 * (email, installments, history beyond the founding year, etc.).
 */
export const business = {
  name: "Saray Gold & Diamond",
  localName: "Saray Kuyumculuk Ankara",
  foundedYear: 1990,
  address: {
    full: "Selin İş Merkezi, Turan Güneş Bulvarı No:22/A, Yıldızevler, Çankaya, Ankara, Türkiye",
    streetAddress: "Selin İş Merkezi, Turan Güneş Bulvarı No:22/A, Yıldızevler",
    locality: "Çankaya",
    region: "Ankara",
    country: "TR",
  },
  geo: {
    latitude: 39.87446,
    longitude: 32.862358,
  },
  phone: {
    /** Store landline — the main "Call" button dials this. */
    landline: {
      displayNumber: "0312 442 74 82",
      tel: "+903124427482",
    },
    mobile: {
      displayNumber: "+90 536 564 28 90",
      tel: "+905365642890",
    },
  },
  whatsapp: {
    displayNumber: "+90 536 564 28 90",
    /** International format, no "+", no spaces — required by the wa.me URL scheme. */
    internationalNumber: "905365642890",
  },
  maps: {
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=39.874460,32.862358",
    yandex: "https://yandex.com.tr/maps/org/saray_gold_diamond/1003973356/",
    /** Google Business listing link — empty until the owner sends it. Hidden while empty. */
    googleListing: "",
  },
  social: {
    instagram: "https://www.instagram.com/saraykuyumcuankara/",
    instagramHandle: "@saraykuyumcuankara",
    facebook: "https://www.facebook.com/saraykuyumculukmucevheratbu",
    facebookName: "Saray Kuyumculuk Mücevherat",
    yandexMaps: "https://yandex.com.tr/maps/org/saray_gold_diamond/1003973356/",
  },
  services: [
    "repair",
    "ringResizing",
    "customOrders",
    "nameEngraving",
    "goldExchange",
    "goldTrading",
  ] satisfies ServiceKey[],
  trust: ["invoice", "diamondCertificate", "guarantee", "exchange"] satisfies TrustKey[],
  payment: ["creditCard", "cash"] satisfies PaymentKey[],
  hours: [
    { day: "monday", open: "10:00", close: "20:00", closed: false },
    { day: "tuesday", open: "10:00", close: "20:00", closed: false },
    { day: "wednesday", open: "10:00", close: "20:00", closed: false },
    { day: "thursday", open: "10:00", close: "20:00", closed: false },
    { day: "friday", open: "10:00", close: "20:00", closed: false },
    { day: "saturday", open: "10:00", close: "20:00", closed: false },
    { day: "sunday", closed: true },
  ] satisfies DayHours[],
} as const;

/** Years in business, always calculated from the current year. */
export function yearsInBusiness(now: Date = new Date()): number {
  return now.getFullYear() - business.foundedYear;
}
