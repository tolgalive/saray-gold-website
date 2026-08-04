import "server-only";
import { notFound } from "next/navigation";
import enDictionary from "@/content/dictionaries/en.json";
import trDictionary from "@/content/dictionaries/tr.json";

export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** English dictionary is the structural source of truth; tr.json must satisfy the same shape. */
export type Dictionary = typeof enDictionary;

const dictionaries: Record<Locale, Dictionary> = {
  en: enDictionary,
  tr: trDictionary satisfies Dictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/**
 * Resolves and validates the `[locale]` route param.
 * Calls `notFound()` (404) for any value outside `locales`, e.g. `/fr`.
 *
 * Only use this in `page.tsx` (and other leaf route segments) — never in
 * `layout.tsx`. Throwing `notFound()` from the layout itself would break the
 * not-found boundary (there is no layout above it to render the fallback
 * inside), so a bad locale would fall back to Next's generic 404 instead of
 * our bilingual one. Use `resolveLocaleSafe` in layouts instead.
 */
export async function resolveLocale(
  paramsPromise: Promise<{ locale: string }>
): Promise<Locale> {
  const { locale } = await paramsPromise;
  if (!isValidLocale(locale)) {
    notFound();
  }
  return locale;
}

/**
 * Non-throwing variant for shared layout chrome (Header/Footer/html lang):
 * falls back to `defaultLocale` instead of calling `notFound()`, so the
 * layout always renders and `page.tsx`'s `notFound()` can surface our
 * bilingual `not-found.tsx` inside it.
 */
export async function resolveLocaleSafe(
  paramsPromise: Promise<{ locale: string }>
): Promise<Locale> {
  const { locale } = await paramsPromise;
  return isValidLocale(locale) ? locale : defaultLocale;
}
