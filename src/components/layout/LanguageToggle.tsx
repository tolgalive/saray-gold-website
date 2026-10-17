"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

type LanguageToggleProps = {
  locale: Locale;
  labels: { language: string; switchToTurkish: string; switchToEnglish: string };
  className?: string;
};

/**
 * TR · EN switch that keeps the current page.
 *
 * Plain <a>, never next/link: [locale] holds the root layout and Next.js cannot
 * soft-navigate between root layouts. A <Link> first made a wasted RSC request
 * and only then reloaded, so the click looked dead for seconds (the reported
 * "black screen" bug). A plain anchor starts the full navigation immediately.
 */
export function LanguageToggle({ locale, labels, className = "" }: LanguageToggleProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const hrefFor = (target: Locale) => {
    const segments = pathname.split("/");
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  };

  const options: { code: Locale; short: string; name: string }[] = [
    { code: "tr", short: "TR", name: labels.switchToTurkish },
    { code: "en", short: "EN", name: labels.switchToEnglish },
  ];

  return (
    <div role="group" aria-label={labels.language} className={`flex items-center text-sm ${className}`}>
      {options.map((option, index) => (
        <span key={option.code} className="flex items-center">
          {index > 0 ? <span aria-hidden="true" className="h-3 w-px bg-smoke" /> : null}
          {option.code === locale ? (
            <span aria-current="true" className="flex min-h-11 min-w-11 items-center justify-center font-medium text-gold">
              <span aria-hidden="true">{option.short}</span>
              <span className="sr-only">{option.name}</span>
            </span>
          ) : (
            <a
              href={hrefFor(option.code)}
              lang={option.code}
              hrefLang={option.code}
              className="flex min-h-11 min-w-11 items-center justify-center text-stone transition-colors duration-300 hover:text-ivory"
            >
              <span aria-hidden="true">{option.short}</span>
              <span className="sr-only">{option.name}</span>
            </a>
          )}
        </span>
      ))}
    </div>
  );
}
