import Link from "next/link";
import { defaultLocale } from "@/lib/i18n";

/**
 * Rendered when the [locale] segment doesn't match a supported locale
 * (e.g. /fr) or when a route below a valid locale doesn't exist.
 * The locale itself may be invalid here, so this stays bilingual and neutral.
 */
export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-5 py-24 text-center">
      <div>
        <p className="font-display text-2xl font-medium text-charcoal">Sayfa bulunamadı</p>
        <p className="mt-2 max-w-sm text-sm text-charcoal-soft">
          Aradığınız sayfa bulunamadı ya da desteklenmeyen bir dil bağlantısı kullandınız.
        </p>
      </div>
      <div className="h-px w-16 bg-border" aria-hidden="true" />
      <div>
        <p className="font-display text-2xl font-medium text-charcoal">Page not found</p>
        <p className="mt-2 max-w-sm text-sm text-charcoal-soft">
          The page you&apos;re looking for doesn&apos;t exist, or you used an unsupported
          language link.
        </p>
      </div>
      <Link
        href={`/${defaultLocale}`}
        className="mt-2 inline-flex items-center rounded-full bg-charcoal px-5 py-2.5 text-sm font-medium text-warm-white transition-colors duration-200 hover:bg-charcoal/90"
      >
        Saray Gold & Diamond
      </Link>
    </div>
  );
}
