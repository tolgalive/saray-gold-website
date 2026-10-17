"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsappLogo } from "@phosphor-icons/react";
import { Logo } from "@/components/brand/Logo";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { MobileMenu, type MobileMenuProps } from "@/components/layout/MobileMenu";
import type { Locale } from "@/lib/i18n";

export type HeaderProps = {
  locale: Locale;
  homeHref: string;
  homeLabel: string;
  navLabel: string;
  links: { key: string; href: string; label: string }[];
  whatsappUrl: string;
  whatsappLabel: string;
  newTabHint: string;
  languageLabels: { language: string; switchToTurkish: string; switchToEnglish: string };
  menu: Omit<MobileMenuProps, "locale" | "links" | "languageLabels" | "homeHref" | "homeLabel">;
};

/**
 * Floating header. Transparent over the hero; once the page scrolls it turns
 * into a solid night "glass" pill with a gold hairline (no blur — see DESIGN_SYSTEM.md).
 */
export function SiteHeader(props: HeaderProps) {
  const { locale, homeHref, homeLabel, navLabel, links, whatsappUrl, whatsappLabel, newTabHint, languageLabels, menu } = props;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("top-sentinel");
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-full border pl-5 pr-2 transition-[background-color,border-color,box-shadow] duration-500 ease-glide sm:pl-7 ${
          scrolled
            ? "border-smoke bg-night/95 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.9)]"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link href={homeHref} className="sheen sheen-soft flex shrink-0 items-center py-2 text-gold">
          <Logo variant="horizontal" title="" className="h-8 w-auto sm:h-9" />
          <span className="sr-only">{homeLabel}</span>
        </Link>

        <nav aria-label={navLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => {
              const active = pathname?.startsWith(link.href);
              return (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex min-h-11 items-center px-4 text-[0.95rem] transition-colors duration-300 ${
                      active ? "text-gold" : "text-ivory/80 hover:text-ivory"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-2 left-1/2 size-1 -translate-x-1/2 rotate-45 bg-gold transition-opacity duration-300 ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageToggle locale={locale} labels={languageLabels} />
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sheen hidden min-h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-medium text-night transition-colors duration-300 hover:bg-gold-light lg:flex"
          >
            <WhatsappLogo aria-hidden="true" size={18} weight="light" />
            {whatsappLabel}
            <span className="sr-only">{newTabHint}</span>
          </a>
          <MobileMenu
            {...menu}
            locale={locale}
            links={links}
            languageLabels={languageLabels}
            homeHref={homeHref}
            homeLabel={homeLabel}
          />
        </div>
      </div>
    </header>
  );
}
