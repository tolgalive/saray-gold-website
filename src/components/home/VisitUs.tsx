import type { Locale, Dictionary } from "@/lib/i18n";
import { business } from "@/content/data/business";
import { Section } from "@/components/ui/Section";

type VisitUsProps = {
  locale: Locale;
  dictionary: Dictionary;
};

const dayOrder = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export function VisitUs({ dictionary }: VisitUsProps) {
  return (
    <Section id="visit" tone="default" aria-labelledby="visit-heading">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold-text">
            {dictionary.visitUs.eyebrow}
          </p>
          <h2 id="visit-heading" className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            {dictionary.visitUs.title}
          </h2>

          <div className="mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal-muted">
              {dictionary.visitUs.addressLabel}
            </h3>
            <address className="mt-2 not-italic text-base leading-relaxed text-charcoal-soft">
              {business.address.full}
            </address>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal-muted">
              {dictionary.visitUs.hoursLabel}
            </h3>
            <dl className="mt-3 flex flex-col gap-1.5">
              {dayOrder.map((day) => {
                const entry = business.hours.find((hours) => hours.day === day);
                return (
                  <div key={day} className="flex max-w-xs items-center justify-between gap-4 text-sm">
                    <dt className="text-charcoal-soft">{dictionary.days[day]}</dt>
                    <dd className="font-medium text-charcoal">
                      {entry && !entry.closed
                        ? `${entry.open}–${entry.close}`
                        : dictionary.visitUs.closed}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>

        <a
          href={business.social.yandexMaps}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-center justify-center gap-5 rounded-2xl border border-border bg-warm-white-soft p-10 text-center transition-colors duration-200 hover:border-gold"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-12 w-12 text-gold"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" strokeLinejoin="round" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
          <span className="font-display text-lg font-medium text-charcoal underline decoration-gold decoration-2 underline-offset-4 group-hover:text-gold-text">
            {dictionary.visitUs.mapLinkLabel}
          </span>
        </a>
      </div>
    </Section>
  );
}
