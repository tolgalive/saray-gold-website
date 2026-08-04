import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "default" | "soft" | "charcoal";
  "aria-labelledby"?: string;
};

const toneClasses: Record<NonNullable<SectionProps["tone"]>, string> = {
  default: "bg-warm-white text-charcoal",
  soft: "bg-warm-white-soft text-charcoal",
  charcoal: "bg-charcoal text-warm-white",
};

export function Section({
  id,
  children,
  className = "",
  tone = "default",
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-24 ${toneClasses[tone]} ${className}`}
      {...rest}
    >
      <Container>{children}</Container>
    </section>
  );
}

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "default" | "inverted";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "default",
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "text-center mx-auto" : "text-left";
  const subtitleColor = tone === "inverted" ? "text-warm-white-soft" : "text-charcoal-soft";
  const eyebrowColor = tone === "inverted" ? "text-gold-soft" : "text-gold-text";

  return (
    <div className={`max-w-2xl ${alignClasses} mb-10 sm:mb-14`}>
      {eyebrow ? (
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="font-display text-3xl sm:text-4xl font-medium tracking-tight">
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
