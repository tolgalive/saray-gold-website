import { business } from "@/content/data/business";
import type { Locale } from "@/lib/i18n";

const GENERAL_MESSAGE: Record<Locale, string> = {
  tr: "Merhaba, Saray Gold & Diamond ürünleri hakkında bilgi almak istiyorum.",
  en: "Hello, I would like information about Saray Gold & Diamond products.",
};

/**
 * Builds the WhatsApp prefilled message. If `topic` is provided (e.g. a
 * category name), the message asks about that topic specifically; otherwise
 * the general enquiry message is used.
 */
export function getWhatsAppMessage(locale: Locale, topic?: string): string {
  if (!topic) return GENERAL_MESSAGE[locale];
  return locale === "tr"
    ? `Merhaba, ${topic} hakkında bilgi almak istiyorum.`
    : `Hello, I would like information about ${topic}.`;
}

/**
 * Builds a wa.me click-to-chat URL using the confirmed international-format
 * number (no "+", no spaces). No customer data is collected or stored by
 * this site — the entire conversation happens inside WhatsApp.
 */
export function getWhatsAppUrl(locale: Locale, topic?: string): string {
  const message = getWhatsAppMessage(locale, topic);
  return `https://wa.me/${business.whatsapp.internationalNumber}?text=${encodeURIComponent(message)}`;
}
