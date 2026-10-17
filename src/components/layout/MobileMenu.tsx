"use client";

import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { List, Phone, WhatsappLogo, X } from "@phosphor-icons/react";
import { Logo } from "@/components/brand/Logo";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import type { Locale } from "@/lib/i18n";

export type MobileMenuProps = {
  locale: Locale;
  homeHref: string;
  homeLabel: string;
  links: { key: string; href: string; label: string }[];
  languageLabels: { language: string; switchToTurkish: string; switchToEnglish: string };
  menuLabel: string;
  openLabel: string;
  closeLabel: string;
  whatsappUrl: string;
  whatsappLabel: string;
  callHref: string;
  callLabel: string;
  newTabHint: string;
  address: string;
  hoursLine: string;
};

/**
 * Full-screen menu for phones and tablets. Radix Dialog gives focus trap,
 * Escape to close, scroll lock and focus return to the trigger.
 */
export function MobileMenu(props: MobileMenuProps) {
  const {
    locale,
    homeHref,
    homeLabel,
    links,
    languageLabels,
    menuLabel,
    openLabel,
    closeLabel,
    whatsappUrl,
    whatsappLabel,
    callHref,
    callLabel,
    newTabHint,
    address,
    hoursLine,
  } = props;

  return (
    <Dialog.Root>
      <Dialog.Trigger
        className="flex size-11 items-center justify-center rounded-full border border-smoke text-ivory transition-colors duration-300 hover:border-gold hover:text-gold lg:hidden"
        aria-label={openLabel}
      >
        <List size={20} weight="light" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="menu-panel fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-night px-6 pb-10 pt-6 text-ivory"
        >
          <Dialog.Title className="sr-only">{menuLabel}</Dialog.Title>
          <div className="flex items-center justify-between">
            <Dialog.Close asChild>
              <Link href={homeHref} className="py-2 text-gold">
                <Logo variant="horizontal" title="" className="h-8 w-auto" />
                <span className="sr-only">{homeLabel}</span>
              </Link>
            </Dialog.Close>
            <Dialog.Close
              className="flex size-11 items-center justify-center rounded-full border border-smoke transition-colors hover:border-gold hover:text-gold"
              aria-label={closeLabel}
            >
              <X size={20} weight="light" aria-hidden="true" />
            </Dialog.Close>
          </div>

          <nav aria-label={menuLabel} className="mt-14">
            <ul className="space-y-1">
              {links.map((link, index) => (
                <li key={link.key} className="menu-link overflow-hidden" style={{ ["--line-index" as string]: index }}>
                  <span>
                    <Dialog.Close asChild>
                      <Link href={link.href} className="flex min-h-14 items-center text-display-m text-ivory hover:text-gold">
                        {link.label}
                      </Link>
                    </Dialog.Close>
                  </span>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto space-y-6 pt-12">
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 font-medium text-night"
              >
                <WhatsappLogo aria-hidden="true" size={20} weight="light" />
                {whatsappLabel}
                <span className="sr-only">{newTabHint}</span>
              </a>
              <a
                href={callHref}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-gold/60 px-6 text-ivory"
              >
                <Phone aria-hidden="true" size={20} weight="light" />
                {callLabel}
              </a>
            </div>
            <div className="h-px bg-smoke" />
            <div className="flex items-end justify-between gap-6 text-sm text-stone">
              <p>
                {address}
                <br />
                {hoursLine}
              </p>
              <LanguageToggle locale={locale} labels={languageLabels} />
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
