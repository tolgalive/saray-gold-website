type PriceNoticeProps = {
  message: string;
  className?: string;
};

/** Required, consistent price-disclosure line — no prices are ever displayed. */
export function PriceNotice({ message, className = "" }: PriceNoticeProps) {
  return (
    <p className={`text-sm font-medium text-gold-text ${className}`}>
      {message}
    </p>
  );
}
