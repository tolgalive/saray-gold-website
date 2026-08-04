import type { Category } from "@/types/catalogue";
import type { Locale, Dictionary } from "@/lib/i18n";
import { PlaceholderGraphic } from "@/components/catalogue/PlaceholderGraphic";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

type CategoryCardProps = {
  category: Category;
  locale: Locale;
  dictionary: Dictionary;
};

export function CategoryCard({ category, locale, dictionary }: CategoryCardProps) {
  const name = category.name[locale];
  const ctaLabel =
    locale === "tr"
      ? `${name} ${dictionary.categoryOverview.askAbout}`
      : `${dictionary.categoryOverview.askAbout} ${name}`;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow duration-200 hover:shadow-md hover:shadow-charcoal/5">
      <PlaceholderGraphic label={name} className="aspect-[4/3] w-full rounded-none border-0 border-b border-border" />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-xl font-medium">{name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-charcoal-soft">
          {category.description[locale]}
        </p>
        <WhatsAppButton
          locale={locale}
          label={ctaLabel}
          newTabNote={dictionary.whatsapp.newTabNote}
          topic={name}
          variant="secondary"
          className="mt-2 self-start"
        />
      </div>
    </div>
  );
}
