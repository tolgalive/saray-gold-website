import { diamondMarkPath, horizontalLogo, stackedLogo } from "@/components/brand/logo-paths";

type LogoProps = {
  variant?: "horizontal" | "stacked" | "mark";
  className?: string;
  /** Accessible name. Pass an empty string when the logo sits inside a labelled link. */
  title?: string;
};

/**
 * Temporary SARAY wordmark (outlined paths, colour = currentColor).
 * Replace logo-paths.ts when the real logo exists.
 */
export function Logo({ variant = "horizontal", className, title = "Saray Gold & Diamond" }: LogoProps) {
  const a11y = title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const };

  if (variant === "mark") {
    return (
      <svg viewBox="-3 -3 106 84" className={className} {...a11y}>
        <path d={diamondMarkPath} fill="none" stroke="currentColor" strokeWidth={4} strokeLinejoin="round" />
      </svg>
    );
  }

  if (variant === "stacked") {
    const { mark } = stackedLogo;
    return (
      <svg viewBox={stackedLogo.viewBox} className={className} {...a11y}>
        <g transform={`translate(${mark.x} ${mark.y}) scale(${mark.width / 100})`}>
          <path d={diamondMarkPath} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinejoin="round" />
        </g>
        <path d={stackedLogo.saray} fill="currentColor" />
        <path d={stackedLogo.subline} fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox={horizontalLogo.viewBox} className={className} {...a11y}>
      <path d={horizontalLogo.saray} fill="currentColor" />
      <path d={horizontalLogo.subline} fill="currentColor" />
    </svg>
  );
}
