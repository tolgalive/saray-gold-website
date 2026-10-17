import { WhatsAppButton } from "@/components/contact/ContactActions";
import { RevealHeading } from "@/components/motion/RevealHeading";
import { business } from "@/content/data/business";
import type { Dictionary, Locale } from "@/lib/i18n";

/** Confirmed services as a slow marquee (pauses on hover, static with reduced motion). */
export function ServicesSection({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { services, common } = dictionary;
  const labels = dictionary.home.services;
  const names = business.services.map((key) => services[key]);

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {names.map((name) => (
        <li key={name} className="flex items-center">
          <span className="px-6 text-display-m text-ivory sm:px-10">{name}</span>
          <span aria-hidden="true" className="size-2 rotate-45 border border-gold/70" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="services-title" className="relative overflow-hidden border-y border-smoke bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <RevealHeading id="services-title" className="text-display-l text-ivory">
          {labels.title}
        </RevealHeading>
      </div>

      <div className="marquee-host mt-14 overflow-hidden py-4">
        <div className="marquee">
          {row(false)}
          {row(true)}
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-6 px-5 sm:px-10 md:flex-row md:items-center md:justify-between">
        <p data-reveal="fade" className="max-w-[46ch] text-lg text-stone">
          {labels.lead}
        </p>
        <WhatsAppButton
          locale={locale}
          label={labels.cta}
          newTabHint={common.newTab}
          topic={{ kind: "services" }}
          variant="secondary"
        />
      </div>
    </section>
  );
}
