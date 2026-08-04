import type { Product } from "@/types/catalogue";
import type { Locale, Dictionary } from "@/lib/i18n";
import { PlaceholderGraphic } from "@/components/catalogue/PlaceholderGraphic";
import { PlaceholderBadge } from "@/components/catalogue/PlaceholderBadge";

type ProductCardProps = {
  product: Product;
  locale: Locale;
  dictionary: Dictionary;
};

export function ProductCard({ product, locale, dictionary }: ProductCardProps) {
  const name = product.name[locale];

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      <PlaceholderGraphic
        label={name}
        className="aspect-square w-full rounded-none border-0 border-b border-border"
      />
      <div className="flex flex-1 flex-col gap-2 p-5">
        {product.isPlaceholder ? (
          <PlaceholderBadge label={dictionary.featuredProducts.exampleBadge} />
        ) : null}
        <h3 className="font-display text-lg font-medium">{name}</h3>
        <p className="text-sm text-charcoal-muted">
          {dictionary.featuredProducts.detailsPending}
        </p>
      </div>
    </div>
  );
}
