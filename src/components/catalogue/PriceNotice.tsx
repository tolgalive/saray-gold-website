/** The required price line — the site never shows a price. */
export function PriceNotice({ message, className = "" }: { message: string; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-sm text-stone ${className}`}>
      <span aria-hidden="true" className="size-1.5 shrink-0 rotate-45 bg-gold" />
      {message}
    </p>
  );
}
