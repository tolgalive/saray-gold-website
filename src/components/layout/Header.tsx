import Link from "next/link";
import type { Locale, Dictionary } from "@/lib/i18n";
import { business } from "@/content/data/business";
import { navItems } from "@/content/data/navigation";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

type HeaderProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function Header({ locale, dictionary }: HeaderProps) {
  const links = navItems.map((item) => ({
    key: item.key,
    href: item.href,
    label: dictionary.nav[item.key],
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-warm-white/95 backdrop-blur">
      <Container className="relative flex h-20 items-center justify-between">
        <Link
          href={`/${locale}`}
          aria-label={dictionary.nav.home}
          className="flex flex-col leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-text"
        >
          <span className="font-display text-xl font-semibold tracking-tight text-charcoal sm:text-2xl">
            {business.name}
          </span>
          <span className="mt-0.5 hidden text-xs uppercase tracking-[0.2em] text-charcoal-muted sm:block">
            {business.localName}
          </span>
        </Link>

        <nav aria-label={dictionary.nav.menuLabel} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-charcoal-soft transition-colors duration-200 hover:text-gold-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher
            locale={locale}
            label={dictionary.language.label}
            switchToLabel={dictionary.language.switchTo}
          />
          <WhatsAppButton
            locale={locale}
            label={dictionary.whatsapp.buttonLabel}
            newTabNote={dictionary.whatsapp.newTabNote}
            size="md"
          />
        </div>

        <MobileMenu
          locale={locale}
          links={links}
          openLabel={dictionary.nav.openMenu}
          closeLabel={dictionary.nav.closeMenu}
          menuLabel={dictionary.nav.menuLabel}
          languageLabel={dictionary.language.label}
          languageSwitchToLabel={dictionary.language.switchTo}
          whatsappLabel={dictionary.whatsapp.buttonLabel}
          whatsappNewTabNote={dictionary.whatsapp.newTabNote}
        />
      </Container>
    </header>
  );
}
