import { ArrowsClockwise, Certificate, CreditCard, Receipt, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import type { Dictionary } from "@/lib/i18n";

/** Confirmed trust points, separated by gold strips like the storefront. */
export function TrustStrip({ dictionary }: { dictionary: Dictionary }) {
  const { trust } = dictionary;
  const items = [
    { key: "invoice", label: trust.invoice, Icon: Receipt },
    { key: "diamondCertificate", label: trust.diamondCertificate, Icon: Certificate },
    { key: "guarantee", label: trust.guarantee, Icon: ShieldCheck },
    { key: "exchange", label: trust.exchange, Icon: ArrowsClockwise },
    { key: "payment", label: trust.payment, Icon: CreditCard },
  ];

  return (
    <section aria-labelledby="trust-title" className="surface-light bg-parchment text-night">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 lg:py-20">
        <h2 id="trust-title" className="text-title text-night">
          {trust.title}
        </h2>
        <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          {items.map(({ key, label, Icon }, index) => (
            <li
              key={key}
              data-reveal="fade"
              style={{ ["--reveal-delay" as string]: `${index * 0.07}s` }}
              className="flex items-start gap-4 lg:flex-col lg:gap-5 lg:border-l lg:border-gold-deep/30 lg:px-7 lg:first:border-l-0 lg:first:pl-0"
            >
              <Icon aria-hidden="true" size={30} weight="light" className="shrink-0 text-gold-deep" />
              <span className="text-[1.05rem] leading-snug text-night">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
