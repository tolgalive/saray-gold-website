import { business } from "@/content/data/business";
import type { Locale } from "@/lib/i18n";

/**
 * Every prefilled WhatsApp message on the site. No customer data is collected
 * or stored here — the visitor's own WhatsApp app sends the message.
 */
export type WhatsAppTopic =
  | { kind: "general" }
  | { kind: "category"; category: string }
  | { kind: "piece"; category: string; id: string }
  | { kind: "gallery"; id: string }
  | { kind: "name"; name: string }
  | { kind: "services" };

export function getWhatsAppMessage(locale: Locale, topic: WhatsAppTopic = { kind: "general" }): string {
  const tr = locale === "tr";
  switch (topic.kind) {
    case "category":
      return tr
        ? `Merhaba, ${topic.category} koleksiyonunuz hakkında bilgi almak istiyorum.`
        : `Hello, I would like information about your ${topic.category} collection.`;
    case "piece":
      return tr
        ? `Merhaba, sitenizdeki ${topic.category} galerisindeki ${topic.id} numaralı ürün hakkında bilgi almak istiyorum.`
        : `Hello, I would like information about item ${topic.id} in the ${topic.category} gallery on your website.`;
    case "gallery":
      return tr
        ? `Merhaba, sitenizdeki vitrin fotoğraflarından ${topic.id} numaralı karedeki bir parça hakkında bilgi almak istiyorum.`
        : `Hello, I would like information about a piece in photo ${topic.id} from the window gallery on your website.`;
    case "name":
      return tr
        ? `Merhaba, '${topic.name}' yazılı isim kolyesi hakkında bilgi almak istiyorum.`
        : `Hello, I would like information about a name necklace with '${topic.name}'.`;
    case "services":
      return tr
        ? "Merhaba, mağazanızdaki hizmetler hakkında bilgi almak istiyorum."
        : "Hello, I would like information about the services in your store.";
    default:
      return tr
        ? "Merhaba, Saray Gold & Diamond ürünleri hakkında bilgi almak istiyorum."
        : "Hello, I would like information about Saray Gold & Diamond products.";
  }
}

/** wa.me click-to-chat URL with the confirmed number in international format (no "+", no spaces). */
export function getWhatsAppUrl(locale: Locale, topic?: WhatsAppTopic): string {
  const message = getWhatsAppMessage(locale, topic);
  return `https://wa.me/${business.whatsapp.internationalNumber}?text=${encodeURIComponent(message)}`;
}
