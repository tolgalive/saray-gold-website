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

/**
 * Confirmed business information only — mirrors docs/BUSINESS_INFO.md.
 * Do not add unconfirmed fields (phone, email, etc.) here; see docs/MISSING_INFORMATION.md.
 */
export const business = {
  name: "Saray Gold & Diamond",
  localName: "Saray Kuyumculuk Ankara",
  address: {
    full: "Yıldızevler Mahallesi, Selin İş Merkezi, Turan Güneş Bulvarı No:22, Çankaya, Ankara, Türkiye",
    streetAddress: "Yıldızevler Mahallesi, Selin İş Merkezi, Turan Güneş Bulvarı No:22",
    locality: "Çankaya",
    region: "Ankara",
    country: "TR",
  },
  whatsapp: {
    displayNumber: "+90 536 564 28 90",
    /** International format, no "+", no spaces — required by the wa.me URL scheme. */
    internationalNumber: "905365642890",
  },
  social: {
    instagram: "https://www.instagram.com/saraykuyumcuankara/",
    facebook: "https://www.facebook.com/saraykuyumculukmucevheratbu",
    yandexMaps: "https://yandex.com.tr/maps/org/saray_gold_diamond/1003973356/",
  },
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
