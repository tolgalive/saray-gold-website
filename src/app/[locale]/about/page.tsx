import type { Metadata } from "next";
import Image from "next/image";
import { StorySection } from "@/components/home/StorySection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { VisitSection } from "@/components/home/VisitSection";
import { RevealHeading } from "@/components/motion/RevealHeading";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { getImage } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { meta } = getDictionary(locale);
  const image = getImage("V-06");
  return pageMetadata({
    locale,
    path: "/about",
    title: meta.about.title,
    description: meta.about.description,
    image: { src: image.src, width: image.width, height: image.height, alt: meta.about.title },
  });
}

export default async function AboutPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dictionary = getDictionary(locale);
  const { aboutPage, home, nav, categoryPage } = dictionary;
  const heroImage = getImage("V-02");
  const storeImage = getImage("V-04");

  return (
    <>
      <PageHeader
        title={aboutPage.headline}
        lead={aboutPage.lead}
        breadcrumbs={{
          label: categoryPage.breadcrumb,
          items: [{ label: nav.home, href: routes.home(locale) }, { label: aboutPage.title }],
        }}
      />

      {/* The window in daylight, full width */}
      <div className="bg-night px-5 pb-24 sm:px-10 lg:pb-32">
        <ParallaxImage className="relative mx-auto aspect-[4/5] max-w-7xl rounded-[2px] sm:aspect-[16/9]" amount={10}>
          <Image
            src={heroImage.src}
            alt={aboutPage.heroImageAlt}
            fill
            sizes="(min-width: 1280px) 80rem, 100vw"
            placeholder="blur"
            blurDataURL={heroImage.blurDataURL}
            className="object-cover object-[50%_60%]"
          />
        </ParallaxImage>
      </div>

      <StorySection labels={home.story} />

      <section aria-labelledby="store-title" className="bg-night py-24 lg:py-40">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <figure data-reveal="curtain" className="sheen sheen-on-view relative aspect-[3/4] overflow-hidden rounded-[2px] bg-ink lg:col-span-6">
            <Image
              src={storeImage.src}
              alt={aboutPage.storeImageAlt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              placeholder="blur"
              blurDataURL={storeImage.blurDataURL}
              className="object-cover"
            />
          </figure>
          <div className="lg:col-span-5 lg:col-start-8">
            <RevealHeading id="store-title" className="text-display-l text-ivory">
              {aboutPage.storeTitle}
            </RevealHeading>
            <p data-reveal="fade" className="mt-6 max-w-[46ch] text-lg leading-relaxed text-stone">
              {aboutPage.storeBody}
            </p>
          </div>
        </div>
      </section>

      <ServicesSection locale={locale} dictionary={dictionary} />
      <TrustStrip dictionary={dictionary} />
      <VisitSection locale={locale} dictionary={dictionary} title={home.visit.title} imageAlt={home.visit.imageAlt} />
    </>
  );
}
