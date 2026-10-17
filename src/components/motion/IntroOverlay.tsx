"use client";

import { diamondMarkPath, stackedLogo } from "@/components/brand/logo-paths";

type IntroOverlayProps = {
  skipLabel: string;
};

/**
 * The SARAY sign lighting up. Rendered on every page but only shown when the
 * head script set html[data-intro="play"] (first visit per session, motion
 * allowed). The whole sequence is CSS (globals.css), so it ends on its own
 * even if JavaScript never runs; JS only adds "skip".
 */
export function IntroOverlay({ skipLabel }: IntroOverlayProps) {
  const { mark } = stackedLogo;

  function skip() {
    document.documentElement.dataset.intro = "done";
  }

  return (
    <div className="intro" aria-hidden="true" onClick={skip}>
      <svg viewBox={stackedLogo.viewBox} className="w-[min(68vw,22rem)] text-gold">
        <g transform={`translate(${mark.x} ${mark.y}) scale(${mark.width / 100})`}>
          <path
            className="intro-mark"
            d={diamondMarkPath}
            pathLength={1}
            fill="none"
            stroke="currentColor"
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
        </g>
        {stackedLogo.sarayLetters.map((d, index) => (
          <path
            key={index}
            className="intro-letter"
            d={d}
            fill="currentColor"
            style={{ animationDelay: `${0.25 + index * 0.12}s` }}
          />
        ))}
        <path className="intro-subline" d={stackedLogo.subline} fill="currentColor" />
      </svg>
      <button
        type="button"
        tabIndex={-1}
        onClick={skip}
        className="absolute bottom-8 right-6 min-h-11 px-4 text-sm text-stone transition-colors hover:text-ivory"
      >
        {skipLabel}
      </button>
    </div>
  );
}
