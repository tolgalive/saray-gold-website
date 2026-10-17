import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

type Variant = "primary" | "secondary" | "ghost-light";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** Leading icon (e.g. WhatsApp). */
  icon?: ReactNode;
  /** Show the trailing arrow in its own circle (primary actions). */
  trailingArrow?: boolean;
  external?: boolean;
  /** Extra text for screen readers, e.g. "(opens in a new tab)". */
  srHint?: string;
  className?: string;
  /** Plain <a> instead of next/link (e.g. switching languages, tel:, wa.me). */
  plain?: boolean;
};

const variants: Record<Variant, string> = {
  primary: "bg-gold text-night hover:bg-gold-light",
  secondary: "border border-gold/60 text-ivory hover:border-gold hover:bg-gold/10",
  "ghost-light": "border border-gold-deep/50 text-night hover:border-gold-deep hover:bg-gold-deep/10",
};

/**
 * The site's button. Primary = gold pill with the arrow in its own circle;
 * every variant has hover, focus-visible and active states and a 44px+ target.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  trailingArrow = false,
  external = false,
  srHint,
  className = "",
  plain = false,
}: ButtonLinkProps) {
  const classes = `group sheen inline-flex min-h-12 items-center justify-center gap-3 rounded-full py-2 pl-6 text-[0.95rem] font-medium transition-[background-color,border-color,transform] duration-300 ease-glide active:scale-[0.97] ${
    trailingArrow ? "pr-2" : "pr-6"
  } ${variants[variant]} ${className}`;

  const content = (
    <>
      {icon ? <span aria-hidden="true" className="-ml-1 text-[1.25rem]">{icon}</span> : null}
      <span>{children}</span>
      {srHint ? <span className="sr-only"> {srHint}</span> : null}
      {trailingArrow ? (
        <span
          aria-hidden="true"
          className={`flex size-9 items-center justify-center rounded-full transition-transform duration-500 ease-glide group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
            variant === "primary" ? "bg-night/90 text-gold" : "bg-gold/15 text-gold"
          }`}
        >
          <ArrowUpRight size={16} weight="light" />
        </span>
      ) : null}
    </>
  );

  if (external || plain) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

/** Inline text link with a gold underline that draws on hover. */
export function TextLink({
  href,
  children,
  external = false,
  srHint,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  srHint?: string;
  className?: string;
}) {
  const classes = `relative inline-flex min-h-11 items-center gap-1.5 after:absolute after:bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-glide hover:after:scale-x-100 ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {srHint ? <span className="sr-only"> {srHint}</span> : null}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
