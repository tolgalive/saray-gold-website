"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

type MobileNavLink = {
  key: string;
  href: string;
  label: string;
};

type MobileMenuProps = {
  locale: Locale;
  links: MobileNavLink[];
  openLabel: string;
  closeLabel: string;
  menuLabel: string;
  languageLabel: string;
  languageSwitchToLabel: string;
  whatsappLabel: string;
  whatsappNewTabNote: string;
};

export function MobileMenu({
  locale,
  links,
  openLabel,
  closeLabel,
  menuLabel,
  languageLabel,
  languageSwitchToLabel,
  whatsappLabel,
  whatsappNewTabNote,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = "mobile-menu-panel";

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-text"
      >
        <span className="sr-only">{open ? closeLabel : openLabel}</span>
        {open ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {open ? (
        <nav
          id={panelId}
          aria-label={menuLabel}
          className="absolute inset-x-0 top-full z-30 border-t border-border bg-warm-white px-5 py-6 shadow-lg shadow-charcoal/5"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-charcoal hover:bg-warm-white-soft"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6">
            <LanguageSwitcher
              locale={locale}
              label={languageLabel}
              switchToLabel={languageSwitchToLabel}
              className="self-start"
            />
            <WhatsAppButton
              locale={locale}
              label={whatsappLabel}
              newTabNote={whatsappNewTabNote}
              className="w-full justify-center"
            />
          </div>
        </nav>
      ) : null}
    </div>
  );
}
