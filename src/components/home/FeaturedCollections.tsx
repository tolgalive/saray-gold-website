import type { Category } from "@/types/catalogue";
import type { Locale, Dictionary } from "@/lib/i18n";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PlaceholderGraphic } from "@/components/catalogue/PlaceholderGraphic";

type FeaturedCollectionsProps = {
  categories: Category[];
  locale: Locale;
  dictionary: Dictionary;
};

export function FeaturedCollections({
  categories,
  locale,
  dictionary,
}: FeaturedCollectionsProps) {
  return (
    <Section tone="default">
      <SectionHeading
        eyebrow={dictionary.featuredCollections.eyebrow}
        title={dictionary.featuredCollections.title}
        subtitle={dictionary.featuredCollections.subtitle}
      />
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {categories.map((category) => {
          const name = category.name[locale];
          return (
            <a
              key={category.slug}
              href="#collections"
              className="group flex flex-col items-center gap-4 rounded-2xl border border-transparent p-3 text-center transition-colors duration-200 hover:border-border"
            >
              <PlaceholderGraphic
                label={name}
                className="aspect-square w-full transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <span className="font-display text-base font-medium text-charcoal">
                {name}
              </span>
            </a>
          );
        })}
      </div>
    </Section>
  );
}
