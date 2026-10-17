import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { FacadeBars } from "@/components/motion/FacadeBars";
import { HoursTable } from "@/components/contact/HoursTable";
import { TextLink } from "@/components/ui/Button";
import { business } from "@/content/data/business";
import { navItems } from "@/content/data/navigation";
import { routes } from "@/lib/routes";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import type { Dictionary, Locale } from "@/lib/i18n";

export function SiteFooter({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { footer, nav, common, contactInfo, hours } = dictionary;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-smoke bg-night pb-28 text-ivory md:pb-0">
      <FacadeBars count={9} className="absolute inset-x-[8%] top-0 h-40 opacity-50" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-16 pt-28 sm:px-10 md:grid-cols-2 xl:grid-cols-[1.1fr_0.8fr_1.2fr_1fr]">
        <div>
          <Link href={routes.home(locale)} className="inline-block text-gold">
            <Logo variant="stacked" title="" className="h-24 w-auto" />
            <span className="sr-only">{nav.home}</span>
          </Link>
          <p className="mt-6 max-w-[28ch] text-stone">{footer.tagline}</p>
        </div>

        <nav aria-label={footer.pages}>
          <h2 className="text-sm font-medium text-gold">{footer.pages}</h2>
          <ul className="mt-4">
            {navItems.map((item) => (
              <li key={item.key}>
                <TextLink href={item.href(locale)} className="text-ivory/85 hover:text-ivory">
                  {nav[item.key]}
                </TextLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-medium text-gold">{footer.contact}</h2>
          <address className="mt-5 space-y-3 not-italic text-ivory/85">
            <p className="max-w-[30ch] text-stone">{business.address.full}</p>
            <p>
              <span className="text-stone">{contactInfo.landline}: </span>
              <a href={`tel:${business.phone.landline.tel}`} className="whitespace-nowrap hover:text-gold">
                {business.phone.landline.displayNumber}
              </a>
            </p>
            <p>
              <span className="text-stone">{contactInfo.mobile}: </span>
              <a href={getWhatsAppUrl(locale)} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap hover:text-gold">
                {business.phone.mobile.displayNumber}
                <span className="sr-only"> {common.newTab}</span>
              </a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="text-sm font-medium text-gold">{hours.title}</h2>
          <HoursTable
            labels={{ weekdays: hours.weekdays, sunday: hours.sunday, closed: common.closed }}
            className="mt-5 text-ivory/85"
          />
          <h2 className="mt-10 text-sm font-medium text-gold">{contactInfo.social}</h2>
          <ul className="mt-2 flex gap-6">
            <li>
              <TextLink href={business.social.instagram} external srHint={common.newTab} className="text-ivory/85">
                Instagram
              </TextLink>
            </li>
            <li>
              <TextLink href={business.social.facebook} external srHint={common.newTab} className="text-ivory/85">
                Facebook
              </TextLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-3 border-t border-smoke px-5 py-8 text-sm text-stone sm:px-10 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {business.name}. {footer.rights}
        </p>
        <p>{common.priceNotice}</p>
        <Link href={routes.privacy(locale)} className="min-h-11 py-3 hover:text-ivory md:py-0">
          {footer.privacy}
        </Link>
      </div>
    </footer>
  );
}
