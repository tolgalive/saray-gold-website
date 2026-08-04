/**
 * Primary navigation. Phase 2 ships a single homepage, so items are anchors
 * into homepage sections. Labels come from the dictionary (dictionaries/tr.json,
 * en.json, "nav" namespace) — this file only defines structure, not text.
 */
export type NavItemKey = "categories" | "about" | "visit" | "contact";

export type NavItem = {
  key: NavItemKey;
  href: string;
};

export const navItems: NavItem[] = [
  { key: "categories", href: "#collections" },
  { key: "about", href: "#about" },
  { key: "visit", href: "#visit" },
  { key: "contact", href: "#contact" },
];
