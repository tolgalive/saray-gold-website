import { Button } from "@/components/ui/Button";
import { ChatIcon } from "@/components/whatsapp/ChatIcon";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import type { Locale } from "@/lib/i18n";

type WhatsAppButtonProps = {
  locale: Locale;
  label: string;
  newTabNote: string;
  topic?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
};

/**
 * Single reusable entry point for every WhatsApp CTA on the site.
 * Always opens https://wa.me/<number> in a new tab; never collects
 * or stores any visitor data — the conversation happens in WhatsApp.
 */
export function WhatsAppButton({
  locale,
  label,
  newTabNote,
  topic,
  variant = "primary",
  size = "md",
  className,
}: WhatsAppButtonProps) {
  const url = getWhatsAppUrl(locale, topic);

  return (
    <Button
      href={url}
      external
      variant={variant}
      size={size}
      icon={<ChatIcon />}
      className={className}
      aria-label={`${label} ${newTabNote}`}
    >
      {label}
    </Button>
  );
}
