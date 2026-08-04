import type { Product } from "@/types/catalogue";

/**
 * Placeholder items for the homepage "featured products" section.
 * All entries are isPlaceholder: true — no karat, weight, gemstone, price,
 * certification, or stock information is invented. Names are neutral and
 * category-based only. Replace with real products as they are confirmed
 * (see docs/PROJECT_PLAN.md, "Product Image Workflow").
 */
export const featuredProducts: Product[] = [
  {
    id: "fp-ring",
    categorySlug: "rings",
    name: { tr: "Örnek Yüzük", en: "Example Ring" },
    isPlaceholder: true,
  },
  {
    id: "fp-necklace",
    categorySlug: "necklaces",
    name: { tr: "Örnek Kolye", en: "Example Necklace" },
    isPlaceholder: true,
  },
  {
    id: "fp-earrings",
    categorySlug: "earrings",
    name: { tr: "Örnek Küpe", en: "Example Earrings" },
    isPlaceholder: true,
  },
  {
    id: "fp-wedding-band",
    categorySlug: "wedding-bands",
    name: { tr: "Örnek Alyans", en: "Example Wedding Band" },
    isPlaceholder: true,
  },
  {
    id: "fp-diamond",
    categorySlug: "diamond-jewellery",
    name: { tr: "Örnek Pırlanta Mücevher", en: "Example Diamond Piece" },
    isPlaceholder: true,
  },
  {
    id: "fp-investment-gold",
    categorySlug: "investment-gold",
    name: { tr: "Örnek Yatırım Altını", en: "Example Investment Gold" },
    isPlaceholder: true,
  },
];
