"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One observer for the whole site: adds .is-revealed to [data-reveal] and
 * .sheen elements when they enter the viewport. The transitions themselves
 * live in globals.css (transform / opacity / clip-path only).
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 }
    );

    const observeAll = () => {
      document
        .querySelectorAll("[data-reveal]:not(.is-revealed), .sheen-on-view:not(.is-revealed)")
        .forEach((element) => observer.observe(element));
    };

    observeAll();
    // New sections can mount after the route change (streaming, client components).
    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  return null;
}
