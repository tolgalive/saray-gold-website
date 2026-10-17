import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/contact/ContactActions";
import { OpenStatus } from "@/components/contact/OpenStatus";
import { FacadeBars } from "@/components/motion/FacadeBars";
import { Magnetic } from "@/components/motion/Magnetic";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { business } from "@/content/data/business";
import { getImage } from "@/lib/images";
import { routes } from "@/lib/routes";
import type { Dictionary, Locale } from "@/lib/i18n";

/**
 * The window "turns on": the photo opens from dark to lit, a light sheen
 * crosses it, and the headline rises line by line. All CSS (globals.css),
 * delayed by the intro when it plays.
 */
export function Hero({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { hero } = dictionary.home;
  const { common, days } = dictionary;
  const image = getImage("V-05");

  return (
    <section className="relative isolate overflow-hidden bg-night lg:min-h-[100dvh]">
      <div className="lg:grid lg:min-h-[100dvh] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        {/* Photo: top on phones, right half on desktop */}
        <div className="relative h-[64svh] min-h-[26rem] lg:order-2 lg:h-auto">
          <ParallaxImage className="absolute inset-0">
            <Image
              src={image.src}
              alt={hero.imageAlt}
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              loading="eager"
              fetchPriority="high"
              className="object-cover object-[50%_35%]"
            />
          </ParallaxImage>
          <div aria-hidden="true" className="hero-dim absolute inset-0 bg-night" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="hero-sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-gold-light/25 to-transparent" />
          </div>
          {/* Keeps the transparent header readable over the bright window */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/80 to-transparent" />
          {/* Fade into the page: bottom on phones, left edge on desktop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-night/40 lg:bg-gradient-to-r lg:from-night lg:via-night/10 lg:to-transparent"
          />
        </div>

        {/* Text */}
        <div className="relative -mt-40 px-5 pb-20 sm:px-10 lg:order-1 lg:mt-0 lg:flex lg:flex-col lg:justify-center lg:py-32 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-12">
          {/* The facade strips hang above the headline, like above the real sign. */}
          <FacadeBars trigger="load" count={6} className="mb-10 hidden h-24 w-36 lg:flex" />
          <h1 className="text-display-xl text-ivory">
            {hero.headline.map((line, index) => (
              <span key={index} className="hero-line" style={{ ["--line-index" as string]: index }}>
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-7 max-w-[34rem] text-lg leading-relaxed text-stone">{hero.lead}</p>
          <div className="hero-fade mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <ButtonLink href={routes.collections(locale)} trailingArrow>
                {common.seeCollections}
              </ButtonLink>
            </Magnetic>
            <WhatsAppButton
              locale={locale}
              label={common.askOnWhatsApp}
              newTabHint={common.newTab}
              variant="secondary"
            />
          </div>
          <div className="hero-fade mt-12 space-y-1 border-l border-gold/40 pl-4 text-sm text-stone">
            <OpenStatus
              labels={{
                openNow: common.openNow,
                closedNow: common.closedNow,
                today: common.today,
                tomorrow: common.tomorrow,
                days,
              }}
              className="text-ivory/90"
            />
            <p>{business.address.streetAddress}, Çankaya</p>
          </div>
        </div>
      </div>
    </section>
  );
}
