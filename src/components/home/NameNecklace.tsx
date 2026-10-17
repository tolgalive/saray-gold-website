"use client";

import { useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { WhatsappLogo } from "@phosphor-icons/react";
import { RevealHeading } from "@/components/motion/RevealHeading";
import { format } from "@/lib/format";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import type { Locale } from "@/lib/i18n";

type NameNecklaceProps = {
  locale: Locale;
  labels: {
    title: string;
    lead: string;
    inputLabel: string;
    inputHint: string;
    defaultName: string;
    empty: string;
    cta: string;
    note: string;
    previewLabel: string;
    newTab: string;
  };
};

const MAX_LENGTH = 14;
const FONT_SIZE = 120;

type Box = { x: number; y: number; width: number; height: number };

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/**
 * Live name necklace preview for the "name writing" service.
 * Client-side only: the name never leaves the browser except inside the
 * WhatsApp message the visitor chooses to open.
 */
export function NameNecklace({ locale, labels }: NameNecklaceProps) {
  const [name, setName] = useState(labels.defaultName);
  const [box, setBox] = useState<Box>({ x: 0, y: -90, width: 260, height: 120 });
  const textRef = useRef<SVGTextElement>(null);
  // SVG url(#id) references break on the special characters React puts in useId values.
  const ids = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = `name-${ids}`;
  const hintId = `name-hint-${ids}`;
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true
  );

  const trimmed = name.trim();

  // Fit the viewBox to the rendered script text (after the web font loads).
  useLayoutEffect(() => {
    let cancelled = false;
    const measure = () => {
      if (cancelled || !textRef.current || !trimmed) return;
      const b = textRef.current.getBBox();
      setBox({ x: b.x, y: b.y, width: Math.max(b.width, 1), height: Math.max(b.height, 1) });
    };
    measure();
    document.fonts?.ready.then(measure);
    return () => {
      cancelled = true;
    };
  }, [trimmed]);

  const padX = box.height * 0.55;
  const top = box.y - box.height * 1.15;
  const viewBox = `${box.x - padX} ${top} ${box.width + padX * 2} ${box.y + box.height * 1.25 - top}`;
  const anchorY = box.y + box.height * 0.38;
  const leftAnchor = box.x + box.height * 0.08;
  const rightAnchor = box.x + box.width - box.height * 0.08;
  const chain = `M ${box.x - padX * 0.55} ${top} Q ${leftAnchor - padX * 0.15} ${anchorY - box.height * 0.5} ${leftAnchor} ${anchorY} M ${box.x + box.width + padX * 0.55} ${top} Q ${rightAnchor + padX * 0.15} ${anchorY - box.height * 0.5} ${rightAnchor} ${anchorY}`;

  const whatsappUrl = trimmed ? getWhatsAppUrl(locale, { kind: "name", name: trimmed }) : undefined;

  return (
    <section aria-labelledby="name-title" className="relative overflow-hidden bg-night py-24 lg:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <div className="lg:order-1">
          <RevealHeading id="name-title" className="text-display-l text-ivory">
            {labels.title}
          </RevealHeading>
          <p data-reveal="fade" className="mt-5 max-w-[42ch] text-lg leading-relaxed text-stone">
            {labels.lead}
          </p>

          <div className="mt-10 max-w-md">
            <label htmlFor={inputId} className="block text-sm font-medium text-gold">
              {labels.inputLabel}
            </label>
            <input
              id={inputId}
              type="text"
              value={name}
              maxLength={MAX_LENGTH}
              autoComplete="off"
              spellCheck={false}
              aria-describedby={hintId}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-none border-0 border-b border-smoke bg-transparent pb-3 pt-1 font-display text-3xl text-ivory outline-none transition-colors duration-300 placeholder:text-stone/50 focus:border-gold focus-visible:outline-none"
            />
            <p id={hintId} className="mt-2 text-sm text-stone">
              {trimmed ? labels.inputHint : labels.empty}
            </p>
          </div>

          <div className="mt-8">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sheen inline-flex min-h-12 items-center gap-3 rounded-full bg-gold px-6 font-medium text-night transition-colors duration-300 hover:bg-gold-light active:scale-[0.97]"
              >
                <WhatsappLogo aria-hidden="true" size={20} weight="light" />
                {labels.cta}
                <span className="sr-only">{labels.newTab}</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex min-h-12 cursor-not-allowed items-center gap-3 rounded-full bg-gold/40 px-6 font-medium text-night/70"
              >
                <WhatsappLogo aria-hidden="true" size={20} weight="light" />
                {labels.cta}
              </button>
            )}
            <p className="mt-4 max-w-md text-sm text-stone">{labels.note}</p>
          </div>
        </div>

        {/* Preview on a velvet surface */}
        <div className="relative order-first aspect-[5/4] overflow-hidden rounded-[2px] border border-smoke bg-ink lg:order-2">
          <div aria-hidden="true" className="nameplate-glow absolute inset-0" />
          <svg
            role="img"
            aria-label={trimmed ? format(labels.previewLabel, { name: trimmed }) : labels.empty}
            viewBox={viewBox}
            preserveAspectRatio="xMidYMid meet"
            className="absolute inset-[10%] h-[80%] w-[80%] overflow-visible"
          >
            <defs>
              <linearGradient id={`metal-${ids}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f3e2b4" />
                <stop offset="0.35" stopColor="#d7b56d" />
                <stop offset="0.55" stopColor="#b48a3e" />
                <stop offset="0.8" stopColor="#d9bb78" />
                <stop offset="1" stopColor="#9c7632" />
              </linearGradient>
              <linearGradient id={`sheen-${ids}`} x1="0" y1="0" x2="1" y2="0.25">
                <stop offset="0.38" stopColor="#fff8e6" stopOpacity="0" />
                <stop offset="0.5" stopColor="#fff8e6" stopOpacity="0.85" />
                <stop offset="0.62" stopColor="#fff8e6" stopOpacity="0" />
                {reducedMotion ? null : (
                  <animateTransform
                    attributeName="gradientTransform"
                    type="translate"
                    values="-1 0; 1 0; 1 0"
                    keyTimes="0; 0.45; 1"
                    dur="4s"
                    repeatCount="indefinite"
                  />
                )}
              </linearGradient>
            </defs>
            {trimmed ? (
              <>
                <path
                  d={chain}
                  fill="none"
                  stroke="#d7b56d"
                  strokeWidth={Math.max(1.4, box.height * 0.018)}
                  strokeDasharray={`${box.height * 0.02} ${box.height * 0.035}`}
                  strokeLinecap="round"
                />
                <text
                  ref={textRef}
                  x="0"
                  y="0"
                  fontSize={FONT_SIZE}
                  fill={`url(#metal-${ids})`}
                  stroke="#8a6a2c"
                  strokeWidth={0.6}
                  style={{ fontFamily: "var(--font-great-vibes), cursive" }}
                >
                  {trimmed}
                </text>
                <text
                  aria-hidden="true"
                  x="0"
                  y="0"
                  fontSize={FONT_SIZE}
                  fill={`url(#sheen-${ids})`}
                  style={{ fontFamily: "var(--font-great-vibes), cursive", mixBlendMode: "screen" }}
                >
                  {trimmed}
                </text>
              </>
            ) : null}
          </svg>
        </div>
      </div>
    </section>
  );
}
