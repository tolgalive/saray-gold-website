import type { Metadata } from "next";
import { resolveLocale, getDictionary } from "@/lib/i18n";
import { categories, featuredCollectionSlugs } from "@/content/data/categories";
import { featuredProducts } from "@/content/data/featured-products";
import { buildLocalBusinessJsonLd } from "@/lib/structured-data";
import { Hero } from "@/components/home/Hero";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { CraftsmanshipIntro } from "@/components/home/CraftsmanshipIntro";
import { CategoryOverview } from "@/components/home/CategoryOverview";
import { VisitUs } from "@/components/home/VisitUs";
import { ContactCta } from "@/components/home/ContactCta";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dictionary = getDictionary(locale);

  return {
    title: dictionary.meta.homeTitle,
    description: dictionary.meta.homeDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: { tr: "/tr", en: "/en" },
    },
    openGraph: {
      title: dictionary.meta.homeTitle,
      description: dictionary.meta.homeDescription,
    },
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const locale = await resolveLocale(params);
  const dictionary = getDictionary(locale);

  const featuredCollections = featuredCollectionSlugs
    .map((slug) => categories.find((category) => category.slug === slug))
    .filter((category): category is NonNullable<typeof category> => Boolean(category));

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://saraygolddiamond.com";
  const jsonLd = buildLocalBusinessJsonLd(locale, siteUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero locale={locale} dictionary={dictionary} />
      <FeaturedCollections categories={featuredCollections} locale={locale} dictionary={dictionary} />
      <FeaturedProducts products={featuredProducts} locale={locale} dictionary={dictionary} />
      <CraftsmanshipIntro locale={locale} dictionary={dictionary} />
      <CategoryOverview categories={categories} locale={locale} dictionary={dictionary} />
      <VisitUs locale={locale} dictionary={dictionary} />
      <ContactCta locale={locale} dictionary={dictionary} />
    </>
  );
}
