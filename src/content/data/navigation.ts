import type { Locale } from "@/lib/i18n";
import { routes } from "@/lib/routes";

/** Primary navigation. Labels come from the dictionary ("nav" namespace). */
export type NavItemKey = "collections" | "gallery" | "about" | "contact";

export const navItems: { key: NavItemKey; href: (locale: Locale) => string }[] = [
  { key: "collections", href: routes.collections },
  { key: "gallery", href: routes.gallery },
  { key: "about", href: routes.about },
  { key: "contact", href: routes.contact },
];
