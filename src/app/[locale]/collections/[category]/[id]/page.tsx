import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowsClockwise, CreditCard, Receipt, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { PieceCard } from "@/components/catalogue/PieceCard";
import { PriceNotice } from "@/components/catalogue/PriceNotice";
import { CallButton, DirectionsButton, WhatsAppButton } from "@/components/contact/ContactActions";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Magnetic } from "@/components/motion/Magnetic";
import { RevealHeading } from "@/components/motion/RevealHeading";
import { getCategory } from "@/content/data/categories";
import { getPiece, getPiecesInCategory, pieces, primaryCategory } from "@/content/data/pieces";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { format } from "@/lib/format";
import { getImage } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { buildBreadcrumbJsonLd, jsonLdScript } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: string; category: string; id: string }> };

export const dynamicParams = false;

/**
 * Only the canonical URL (primary category) is generated for each piece.
 * Returns both segments: the parent [category] page's generateStaticParams is
 * not passed down here (only layouts are) — the build received just { locale }.
 */
export function generateStaticParams() {
  return pieces.map((piece) => ({ category: primaryCategory(piece), id: piece.id }));
}

async function load(params: Props["params"]) {
  const locale = await resolveLocale(params);
  const { category: slug, id } = await params;
  const piece = getPiece(id);
  const category = getCategory(slug);
  if (!piece || !category || primaryCategory(piece) !== category.slug) notFound();
  return { locale, piece, category };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, piece, category } = await load(params);
  const { common } = getDictionary(locale);
  const image = getImage(piece.id);
  const name = piece.name?.[locale];
  const categoryName = category.name[locale];
  // Without a piece name: "Kolyeler K-03".
  const title = name ? `${name} (${piece.id})` : `${categoryName} ${piece.id}`;
  return pageMetadata({
    locale,
    path: `/collections/${category.slug}/${piece.id}`,
    title,
    description: `${name ? `${name} — ` : ""}${categoryName}, Saray Gold & Diamond. ${common.code}: ${piece.id}. ${common.priceNotice}`,
    image: { src: image.src, width: image.width, height: image.height, alt: title },
  });
}

export default async function PiecePage({ params }: Props) {
  const { locale, piece, category } = await load(params);
  const dictionary = getDictionary(locale);
  const { common, nav, collectionsPage, categoryPage, piecePage, trust } = dictionary;

  const image = getImage(piece.id);
  const name = piece.name?.[locale];
  const categoryName = category.name[locale];
  const otherCategories = piece.categories.slice(1).map((slug) => getCategory(slug)).filter(Boolean);
  const related = getPiecesInCategory(category.slug).filter((item) => item.id !== piece.id).slice(0, 4);

  const trustItems = [
    { key: "invoice", label: trust.invoice, Icon: Receipt },
    { key: "guarantee", label: trust.guarantee, Icon: ShieldCheck },
    { key: "exchange", label: trust.exchange, Icon: ArrowsClockwise },
    { key: "payment", label: trust.payment, Icon: CreditCard },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            buildBreadcrumbJsonLd([
              { name: nav.home, path: routes.home(locale) },
              { name: collectionsPage.title, path: routes.collections(locale) },
              { name: categoryName, path: routes.category(locale, category.slug) },
              { name: name ?? piece.id, path: routes.piece(locale, category.slug, piece.id) },
            ])
          ),
        }}
      />

      <article className="bg-night pb-24 pt-32 sm:pt-36 lg:pb-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <Breadcrumbs
            label={categoryPage.breadcrumb}
            items={[
              { label: collectionsPage.title, href: routes.collections(locale) },
              { label: categoryName, href: routes.category(locale, category.slug) },
              { label: piece.id },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="curtain-in sheen sheen-on-view relative flex items-center justify-center overflow-hidden rounded-[2px] border border-smoke bg-ink">
                <div aria-hidden="true" className="nameplate-glow absolute inset-0" />
                <Image
                  src={image.src}
                  alt={format(piecePage.imageAlt, { name: name ?? categoryName, id: piece.id })}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  placeholder="blur"
                  blurDataURL={image.blurDataURL}
                  loading="eager"
                  fetchPriority="high"
                  className="relative h-auto max-h-[78vh] w-auto max-w-full"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                {/* Named piece: "Kod K-03" above the name. Unnamed: "Kod" above a large "K-03". */}
                <p className="hero-fade text-sm tabular-nums text-gold">
                  {name ? `${common.code} ${piece.id}` : common.code}
                </p>
                <h1 className="mt-4 text-display-l tabular-nums text-ivory">
                  <span className="hero-line">
                    <span>{name ?? piece.id}</span>
                  </span>
                </h1>

                <div className="hero-fade">
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {[category, ...otherCategories].map((item) =>
                      item ? (
                        <li key={item.slug}>
                          <Link
                            href={routes.category(locale, item.slug)}
                            className="inline-flex min-h-11 items-center rounded-full border border-smoke px-4 text-sm text-ivory/85 transition-colors duration-300 hover:border-gold hover:text-ivory"
                          >
                            {item.name[locale]}
                          </Link>
                        </li>
                      ) : null
                    )}
                  </ul>

                  <PriceNotice message={common.priceNotice} className="mt-8" />

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Magnetic>
                      <WhatsAppButton
                        locale={locale}
                        label={common.askOnWhatsApp}
                        newTabHint={common.newTab}
                        topic={{ kind: "piece", category: categoryName, id: piece.id }}
                        trailingArrow
                        className="w-full sm:w-auto"
                      />
                    </Magnetic>
                    <DirectionsButton label={common.visitStore} newTabHint={common.newTab} />
                    <CallButton label={common.call} />
                  </div>

                  <ul className="mt-12 space-y-4 border-t border-smoke pt-8">
                    {trustItems.map(({ key, label, Icon }) => (
                      <li key={key} className="flex items-center gap-4 text-sm text-stone">
                        <Icon aria-hidden="true" size={22} weight="light" className="shrink-0 text-gold" />
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length ? (
        <section aria-labelledby="related-title" className="border-t border-smoke bg-ink py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <RevealHeading id="related-title" className="text-display-m text-ivory">
                {format(piecePage.related, { category: categoryName })}
              </RevealHeading>
              <Link href={routes.category(locale, category.slug)} className="inline-flex min-h-11 items-center text-gold hover:text-gold-light">
                {categoryName}
              </Link>
            </div>
            <div className="mt-10 columns-2 gap-4 sm:gap-6 lg:columns-4">
              {related.map((item, index) => (
                <PieceCard
                  key={item.id}
                  href={routes.piece(locale, primaryCategory(item), item.id)}
                  image={getImage(item.id)}
                  name={item.name?.[locale]}
                  categoryName={categoryName}
                  code={item.id}
                  codeLabel={common.code}
                  sizes="(min-width: 1024px) 22vw, 50vw"
                  revealDelay={index * 0.08}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
