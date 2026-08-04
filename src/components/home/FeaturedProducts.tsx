import type { Product } from "@/types/catalogue";
import type { Locale, Dictionary } from "@/lib/i18n";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { PriceNotice } from "@/components/catalogue/PriceNotice";

type FeaturedProductsProps = {
  products: Product[];
  locale: Locale;
  dictionary: Dictionary;
};

export function FeaturedProducts({ products, locale, dictionary }: FeaturedProductsProps) {
  return (
    <Section tone="soft">
      <SectionHeading
        eyebrow={dictionary.featuredProducts.eyebrow}
        title={dictionary.featuredProducts.title}
        subtitle={dictionary.featuredProducts.subtitle}
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            locale={locale}
            dictionary={dictionary}
          />
        ))}
      </div>
      <div className="mt-8 text-center">
        <PriceNotice message={dictionary.priceNotice.message} />
      </div>
    </Section>
  );
}
