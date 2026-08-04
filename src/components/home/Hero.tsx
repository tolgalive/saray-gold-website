import type { Locale, Dictionary } from "@/lib/i18n";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

type HeroProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function Hero({ locale, dictionary }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-charcoal text-warm-white">
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] text-gold opacity-[0.08] sm:-right-16 sm:-top-16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
      >
        <path d="M100 140 L200 60 L300 140 L200 340 Z" />
        <path d="M100 140 L300 140" />
        <path d="M150 140 L200 340" />
        <path d="M250 140 L200 340" />
        <path d="M155 140 L200 60 L245 140" />
      </svg>

      <Container className="relative py-24 text-center sm:py-32">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-gold-soft">
          {dictionary.hero.eyebrow}
        </p>
        <h1 className="mx-auto max-w-3xl font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          {dictionary.hero.title}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-warm-white-soft sm:text-lg">
          {dictionary.hero.subtitle}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <WhatsAppButton
            locale={locale}
            label={dictionary.hero.ctaWhatsapp}
            newTabNote={dictionary.whatsapp.newTabNote}
            size="lg"
          />
          <Button href="#collections" variant="secondary" size="lg" className="border-gold-soft text-warm-white hover:bg-warm-white/5">
            {dictionary.hero.ctaCategories}
          </Button>
        </div>
      </Container>
    </section>
  );
}
