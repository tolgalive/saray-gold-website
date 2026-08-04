import type { Locale, Dictionary } from "@/lib/i18n";
import { business } from "@/content/data/business";
import { navItems } from "@/content/data/navigation";
import { Container } from "@/components/ui/Container";
import { getWhatsAppUrl } from "@/lib/whatsapp";

type FooterProps = {
  locale: Locale;
  dictionary: Dictionary;
};

const dayOrder = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export function Footer({ locale, dictionary }: FooterProps) {
  const whatsappUrl = getWhatsAppUrl(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-charcoal text-warm-white">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl font-semibold">{business.name}</p>
            <p className="mt-2 text-sm text-warm-white-soft">{dictionary.footer.description}</p>
          </div>

          <nav aria-label={dictionary.footer.navTitle}>
            <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-soft">
              {dictionary.footer.navTitle}
            </h2>
            <ul className="mt-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="text-sm text-warm-white-soft transition-colors duration-200 hover:text-gold-soft"
                  >
                    {dictionary.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-soft">
              {dictionary.footer.contactTitle}
            </h2>
            <address className="mt-4 flex flex-col gap-2 text-sm not-italic text-warm-white-soft">
              <span>{business.address.full}</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-gold-soft"
              >
                WhatsApp: {business.whatsapp.displayNumber}
              </a>
            </address>
            <h2 className="mt-6 text-sm font-semibold uppercase tracking-[0.15em] text-gold-soft">
              {dictionary.footer.socialTitle}
            </h2>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={business.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-white-soft transition-colors duration-200 hover:text-gold-soft"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={business.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-white-soft transition-colors duration-200 hover:text-gold-soft"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={business.social.yandexMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-white-soft transition-colors duration-200 hover:text-gold-soft"
                >
                  {dictionary.visitUs.mapLinkLabel}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-soft">
              {dictionary.footer.hoursTitle}
            </h2>
            <dl className="mt-4 flex flex-col gap-1.5 text-sm text-warm-white-soft">
              {dayOrder.map((day) => {
                const entry = business.hours.find((hours) => hours.day === day);
                return (
                  <div key={day} className="flex items-center justify-between gap-4">
                    <dt>{dictionary.days[day]}</dt>
                    <dd>
                      {entry && !entry.closed
                        ? `${entry.open}–${entry.close}`
                        : dictionary.visitUs.closed}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-warm-white/10 pt-6 text-xs text-warm-white-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}. {dictionary.footer.rights}
          </p>
          <p className="text-gold-soft">{dictionary.footer.priceNote}</p>
        </div>
      </Container>
    </footer>
  );
}
