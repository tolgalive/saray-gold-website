"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  switchToLabel: string;
  className?: string;
};

/**
 * Toggles between /tr and /en, preserving the rest of the path.
 *
 * Deliberately a plain <a>, not next/link: [locale] holds the root layout,
 * and Next.js cannot soft-navigate between root layouts. A <Link> first made
 * a wasted RSC request and only then fell back to a full page load, so the
 * click looked dead for seconds (worst on a cold dev server). A plain anchor
 * starts the full navigation immediately.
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
    <a
      href={targetHref}
      lang={otherLocale}
      hrefLang={otherLocale}
      title={label}
      className={`inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium text-charcoal transition-colors duration-200 hover:border-gold hover:text-gold-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-text ${className}`}
    >
      {switchToLabel}
    </a>
  );
}
