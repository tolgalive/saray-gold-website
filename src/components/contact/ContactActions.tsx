import { MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/ui/Button";
import { business } from "@/content/data/business";
import { getWhatsAppUrl, type WhatsAppTopic } from "@/lib/whatsapp";
import type { Locale } from "@/lib/i18n";

type Variant = "primary" | "secondary" | "ghost-light";

export function WhatsAppButton({
  locale,
  label,
  newTabHint,
  topic,
  variant = "primary",
  trailingArrow = false,
  className,
}: {
  locale: Locale;
  label: string;
  newTabHint: string;
  topic?: WhatsAppTopic;
  variant?: Variant;
  trailingArrow?: boolean;
  className?: string;
}) {
  return (
    <ButtonLink
      href={getWhatsAppUrl(locale, topic)}
      external
      srHint={newTabHint}
      variant={variant}
      trailingArrow={trailingArrow}
      icon={<WhatsappLogo weight="light" />}
      className={className}
    >
      {label}
    </ButtonLink>
  );
}

export function CallButton({
  label,
  variant = "secondary",
  className,
}: {
  label: string;
  variant?: Variant;
  className?: string;
}) {
  return (
    <ButtonLink
      href={`tel:${business.phone.landline.tel}`}
      plain
      variant={variant}
      icon={<Phone weight="light" />}
      className={className}
    >
      {label}
    </ButtonLink>
  );
}

export function DirectionsButton({
  label,
  newTabHint,
  variant = "secondary",
  className,
}: {
  label: string;
  newTabHint: string;
  variant?: Variant;
  className?: string;
}) {
  return (
    <ButtonLink
      href={business.maps.directions}
      external
      srHint={newTabHint}
      variant={variant}
      icon={<MapPin weight="light" />}
      className={className}
    >
      {label}
    </ButtonLink>
  );
}
