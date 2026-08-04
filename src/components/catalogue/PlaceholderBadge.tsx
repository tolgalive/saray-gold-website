type PlaceholderBadgeProps = {
  label: string;
};

/** Visible "example item" marker — never a technical label like "demo data". */
export function PlaceholderBadge({ label }: PlaceholderBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-gold/60 bg-warm-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold-text">
      {label}
    </span>
  );
}
