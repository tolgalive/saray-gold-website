export type LocalizedText = {
  tr: string;
  en: string;
};

export const categorySlugs = [
  "necklaces",
  "bracelets",
  "rings",
  "gold-jewellery",
  "earrings",
  "diamond-jewellery",
  "wedding-bands",
  "investment-gold",
  "other-gold-products",
] as const;

export type CategorySlug = (typeof categorySlugs)[number];

export type Category = {
  slug: CategorySlug;
  name: LocalizedText;
  description: LocalizedText;
  /** Piece id whose photo represents the category. Omit while there are no photos. */
  coverId?: string;
};

/**
 * One photographed piece (or set). `id` is the code customers quote on WhatsApp
 * and also the image id in image-manifest.json.
 */
export type Piece = {
  id: string;
  /** First entry is the primary category — it decides the piece's URL. */
  categories: CategorySlug[];
  /** Optional: without a name the site shows the code (and the collection) instead. */
  name?: LocalizedText;
  description?: LocalizedText;
  /** Never displayed in v1. Kept so prices or a cart can be added later. */
  price?: number;
  /** True when the category placement still needs the owner's confirmation. */
  needsOwnerCheck?: boolean;
  isPlaceholder: boolean;
};

export type GalleryItem = {
  /** Image id in image-manifest.json (V-xx store photos, G-xx trays). */
  id: string;
  alt: LocalizedText;
};
