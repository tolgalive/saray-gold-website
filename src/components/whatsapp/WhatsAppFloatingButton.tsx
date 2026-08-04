import { ChatIcon } from "@/components/whatsapp/ChatIcon";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import type { Locale } from "@/lib/i18n";

type WhatsAppFloatingButtonProps = {
  locale: Locale;
  label: string;
  newTabNote: string;
};

/** Persistent, thumb-reachable WhatsApp CTA — always visible, mobile-first. */
export function WhatsAppFloatingButton({
  locale,
  label,
  newTabNote,
}: WhatsAppFloatingButtonProps) {
  const url = getWhatsAppUrl(locale);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} ${newTabNote}`}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-charcoal text-warm-white shadow-lg shadow-charcoal/20 transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-text"
    >
      <ChatIcon className="h-6 w-6" />
    </a>
  );
}
