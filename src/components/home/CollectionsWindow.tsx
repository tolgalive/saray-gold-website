"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react";
import { Logo } from "@/components/brand/Logo";
import { RevealHeading } from "@/components/motion/RevealHeading";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { SiteImage } from "@/lib/images";

export type WindowCase = {
  slug: string;
  name: string;
  href: string;
  countLabel?: string;
  image?: SiteImage;
  imageAlt?: string;
  whatsappUrl?: string;
};

type CollectionsWindowProps = {
  title: string;
  lead: string;
  cases: WindowCase[];
  labels: { open: string; comingSoon: string; comingSoonBody: string; askOnWhatsApp: string; newTab: string };
};

/**
 * "Walking along the window": on desktop the section pins and the cases slide
 * past horizontally; each case lights up as it reaches the centre. On touch
 * devices (and with reduced motion) it is a native swipe carousel.
 */
export function CollectionsWindow({ title, lead, cases, labels }: CollectionsWindowProps) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const sectionEl = section.current;
        const trackEl = track.current;
        if (!sectionEl || !trackEl) return;
        sectionEl.dataset.pinned = "true";

        // The track starts right of the heading (offsetLeft); stop when the last case is 80px from the edge.
        // The track sits in a clipped viewport right of the heading; slide until its end is visible.
        const viewportEl = trackEl.parentElement as HTMLElement;
        const distance = () => Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);
        const slide = gsap.to(trackEl, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        trackEl.querySelectorAll<HTMLElement>(".window-case").forEach((item) => {
          ScrollTrigger.create({
            trigger: item,
            containerAnimation: slide,
            start: "left 70%",
            end: "right 30%",
            toggleClass: "is-lit",
          });
        });

        ScrollTrigger.refresh();
        return () => {
          delete sectionEl.dataset.pinned;
        };
      });
      return () => mm.revert();
    },
    { scope: section }
  );

  return (
    <section ref={section} aria-labelledby="collections-window-title" className="relative overflow-hidden bg-night py-24 lg:flex lg:h-[100dvh] lg:items-center lg:py-0">
      <div className="lg:flex lg:w-full lg:items-center">
        <div className="px-5 sm:px-10 lg:w-[30rem] lg:shrink-0 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-10">
          <RevealHeading id="collections-window-title" className="text-display-l text-ivory">
            {title}
          </RevealHeading>
          <p data-reveal="fade" className="mt-5 max-w-[30ch] text-stone">
            {lead}
          </p>
        </div>

        <div className="relative lg:min-w-0 lg:flex-1 lg:overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-night to-transparent lg:block"
          />
        <ul
          ref={track}
          className="window-track mt-12 flex gap-4 overflow-x-auto px-5 pb-4 sm:px-10 lg:mt-0 lg:gap-6 lg:pl-10 lg:pr-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
        >
          {cases.map((item) => (
            <li key={item.slug} className="window-case w-[78vw] max-w-[22rem] shrink-0 sm:w-[20rem] lg:w-[22vw] lg:max-w-[24rem]">
              {item.image ? (
                <Link
                  href={item.href}
                  className="case-frame group relative block aspect-[3/4] overflow-hidden rounded-[2px] border border-gold/25 bg-ink"
                >
                  <span className="sheen sheen-soft absolute inset-0 block">
                    <Image
                      src={item.image.src}
                      alt={item.imageAlt ?? ""}
                      fill
                      sizes="(min-width: 1024px) 24rem, 78vw"
                      placeholder="blur"
                      blurDataURL={item.image.blurDataURL}
                      className="object-cover transition-transform duration-700 ease-glide group-hover:scale-[1.03]"
                    />
                  </span>
                  <span aria-hidden="true" className="case-dim absolute inset-0 bg-night opacity-0" />
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-night via-night/60 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <span>
                      <span className="block text-title text-ivory">{item.name}</span>
                      {item.countLabel ? <span className="mt-1 block text-sm text-stone">{item.countLabel}</span> : null}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-night"
                    >
                      <ArrowUpRight size={16} weight="light" />
                    </span>
                  </span>
                </Link>
              ) : (
                <div className="case-frame relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[2px] border border-smoke bg-ink p-5">
                  <span aria-hidden="true" className="case-dim absolute inset-0 bg-night opacity-0" />
                  <Logo variant="mark" title="" className="relative mx-auto mt-10 w-24 text-gold/40" />
                  <div className="relative">
                    <Link href={item.href} className="block text-title text-ivory hover:text-gold">
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm text-stone">{labels.comingSoon}</p>
                    {item.whatsappUrl ? (
                      <a
                        href={item.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-gold hover:text-gold-light"
                      >
                        <WhatsappLogo aria-hidden="true" size={18} weight="light" />
                        {labels.askOnWhatsApp}
                        <span className="sr-only">{labels.newTab}</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
