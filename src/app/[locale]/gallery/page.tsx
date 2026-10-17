import type { Metadata } from "next";
import { GalleryView, type GalleryEntry } from "@/components/catalogue/GalleryView";
import { PageHeader } from "@/components/ui/PageHeader";
import { galleryItems } from "@/content/data/gallery";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { getImage } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { getWhatsAppUrl } from "@/lib/whatsapp";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { meta } = getDictionary(locale);
  const cover = getImage("V-05");
  return pageMetadata({
    locale,
    path: "/gallery",
    title: meta.gallery.title,
    description: meta.gallery.description,
    image: { src: cover.src, width: cover.width, height: cover.height, alt: meta.gallery.title },
  });
}

export default async function GalleryPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { galleryPage, common, nav, categoryPage } = getDictionary(locale);

  const items: GalleryEntry[] = galleryItems.map((item) => ({
    id: item.id,
    image: getImage(item.id),
    alt: item.alt[locale],
    whatsappUrl: getWhatsAppUrl(locale, { kind: "gallery", id: item.id }),
  }));

  return (
    <>
      <PageHeader
        title={galleryPage.title}
        lead={galleryPage.lead}
        breadcrumbs={{
          label: categoryPage.breadcrumb,
          items: [{ label: nav.home, href: routes.home(locale) }, { label: galleryPage.title }],
        }}
      />
      <section className="bg-night pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <GalleryView
            items={items}
            labels={{
              open: galleryPage.open,
              close: galleryPage.close,
              previous: galleryPage.previous,
              next: galleryPage.next,
              askPhoto: galleryPage.askPhoto,
              position: galleryPage.position,
              newTab: common.newTab,
            }}
          />
        </div>
      </section>
    </>
  );
}
