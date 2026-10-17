import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/brand/Logo";
import { PriceNotice } from "@/components/catalogue/PriceNotice";
import { RevealHeading } from "@/components/motion/RevealHeading";
import { PageHeader } from "@/components/ui/PageHeader";
import { categories } from "@/content/data/categories";
import { getPiecesInCategory } from "@/content/data/pieces";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { pieceCount } from "@/lib/format";
import { getImage } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { buildBreadcrumbJsonLd, jsonLdScript } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { meta } = getDictionary(locale);
  return pageMetadata({ locale, path: "/collections", title: meta.collections.title, description: meta.collections.description });
}

export default async function CollectionsPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dictionary = getDictionary(locale);
  const { collectionsPage, common, nav, categoryPage } = dictionary;

  const withPhotos = categories.filter((category) => category.coverId);
  const comingSoon = categories.filter((category) => !category.coverId);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            buildBreadcrumbJsonLd([
              { name: nav.home, path: routes.home(locale) },
              { name: collectionsPage.title, path: routes.collections(locale) },
            ])
          ),
        }}
      />
      <PageHeader
        title={collectionsPage.title}
        lead={collectionsPage.lead}
        breadcrumbs={{
          label: categoryPage.breadcrumb,
          items: [{ label: nav.home, href: routes.home(locale) }, { label: collectionsPage.title }],
        }}
      >
        <PriceNotice message={common.priceNotice} />
      </PageHeader>

      {/* Collections with photos: alternating editorial rows */}
      <section className="bg-night pb-24">
        <ul className="mx-auto max-w-7xl space-y-20 px-5 sm:px-10 lg:space-y-32">
          {withPhotos.map((category, index) => {
            const image = getImage(category.coverId as string);
            const count = getPiecesInCategory(category.slug).length;
            const name = category.name[locale];
            const reversed = index % 2 === 1;
            return (
              <li key={category.slug}>
                <Link
                  href={routes.category(locale, category.slug)}
                  className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <span
                    data-reveal="curtain"
                    className={`sheen relative block aspect-[4/5] overflow-hidden rounded-[2px] bg-ink sm:aspect-[5/4] lg:col-span-7 lg:aspect-[4/3] ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={name}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      placeholder="blur"
                      blurDataURL={image.blurDataURL}
                      className="object-cover transition-transform duration-1000 ease-glide group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className={`block lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
                    <span className="block text-sm tabular-nums text-gold">
                      {pieceCount(count, common.pieceCountOne, common.pieceCountOther)}
                    </span>
                    <RevealHeading as="h2" className="mt-3 text-display-l text-ivory">
                      {name}
                    </RevealHeading>
                    <span className="mt-4 block max-w-[36ch] text-lg text-stone">{category.description[locale]}</span>
                    <span className="mt-8 inline-flex min-h-11 items-center gap-3 text-gold">
                      <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 after:ease-glide group-hover:after:scale-x-100">
                        {collectionsPage.open}
                      </span>
                      <span className="flex size-10 items-center justify-center rounded-full border border-gold/50 transition-colors duration-500 group-hover:bg-gold group-hover:text-night">
                        <ArrowUpRight aria-hidden="true" size={16} weight="light" />
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Collections without photos yet */}
      <section aria-labelledby="coming-soon-title" className="border-t border-smoke bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <h2 id="coming-soon-title" className="text-title text-ivory">
            {common.comingSoon}
          </h2>
          <p className="mt-3 max-w-[50ch] text-stone">{common.comingSoonBody}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {comingSoon.map((category) => (
              <li key={category.slug}>
                <Link
                  href={routes.category(locale, category.slug)}
                  className="group flex h-full min-h-44 flex-col justify-between rounded-[2px] border border-smoke bg-night p-6 transition-colors duration-500 hover:border-gold/50"
                >
                  <Logo variant="mark" title="" className="w-10 text-gold/50 transition-colors duration-500 group-hover:text-gold" />
                  <span className="mt-8 block text-title text-ivory">{category.name[locale]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
