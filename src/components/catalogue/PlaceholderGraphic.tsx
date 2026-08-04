type PlaceholderGraphicProps = {
  label: string;
  className?: string;
};

/**
 * Neutral, locally-drawn placeholder used wherever a real product/store photo
 * is not yet available. Never a stock photo or third-party image — see
 * CLAUDE.md "Product and Image Rules". Provides an accessible name via `label`
 * so it reads sensibly to screen readers even though it is decorative.
 */
export function PlaceholderGraphic({ label, className = "" }: PlaceholderGraphicProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-border bg-warm-white-soft ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="h-1/2 w-1/2 text-gold"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M30 42 L60 18 L90 42 L60 102 Z" />
        <path d="M30 42 L90 42" />
        <path d="M45 42 L60 102" />
        <path d="M75 42 L60 102" />
        <path d="M46 42 L60 18 L74 42" />
      </svg>
    </div>
  );
}
