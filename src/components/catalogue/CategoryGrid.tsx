import type { Category } from "@/types/catalogue";
import type { Locale, Dictionary } from "@/lib/i18n";
import { CategoryCard } from "@/components/catalogue/CategoryCard";

type CategoryGridProps = {
  categories: Category[];
  locale: Locale;
  dictionary: Dictionary;
};

export function CategoryGrid({ categories, locale, dictionary }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category) => (
        <CategoryCard
          key={category.slug}
          category={category}
          locale={locale}
          dictionary={dictionary}
        />
      ))}
    </div>
  );
}
