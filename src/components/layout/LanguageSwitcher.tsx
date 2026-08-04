"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  switchToLabel: string;
  className?: string;
};

/**
 * Toggles between /tr and /en, preserving the rest of the path so the
 * switch stays on the equivalent page once sub-pages exist beyond the
 * Phase 2 homepage.
 */
export function LanguageSwitcher({
  locale,
  label,
  switchToLabel,
  className = "",
}: LanguageSwitcherProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const otherLocale: Locale = locale === "tr" ? "en" : "tr";
  const segments = pathname.split("/");
  segments[1] = otherLocale;
  const targetHref = segments.join("/") || `/${otherLocale}`;

  return (
    <Link
      href={targetHref}
      lang={otherLocale}
      hrefLang={otherLocale}
      aria-label={label}
      className={`inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium text-charcoal transition-colors duration-200 hover:border-gold hover:text-gold-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-text ${className}`}
    >
      {switchToLabel}
    </Link>
  );
}
