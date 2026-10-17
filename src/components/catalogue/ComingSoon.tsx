import { Logo } from "@/components/brand/Logo";
import { DirectionsButton, WhatsAppButton } from "@/components/contact/ContactActions";
import type { Dictionary, Locale } from "@/lib/i18n";

/** Shown for collections that have no approved photos yet — never fake pieces. */
export function ComingSoon({ locale, dictionary, categoryName }: { locale: Locale; dictionary: Dictionary; categoryName: string }) {
  const { common } = dictionary;
  return (
    <div className="relative overflow-hidden rounded-[2px] border border-smoke bg-ink px-6 py-16 text-center sm:px-12 sm:py-24">
      <div aria-hidden="true" className="nameplate-glow absolute inset-0" />
      <Logo variant="mark" title="" className="relative mx-auto w-20 text-gold/60" />
      <h2 className="relative mt-8 text-display-m text-ivory">{common.comingSoon}</h2>
      <p className="relative mx-auto mt-4 max-w-[44ch] text-stone">{common.comingSoonBody}</p>
      <div className="relative mt-10 flex flex-wrap justify-center gap-3">
        <WhatsAppButton
          locale={locale}
          label={common.askOnWhatsApp}
          newTabHint={common.newTab}
          topic={{ kind: "category", category: categoryName }}
        />
        <DirectionsButton label={common.visitStore} newTabHint={common.newTab} />
      </div>
    </div>
  );
}
