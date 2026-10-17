import { Phone, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { business } from "@/content/data/business";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import type { Locale } from "@/lib/i18n";

type FloatingContactProps = {
  locale: Locale;
  whatsappLabel: string;
  callLabel: string;
  newTabHint: string;
};

/**
 * Phones: a bottom bar with WhatsApp + Call, always one thumb away.
 * Desktop: a single round WhatsApp button in the corner.
 */
export function FloatingContact({ locale, whatsappLabel, callLabel, newTabHint }: FloatingContactProps) {
  const whatsappUrl = getWhatsAppUrl(locale);

  return (
    <>
      <div className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full border border-smoke bg-night/95 p-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] shadow-[0_-12px_40px_-20px_rgb(0_0_0/0.9)] md:hidden">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sheen flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gold font-medium text-night active:scale-[0.98]"
        >
          <WhatsappLogo aria-hidden="true" size={20} weight="light" />
          {whatsappLabel}
          <span className="sr-only">{newTabHint}</span>
        </a>
        <a
          href={`tel:${business.phone.landline.tel}`}
          className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-gold/50 text-ivory active:scale-[0.98]"
        >
          <Phone aria-hidden="true" size={20} weight="light" />
          {callLabel}
        </a>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${whatsappLabel} ${newTabHint}`}
        className="sheen fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center rounded-full bg-gold text-night shadow-[0_12px_30px_-10px_rgb(201_165_92/0.55)] transition-transform duration-500 ease-glide hover:-translate-y-0.5 md:flex"
      >
        <WhatsappLogo aria-hidden="true" size={26} weight="light" />
      </a>
    </>
  );
}
