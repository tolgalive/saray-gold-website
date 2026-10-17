import Image from "next/image";
import { CallButton, DirectionsButton, WhatsAppButton } from "@/components/contact/ContactActions";
import { HoursTable } from "@/components/contact/HoursTable";
import { OpenStatus } from "@/components/contact/OpenStatus";
import { RevealHeading } from "@/components/motion/RevealHeading";
import { TextLink } from "@/components/ui/Button";
import { business } from "@/content/data/business";
import { getImage } from "@/lib/images";
import type { Dictionary, Locale } from "@/lib/i18n";

/** The window at the front, with everything needed to come by. */
export function VisitSection({
  locale,
  dictionary,
  title,
  imageAlt,
}: {
  locale: Locale;
  dictionary: Dictionary;
  title: string;
  imageAlt: string;
}) {
  const { common, contactInfo, hours, days } = dictionary;
  const image = getImage("V-01");

  return (
    <section aria-labelledby="visit-title" className="relative isolate overflow-hidden bg-night">
      <div className="absolute inset-0 -z-10">
        <Image
          src={image.src}
          alt={imageAlt}
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={image.blurDataURL}
          className="object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/80 to-night/30 lg:bg-gradient-to-r lg:from-night lg:via-night/85 lg:to-night/10" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-10 lg:py-40">
        <div className="max-w-xl">
          <RevealHeading id="visit-title" className="text-display-l text-ivory">
            {title}
          </RevealHeading>
          <OpenStatus
            labels={{ openNow: common.openNow, closedNow: common.closedNow, today: common.today, tomorrow: common.tomorrow, days }}
            className="mt-6 text-ivory"
          />

          <div data-reveal="fade" className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-medium text-gold">{contactInfo.address}</h3>
              <address className="mt-3 not-italic text-ivory/85">{business.address.full}</address>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gold">{hours.title}</h3>
              <HoursTable
                labels={{ weekdays: hours.weekdays, sunday: hours.sunday, closed: common.closed }}
                className="mt-3 text-ivory/85"
              />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <DirectionsButton label={common.directions} newTabHint={common.newTab} variant="primary" />
            <CallButton label={common.callStore} />
            <WhatsAppButton locale={locale} label={common.whatsapp} newTabHint={common.newTab} variant="secondary" />
          </div>
          <TextLink href={business.maps.yandex} external srHint={common.newTab} className="mt-4 text-sm text-stone hover:text-ivory">
            {contactInfo.yandex}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
