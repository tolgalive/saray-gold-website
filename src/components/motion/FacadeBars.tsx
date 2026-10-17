/**
 * The vertical gold strips of different lengths on the real storefront
 * (see public/images/store/V-06.webp) — the site's one structural motif.
 * Heights are percentages of the container.
 */
const PATTERN = [62, 88, 40, 100, 54, 76, 30, 92, 48, 70];

type FacadeBarsProps = {
  count?: number;
  className?: string;
  /** "load": draws in on page load (hero). "view": draws in when scrolled into view. */
  trigger?: "load" | "view";
  tone?: "gold" | "deep";
};

export function FacadeBars({ count = 7, className = "", trigger = "view", tone = "gold" }: FacadeBarsProps) {
  const bars = Array.from({ length: count }, (_, index) => PATTERN[index % PATTERN.length]);
  const color = tone === "gold" ? "bg-gold/70" : "bg-gold-deep/60";

  return (
    <div
      aria-hidden="true"
      data-reveal={trigger === "view" ? "bars" : undefined}
      className={`pointer-events-none flex items-start justify-between ${className}`}
    >
      {bars.map((height, index) => (
        <span
          key={index}
          className={`facade-bar block w-px ${color}`}
          style={{ height: `${height}%`, ["--bar-index" as string]: index }}
        />
      ))}
    </div>
  );
}
