import type { Category, CategorySlug } from "@/types/catalogue";

/**
 * The 9 product categories, in display order (categories with photos first).
 * Descriptions stay generic — no karat, weight, stone, price or certification
 * claims. See docs/BUSINESS_INFO.md.
 */
export const categories: Category[] = [
  {
    slug: "necklaces",
    name: { tr: "Kolyeler", en: "Necklaces" },
    description: {
      tr: "Zincirler, uçlu kolyeler ve takımlar.",
      en: "Chains, pendants and sets.",
    },
    coverId: "K-03",
  },
  {
    slug: "bracelets",
    name: { tr: "Bilezikler", en: "Bracelets" },
    description: {
      tr: "Bilezik, kelepçe ve bileklik modelleri.",
      en: "Bangles, cuffs and bracelets.",
    },
    coverId: "B-06",
  },
  {
    slug: "rings",
    name: { tr: "Yüzükler", en: "Rings" },
    description: {
      tr: "İnce yüzüklerden iddialı modellere.",
      en: "From fine stacking rings to statement pieces.",
    },
    coverId: "Y-03",
  },
  {
    slug: "gold-jewellery",
    name: { tr: "Altın Takılar", en: "Gold Jewellery" },
    description: {
      tr: "Kolye, küpe ve bilezikten oluşan takımlar.",
      en: "Sets of necklaces, earrings and bangles.",
    },
    coverId: "S-01",
  },
  {
    slug: "earrings",
    name: { tr: "Küpeler", en: "Earrings" },
    description: {
      tr: "Takımlarıyla birlikte küpe modelleri.",
      en: "Earrings, shown with their sets.",
    },
    coverId: "S-04",
  },
  {
    slug: "diamond-jewellery",
    name: { tr: "Pırlanta Mücevherler", en: "Diamond Jewellery" },
    description: {
      tr: "Pırlanta kolye, yüzük ve bilezikler.",
      en: "Diamond necklaces, rings and bangles.",
    },
    coverId: "K-09",
  },
  {
    slug: "wedding-bands",
    name: { tr: "Alyanslar", en: "Wedding Bands" },
    description: {
      tr: "Söz ve nikâh alyansları.",
      en: "Engagement and wedding bands.",
    },
  },
  {
    slug: "investment-gold",
    name: { tr: "Sarrafiye ve Yatırım Altınları", en: "Investment Gold and Bullion" },
    description: {
      tr: "Yatırım amaçlı sarrafiye ve altın ürünleri.",
      en: "Bullion and gold products for investment.",
    },
  },
  {
    slug: "other-gold-products",
    name: { tr: "Diğer Altın Ürünleri", en: "Other Gold Products" },
    description: {
      tr: "Ürün yelpazemizdeki diğer altın ürünleri.",
      en: "More gold products from our range.",
    },
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function isCategorySlug(value: string): value is CategorySlug {
  return categories.some((category) => category.slug === value);
}
