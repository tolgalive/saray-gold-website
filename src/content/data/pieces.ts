import type { CategorySlug, Piece } from "@/types/catalogue";

/**
 * Every photographed piece. All photos were taken by the owner.
 *
 * Names describe only what is visible in the photo. Never add karat, weight,
 * stone type, price or stock unless the owner confirms it.
 * Diamond Jewellery placements are provisional (needsOwnerCheck) until the
 * owner verifies them — see docs/MISSING_INFORMATION.md.
 *
 * To add a piece: process its photo (scripts/images.config.mjs + npm run images),
 * then add an entry here with the same id.
 */
export const pieces: Piece[] = [
  // Necklaces
  { id: "K-01", categories: ["necklaces"], name: { tr: "Kalp ve göz kilit uçlu zincir kolyeler", en: "Chain necklaces with heart and evil-eye lock pendants" }, isPlaceholder: false },
  { id: "K-02", categories: ["necklaces"], name: { tr: "Üç sıra toplu halat zincir", en: "Three-row rope chain with beads" }, isPlaceholder: false },
  { id: "K-03", categories: ["necklaces"], name: { tr: "Dört sıra zincir kolye", en: "Four layered chain necklaces" }, isPlaceholder: false },
  { id: "K-04", categories: ["necklaces"], name: { tr: "Yassı zincir kolyeler", en: "Flat snake chain necklaces" }, isPlaceholder: false },
  { id: "K-05", categories: ["necklaces"], name: { tr: "Püsküllü uzun halka kolye", en: "Long link necklace with tassel" }, isPlaceholder: false },
  { id: "K-06", categories: ["necklaces", "bracelets"], name: { tr: "Gurmet zincir kolye ve bileklik", en: "Curb chain necklace and bracelet" }, isPlaceholder: false },
  { id: "K-07", categories: ["necklaces", "bracelets"], name: { tr: "Taşlı kilitli gurmet zincir ve bileklik", en: "Curb chain and bracelet with stone-set clasp" }, isPlaceholder: false },
  { id: "K-08", categories: ["necklaces"], name: { tr: "İnce yassı zincir", en: "Fine flat chain" }, isPlaceholder: false },
  { id: "K-09", categories: ["necklaces", "diamond-jewellery"], name: { tr: "Taşlı kolye", en: "Stone-set necklace" }, needsOwnerCheck: true, isPlaceholder: false },
  { id: "K-10", categories: ["necklaces", "diamond-jewellery"], name: { tr: "Taşlı Y kolye ve bileklik", en: "Stone-set Y necklace and bracelet" }, needsOwnerCheck: true, isPlaceholder: false },
  { id: "K-11", categories: ["necklaces", "diamond-jewellery"], name: { tr: "Baget taşlı halka kolye", en: "Circle pendant with baguette stones" }, needsOwnerCheck: true, isPlaceholder: false },
  { id: "K-12", categories: ["necklaces", "diamond-jewellery"], name: { tr: "Baget taşlı yıldız kolyeler", en: "Star pendants with baguette stones" }, needsOwnerCheck: true, isPlaceholder: false },

  // Sets
  { id: "S-01", categories: ["gold-jewellery", "necklaces", "earrings"], name: { tr: "Geleneksel kolye takımı", en: "Traditional necklace set" }, isPlaceholder: false },
  { id: "S-02", categories: ["gold-jewellery", "necklaces", "earrings"], name: { tr: "Dantel örgü kolye takımı", en: "Lace-weave necklace set" }, isPlaceholder: false },
  { id: "S-03", categories: ["gold-jewellery", "earrings", "bracelets"], name: { tr: "Örgü takım: kolye, küpe ve bilezik", en: "Braided set: necklace, earrings and bangle" }, isPlaceholder: false },
  { id: "S-04", categories: ["gold-jewellery", "earrings"], name: { tr: "Kafes desenli takım", en: "Lattice-pattern set" }, isPlaceholder: false },
  { id: "S-05", categories: ["gold-jewellery", "earrings"], name: { tr: "Bilezik ve küpe takımı", en: "Bangle and earring set" }, isPlaceholder: false },
  { id: "S-06", categories: ["gold-jewellery", "earrings"], name: { tr: "Geometrik takım", en: "Geometric set" }, isPlaceholder: false },

  // Bracelets
  { id: "B-01", categories: ["bracelets"], name: { tr: "Plaka kilitli hasır bileklik", en: "Mesh bracelet with plate clasp" }, isPlaceholder: false },
  { id: "B-02", categories: ["bracelets"], name: { tr: "Hasır bileklik, kutusunda", en: "Mesh bracelet in its box" }, isPlaceholder: false },
  { id: "B-03", categories: ["bracelets"], name: { tr: "Üç renk ince bilezik", en: "Three thin bangles in three colours" }, isPlaceholder: false },
  { id: "B-04", categories: ["bracelets"], name: { tr: "İşlemeli kelepçe", en: "Engraved openwork cuff" }, isPlaceholder: false },
  { id: "B-05", categories: ["bracelets"], name: { tr: "Zincirli işlemeli kelepçe", en: "Engraved cuff with chains" }, isPlaceholder: false },
  { id: "B-06", categories: ["bracelets"], name: { tr: "Geniş işlemeli kelepçe", en: "Wide engraved cuff" }, isPlaceholder: false },
  { id: "B-07", categories: ["bracelets"], name: { tr: "Toplu hasır bilezikler", en: "Mesh bangles with beads" }, isPlaceholder: false },
  { id: "B-08", categories: ["bracelets"], name: { tr: "Kalın gurmet bileklik", en: "Chunky curb bracelet" }, isPlaceholder: false },
  { id: "B-09", categories: ["bracelets"], name: { tr: "Bilezik seçkisi", en: "A selection of bangles" }, isPlaceholder: false },
  { id: "B-10", categories: ["bracelets", "diamond-jewellery"], name: { tr: "Baget taşlı çapraz bilezikler", en: "Crossed bangles with baguette stones" }, needsOwnerCheck: true, isPlaceholder: false },

  // Rings
  { id: "Y-01", categories: ["rings", "diamond-jewellery"], name: { tr: "Taşlı yüzükler", en: "Stone-set rings" }, needsOwnerCheck: true, isPlaceholder: false },
  { id: "Y-02", categories: ["rings"], name: { tr: "Taşlı iddialı yüzük", en: "Stone-set statement ring" }, isPlaceholder: false },
  { id: "Y-03", categories: ["rings"], name: { tr: "Renkli taşlı ince yüzükler", en: "Thin rings with coloured stones" }, isPlaceholder: false },
  { id: "Y-04", categories: ["rings", "diamond-jewellery"], name: { tr: "Yıldız motifli ince yüzükler", en: "Thin rings with a star motif" }, needsOwnerCheck: true, isPlaceholder: false },
  { id: "Y-05", categories: ["rings", "diamond-jewellery"], name: { tr: "Baget taşlı ince yüzükler", en: "Thin rings with baguette stones" }, needsOwnerCheck: true, isPlaceholder: false },
  { id: "Y-06", categories: ["rings", "diamond-jewellery"], name: { tr: "Taşlı ince yüzükler", en: "Thin stone-set rings" }, needsOwnerCheck: true, isPlaceholder: false },
  { id: "Y-07", categories: ["rings", "diamond-jewellery"], name: { tr: "Sıra taşlı yüzükler", en: "Rings with a row of stones" }, needsOwnerCheck: true, isPlaceholder: false },
];

export function getPiece(id: string): Piece | undefined {
  return pieces.find((piece) => piece.id === id);
}

export function getPiecesInCategory(slug: CategorySlug): Piece[] {
  return pieces.filter((piece) => piece.categories.includes(slug));
}

export function primaryCategory(piece: Piece): CategorySlug {
  return piece.categories[0];
}
