import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Geist, Great_Vibes } from "next/font/google";
import "@/app/globals.css";
import { getDictionary, locales, resolveLocaleSafe } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { business } from "@/content/data/business";
import { navItems } from "@/content/data/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { IntroOverlay } from "@/components/motion/IntroOverlay";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

// latin-ext is required for Turkish (ğ ş ı İ); without it those letters fall back to another font.
const geist = Geist({ variable: "--font-geist", subsets: ["latin", "latin-ext"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
});
// Only used by the name necklace preview far below the fold: not preloaded.
const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  preload: false,
});

/**
 * Runs before first paint: marks JS as available (reveal styles) and decides
 * whether the sign-lighting intro plays (first visit per session, motion allowed).
 * "done" is set only after every hero animation has finished (~4.2s), because
 * it removes the intro delay — changing it earlier would make running
 * animations jump. Pages opened later then animate without the delay.
 */
const HEAD_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('saray-intro')){d.setAttribute('data-intro','play');sessionStorage.setItem('saray-intro','1');setTimeout(function(){d.setAttribute('data-intro','done')},4500);}}catch(e){}})();`;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0e0d0b",
  colorScheme: "dark",
};

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocaleSafe(params);
  const { meta } = getDictionary(locale);
  return {
    ...pageMetadata({ locale, path: "", title: meta.defaultTitle, description: meta.defaultDescription, absoluteTitle: true }),
    title: { default: meta.defaultTitle, template: `%s | ${meta.siteName}` },
    applicationName: meta.siteName,
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const locale = await resolveLocaleSafe(params);
  const dictionary = getDictionary(locale);
  const { nav, common, intro, hours } = dictionary;
  const whatsappUrl = getWhatsAppUrl(locale);
  const weekday = business.hours.find((entry) => entry.day === "monday");

  const links = navItems.map((item) => ({ key: item.key, href: item.href(locale), label: nav[item.key] }));

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${cormorant.variable} ${greatVibes.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body className="min-h-dvh bg-night text-ivory">
        <div id="top-sentinel" aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-night"
        >
          {common.skipToContent}
        </a>
        <IntroOverlay skipLabel={intro.skip} />
        <SiteHeader
          locale={locale}
          homeHref={routes.home(locale)}
          homeLabel={`${business.name} — ${nav.home}`}
          navLabel={nav.mainNav}
          links={links}
          whatsappUrl={whatsappUrl}
          whatsappLabel={common.whatsapp}
          newTabHint={common.newTab}
          languageLabels={{
            language: nav.language,
            switchToTurkish: nav.switchToTurkish,
            switchToEnglish: nav.switchToEnglish,
          }}
          menu={{
            menuLabel: nav.menu,
            openLabel: nav.openMenu,
            closeLabel: nav.closeMenu,
            whatsappUrl,
            whatsappLabel: common.askOnWhatsApp,
            callHref: `tel:${business.phone.landline.tel}`,
            callLabel: common.callStore,
            newTabHint: common.newTab,
            address: business.address.full,
            hoursLine: `${hours.weekdays} ${weekday?.open}–${weekday?.close}`,
          }}
        />
        <main id="main-content">{children}</main>
        <SiteFooter locale={locale} dictionary={dictionary} />
        <FloatingContact
          locale={locale}
          whatsappLabel={common.whatsapp}
          callLabel={common.call}
          newTabHint={common.newTab}
        />
        <RevealObserver />
        <SmoothScroll />
      </body>
    </html>
  );
}
