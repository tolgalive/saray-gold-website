"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type RevealHeadingProps = {
  as?: ElementType;
  id?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Section headline revealed line by line behind a mask. Text is real HTML for
 * SEO and screen readers; SplitText only wraps the visual lines.
 */
export function RevealHeading({ as: Tag = "h2", id, className = "", children }: RevealHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      if (prefersReducedMotion()) {
        element.classList.add("is-split");
        return;
      }

      const split = SplitText.create(element, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          element.classList.add("is-split");
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.09,
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        },
      });

      return () => split.revert();
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} id={id} className={`split-heading ${className}`}>
      {children}
    </Tag>
  );
}
