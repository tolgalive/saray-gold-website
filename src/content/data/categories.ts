import type { Category } from "@/types/catalogue";

/**
 * The 8 confirmed product categories. Descriptions are intentionally generic —
 * no karat, weight, gemstone, price, or certification claims until confirmed
 * by the business owner. See docs/BUSINESS_INFO.md and docs/MISSING_INFORMATION.md.
 */
export const categories: Category[] = [
  {
    slug: "gold-jewellery",
    name: { tr: "Altın Takılar", en: "Gold Jewellery" },
    description: {
      tr: "Günlük kullanım ve özel günler için altın takı seçenekleri.",
      en: "Gold jewellery pieces for everyday wear and special occasions.",
    },
  },
  {
    slug: "diamond-jewellery",
    name: { tr: "Pırlanta Mücevherler", en: "Diamond Jewellery" },
    description: {
      tr: "Pırlanta detaylı mücevher seçkisi.",
      en: "A selection of jewellery featuring diamonds.",
    },
  },
  {
    slug: "investment-gold",
    name: { tr: "Sarrafiye ve Yatırım Altınları", en: "Investment Gold and Bullion" },
    description: {
      tr: "Yatırım amaçlı sarrafiye ve altın ürünleri.",
      en: "Bullion and gold products for investment purposes.",
    },
  },
  {
    slug: "earrings",
    name: { tr: "Küpeler", en: "Earrings" },
    description: {
      tr: "Farklı tarzlarda altın küpe modelleri.",
      en: "Gold earrings in a range of styles.",
    },
  },
  {
    slug: "necklaces",
    name: { tr: "Kolyeler", en: "Necklaces" },
    description: {
      tr: "Zincir ve kolye modelleri.",
      en: "Chains and necklace designs.",
    },
  },
  {
    slug: "rings",
    name: { tr: "Yüzükler", en: "Rings" },
    description: {
      tr: "Günlük ve özel tasarım yüzük seçenekleri.",
      en: "Rings for everyday wear and special designs.",
    },
  },
  {
    slug: "wedding-bands",
    name: { tr: "Alyanslar", en: "Wedding Bands" },
    description: {
      tr: "Söz ve nikah alyansı modelleri.",
      en: "Engagement and wedding band styles.",
    },
  },
  {
    slug: "other-gold-products",
    name: { tr: "Diğer Altın Ürünleri", en: "Other Gold Products" },
    description: {
      tr: "Ürün yelpazemizdeki diğer altın ürünleri.",
      en: "Other gold products from our range.",
    },
  },
  {
    slug: "bracelets",
    name: { tr: "Bilezikler", en: "Bracelets" },
    description: {
      tr: "Bilezik, kelepçe ve bileklik modelleri.",
      en: "Bangles, cuffs and bracelets.",
    },
  },
];

/** A short subset used for the homepage "featured collections" teaser. */
export const featuredCollectionSlugs = [
  "rings",
  "wedding-bands",
  "necklaces",
  "investment-gold",
] as const;
