import type { Locale, Dictionary } from "@/lib/i18n";
import { business } from "@/content/data/business";
import { Section } from "@/components/ui/Section";
import { PlaceholderGraphic } from "@/components/catalogue/PlaceholderGraphic";

type CraftsmanshipIntroProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function CraftsmanshipIntro({ locale, dictionary }: CraftsmanshipIntroProps) {
  return (
    <Section id="about" tone="default" aria-labelledby="about-heading">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <PlaceholderGraphic
          label={business.name}
          className="aspect-[4/3] w-full order-2 lg:order-1"
        />
        <div className="order-1 lg:order-2">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold-text">
            {dictionary.craftsmanship.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="font-display text-3xl font-medium tracking-tight sm:text-4xl"
          >
            {dictionary.craftsmanship.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-charcoal-soft sm:text-lg">
            {dictionary.craftsmanship.body}
          </p>
          {locale === "tr" ? (
            <p className="mt-3 text-sm text-charcoal-muted">{business.localName}</p>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
