import type { Metadata } from "next";
import Image from "next/image";
import { CallButton, DirectionsButton, WhatsAppButton } from "@/components/contact/ContactActions";
import { HoursTable } from "@/components/contact/HoursTable";
import { OpenStatus } from "@/components/contact/OpenStatus";
import { PageHeader } from "@/components/ui/PageHeader";
import { TextLink } from "@/components/ui/Button";
import { business } from "@/content/data/business";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { getImage } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { buildLocalBusinessJsonLd, jsonLdScript } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { meta } = getDictionary(locale);
  return pageMetadata({ locale, path: "/contact", title: meta.contact.title, description: meta.contact.description });
}

export default async function ContactPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dictionary = getDictionary(locale);
  const { contactPage, contactInfo, common, hours, days, nav, categoryPage } = dictionary;
  const image = getImage("V-01");

  const blocks = (
    <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
      <div>
        <dt className="text-sm font-medium text-gold">{contactInfo.address}</dt>
        <dd className="mt-3 max-w-[32ch] text-ivory/90">
          <address className="not-italic">{business.address.full}</address>
          <TextLink href={business.maps.yandex} external srHint={common.newTab} className="mt-2 text-sm text-stone hover:text-ivory">
            {contactInfo.yandex}
          </TextLink>
        </dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-gold">{hours.title}</dt>
        <dd className="mt-3 text-ivory/90">
          <HoursTable labels={{ weekdays: hours.weekdays, sunday: hours.sunday, closed: common.closed }} />
          <OpenStatus
            labels={{ openNow: common.openNow, closedNow: common.closedNow, today: common.today, tomorrow: common.tomorrow, days }}
            className="mt-4 text-ivory"
          />
        </dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-gold">{contactInfo.landline}</dt>
        <dd className="mt-3">
          <a href={`tel:${business.phone.landline.tel}`} className="text-display-m whitespace-nowrap text-ivory hover:text-gold">
            {business.phone.landline.displayNumber}
          </a>
        </dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-gold">{contactInfo.mobile}</dt>
        <dd className="mt-3">
          <a
            href={getWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-display-m whitespace-nowrap text-ivory hover:text-gold"
          >
            {business.phone.mobile.displayNumber}
            <span className="sr-only"> {common.newTab}</span>
          </a>
        </dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-sm font-medium text-gold">{contactInfo.social}</dt>
        <dd className="mt-2 flex flex-wrap gap-x-8">
          <TextLink href={business.social.instagram} external srHint={common.newTab} className="text-ivory/90">
            Instagram {business.social.instagramHandle}
          </TextLink>
          <TextLink href={business.social.facebook} external srHint={common.newTab} className="text-ivory/90">
            Facebook — {business.social.facebookName}
          </TextLink>
        </dd>
      </div>
    </dl>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildLocalBusinessJsonLd(locale)) }} />
      <PageHeader
        title={contactPage.title}
        lead={contactPage.lead}
        breadcrumbs={{
          label: categoryPage.breadcrumb,
          items: [{ label: nav.home, href: routes.home(locale) }, { label: contactPage.title }],
        }}
      >
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton locale={locale} label={common.askOnWhatsApp} newTabHint={common.newTab} trailingArrow />
          <CallButton label={common.callStore} />
          <DirectionsButton label={common.directions} newTabHint={common.newTab} />
        </div>
      </PageHeader>

      <section className="bg-night pb-24 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16">
          <div data-reveal="fade" className="lg:col-span-6">
            {blocks}
          </div>
          <figure data-reveal="curtain" className="sheen sheen-on-view relative aspect-[4/3] overflow-hidden rounded-[2px] bg-ink lg:col-span-6">
            <Image
              src={image.src}
              alt={contactPage.imageAlt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              className="object-cover"
            />
          </figure>
        </div>
      </section>
    </>
  );
}
