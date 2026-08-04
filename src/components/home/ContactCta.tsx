import type { Locale, Dictionary } from "@/lib/i18n";
import { business } from "@/content/data/business";
import { Section } from "@/components/ui/Section";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

type ContactCtaProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function ContactCta({ locale, dictionary }: ContactCtaProps) {
  return (
    <Section id="contact" tone="charcoal" aria-labelledby="contact-heading">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
        <h2 id="contact-heading" className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
          {dictionary.contactCta.title}
        </h2>
        <p className="text-base leading-relaxed text-warm-white-soft sm:text-lg">
          {dictionary.contactCta.subtitle}
        </p>
        <WhatsAppButton
          locale={locale}
          label={dictionary.contactCta.ctaWhatsapp}
          newTabNote={dictionary.whatsapp.newTabNote}
          size="lg"
        />

        <div className="mt-4 flex flex-col items-center gap-3">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-soft">
            {dictionary.contactCta.socialLabel}
          </span>
          <div className="flex items-center gap-6 text-sm">
            <a
              href={business.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-warm-white-soft underline decoration-gold-soft/50 underline-offset-4 transition-colors duration-200 hover:text-gold-soft"
            >
              Instagram
            </a>
            <a
              href={business.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-warm-white-soft underline decoration-gold-soft/50 underline-offset-4 transition-colors duration-200 hover:text-gold-soft"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
