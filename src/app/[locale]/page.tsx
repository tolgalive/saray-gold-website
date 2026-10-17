import type { Metadata } from "next";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { pieceCount } from "@/lib/format";
import { getImage } from "@/lib/images";
import { routes } from "@/lib/routes";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { buildLocalBusinessJsonLd, jsonLdScript } from "@/lib/structured-data";
import { categories } from "@/content/data/categories";
import { getPiecesInCategory } from "@/content/data/pieces";
import { Hero } from "@/components/home/Hero";
import { CollectionsWindow, type WindowCase } from "@/components/home/CollectionsWindow";
import { StorySection } from "@/components/home/StorySection";
import { NameNecklace } from "@/components/home/NameNecklace";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { VisitSection } from "@/components/home/VisitSection";

type HomePageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { meta } = getDictionary(locale);
  return pageMetadata({ locale, path: "", title: meta.home.title, description: meta.home.description, absoluteTitle: true });
}

export default async function HomePage({ params }: HomePageProps) {
  const locale = await resolveLocale(params);
  const dictionary = getDictionary(locale);
  const { home, common } = dictionary;

  const cases: WindowCase[] = categories.map((category) => {
    const count = getPiecesInCategory(category.slug).length;
    const name = category.name[locale];
    return {
      slug: category.slug,
      name,
      href: routes.category(locale, category.slug),
      countLabel: count ? pieceCount(count, common.pieceCountOne, common.pieceCountOther) : undefined,
      image: category.coverId ? getImage(category.coverId) : undefined,
      imageAlt: name,
      whatsappUrl: category.coverId ? undefined : getWhatsAppUrl(locale, { kind: "category", category: name }),
    };
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildLocalBusinessJsonLd(locale)) }} />
      <Hero locale={locale} dictionary={dictionary} />
      <CollectionsWindow
        title={home.collections.title}
        lead={home.collections.lead}
        cases={cases}
        labels={{
          open: home.collections.open,
          comingSoon: common.comingSoon,
          comingSoonBody: common.comingSoonBody,
          askOnWhatsApp: common.askOnWhatsApp,
          newTab: common.newTab,
        }}
      />
      <StorySection labels={home.story} />
      <NameNecklace locale={locale} labels={{ ...home.name, newTab: common.newTab }} />
      <ServicesSection locale={locale} dictionary={dictionary} />
      <TrustStrip dictionary={dictionary} />
      <VisitSection locale={locale} dictionary={dictionary} title={home.visit.title} imageAlt={home.visit.imageAlt} />
    </>
  );
}
