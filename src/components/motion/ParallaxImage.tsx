"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Light scroll parallax for large photos — desktop only, never with reduced
 * motion. The inner layer is 12% taller so moving it never shows an edge.
 */
/** `className` must include the positioning (e.g. "absolute inset-0"); it defaults to "relative". */
export function ParallaxImage({ children, className = "relative", amount = 8 }: { children: ReactNode; className?: string; amount?: number }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          inner.current,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: { trigger: outer.current, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: outer }
  );

  return (
    <div ref={outer} className={`overflow-hidden ${className}`}>
      <div ref={inner} className="absolute inset-x-0 -top-[6%] h-[112%]">
        {children}
      </div>
    </div>
  );
}
