import type { Category } from "@/types/catalogue";
import type { Locale, Dictionary } from "@/lib/i18n";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CategoryGrid } from "@/components/catalogue/CategoryGrid";

type CategoryOverviewProps = {
  categories: Category[];
  locale: Locale;
  dictionary: Dictionary;
};

export function CategoryOverview({ categories, locale, dictionary }: CategoryOverviewProps) {
  return (
    <Section id="collections" tone="soft" aria-labelledby="collections-heading">
      <SectionHeading
        id="collections-heading"
        eyebrow={dictionary.categoryOverview.eyebrow}
        title={dictionary.categoryOverview.title}
        subtitle={dictionary.categoryOverview.subtitle}
      />
      <CategoryGrid categories={categories} locale={locale} dictionary={dictionary} />
    </Section>
  );
}
