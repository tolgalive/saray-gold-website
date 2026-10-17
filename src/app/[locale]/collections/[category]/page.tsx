import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/catalogue/ComingSoon";
import { PieceCard } from "@/components/catalogue/PieceCard";
import { PriceNotice } from "@/components/catalogue/PriceNotice";
import { WhatsAppButton } from "@/components/contact/ContactActions";
import { PageHeader } from "@/components/ui/PageHeader";
import { categories, getCategory } from "@/content/data/categories";
import { getPiecesInCategory, primaryCategory } from "@/content/data/pieces";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { pieceCount } from "@/lib/format";
import { getImage } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { buildBreadcrumbJsonLd, jsonLdScript } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: string; category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  const { meta } = getDictionary(locale);
  const cover = category.coverId ? getImage(category.coverId) : undefined;
  return pageMetadata({
    locale,
    path: `/collections/${category.slug}`,
    title: category.name[locale],
    description: `${category.description[locale]} ${meta.collections.description}`,
    image: cover ? { src: cover.src, width: cover.width, height: cover.height, alt: category.name[locale] } : undefined,
  });
}

export default async function CategoryPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const dictionary = getDictionary(locale);
  const { common, nav, collectionsPage, categoryPage } = dictionary;
  const name = category.name[locale];
  const pieces = getPiecesInCategory(category.slug);
  const others = categories.filter((item) => item.slug !== category.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            buildBreadcrumbJsonLd([
              { name: nav.home, path: routes.home(locale) },
              { name: collectionsPage.title, path: routes.collections(locale) },
              { name, path: routes.category(locale, category.slug) },
            ])
          ),
        }}
      />
      <PageHeader
        title={name}
        lead={category.description[locale]}
        breadcrumbs={{
          label: categoryPage.breadcrumb,
          items: [
            { label: nav.home, href: routes.home(locale) },
            { label: collectionsPage.title, href: routes.collections(locale) },
            { label: name },
          ],
        }}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <WhatsAppButton
            locale={locale}
            label={categoryPage.askCategory}
            newTabHint={common.newTab}
            topic={{ kind: "category", category: name }}
          />
          <div className="space-y-1">
            {pieces.length ? (
              <p className="text-sm tabular-nums text-gold">
                {pieceCount(pieces.length, common.pieceCountOne, common.pieceCountOther)}
              </p>
            ) : null}
            <PriceNotice message={common.priceNotice} />
          </div>
        </div>
      </PageHeader>

      <section className="bg-night pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          {pieces.length ? (
            <div className="columns-2 gap-4 sm:gap-6 lg:columns-3">
              {pieces.map((piece, index) => (
                <PieceCard
                  key={piece.id}
                  href={routes.piece(locale, primaryCategory(piece), piece.id)}
                  image={getImage(piece.id)}
                  name={piece.name[locale]}
                  code={piece.id}
                  codeLabel={common.code}
                  revealDelay={(index % 3) * 0.08}
                />
              ))}
            </div>
          ) : (
            <ComingSoon locale={locale} dictionary={dictionary} categoryName={name} />
          )}
        </div>
      </section>

      <nav aria-label={collectionsPage.title} className="border-t border-smoke bg-ink py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <h2 className="text-title text-ivory">{common.allCollections}</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={routes.category(locale, item.slug)}
                  className="inline-flex min-h-11 items-center rounded-full border border-smoke px-5 text-sm text-ivory/85 transition-colors duration-300 hover:border-gold hover:text-ivory"
                >
                  {item.name[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
