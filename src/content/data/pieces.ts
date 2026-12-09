import type { CategorySlug, Piece } from "@/types/catalogue";

/**
 * Every photographed piece. All photos were taken by the owner.
 *
 * Pieces are shown by their code only. To give one a name, add it like this:
 *   { id: "K-03", categories: ["necklaces"], name: { tr: "…", en: "…" }, isPlaceholder: false },
 * Never add karat, weight, stone type, price or stock unless the owner confirms it.
 * Diamond Jewellery placements are provisional (needsOwnerCheck) until the
 * owner verifies them — see docs/MISSING_INFORMATION.md.
 *
 * To add a piece: process its photo (scripts/images.config.mjs + npm run images),
 * then add an entry here with the same id.
 */
export const pieces: Piece[] = [
  // Necklaces
  { id: "K-01", categories: ["necklaces"], isPlaceholder: false },
  { id: "K-02", categories: ["necklaces"], isPlaceholder: false },
  { id: "K-03", categories: ["necklaces"], isPlaceholder: false },
  { id: "K-04", categories: ["necklaces"], isPlaceholder: false },
  { id: "K-05", categories: ["necklaces"], isPlaceholder: false },
  { id: "K-06", categories: ["necklaces", "bracelets"], isPlaceholder: false },
  { id: "K-07", categories: ["necklaces", "bracelets"], isPlaceholder: false },
  { id: "K-08", categories: ["necklaces"], isPlaceholder: false },
  { id: "K-09", categories: ["necklaces", "diamond-jewellery"], needsOwnerCheck: true, isPlaceholder: false },
  { id: "K-10", categories: ["necklaces", "diamond-jewellery"], needsOwnerCheck: true, isPlaceholder: false },
  { id: "K-11", categories: ["necklaces", "diamond-jewellery"], needsOwnerCheck: true, isPlaceholder: false },
  { id: "K-12", categories: ["necklaces", "diamond-jewellery"], needsOwnerCheck: true, isPlaceholder: false },

  // Sets
  { id: "S-01", categories: ["gold-jewellery", "necklaces", "earrings"], isPlaceholder: false },
  { id: "S-02", categories: ["gold-jewellery", "necklaces", "earrings"], isPlaceholder: false },
  { id: "S-03", categories: ["gold-jewellery", "earrings", "bracelets"], isPlaceholder: false },
  { id: "S-04", categories: ["gold-jewellery", "earrings"], isPlaceholder: false },
  { id: "S-05", categories: ["gold-jewellery", "earrings"], isPlaceholder: false },
  { id: "S-06", categories: ["gold-jewellery", "earrings"], isPlaceholder: false },

  // Bracelets
  { id: "B-01", categories: ["bracelets"], isPlaceholder: false },
  { id: "B-02", categories: ["bracelets"], isPlaceholder: false },
  { id: "B-03", categories: ["bracelets"], isPlaceholder: false },
  { id: "B-04", categories: ["bracelets"], isPlaceholder: false },
  { id: "B-05", categories: ["bracelets"], isPlaceholder: false },
  { id: "B-06", categories: ["bracelets"], isPlaceholder: false },
  { id: "B-07", categories: ["bracelets"], isPlaceholder: false },
  { id: "B-08", categories: ["bracelets"], isPlaceholder: false },
  { id: "B-09", categories: ["bracelets"], isPlaceholder: false },
  { id: "B-10", categories: ["bracelets", "diamond-jewellery"], needsOwnerCheck: true, isPlaceholder: false },

  // Rings
  { id: "Y-01", categories: ["rings", "diamond-jewellery"], needsOwnerCheck: true, isPlaceholder: false },
  { id: "Y-02", categories: ["rings"], isPlaceholder: false },
  { id: "Y-03", categories: ["rings"], isPlaceholder: false },
  { id: "Y-04", categories: ["rings", "diamond-jewellery"], needsOwnerCheck: true, isPlaceholder: false },
  { id: "Y-05", categories: ["rings", "diamond-jewellery"], needsOwnerCheck: true, isPlaceholder: false },
  { id: "Y-06", categories: ["rings", "diamond-jewellery"], needsOwnerCheck: true, isPlaceholder: false },
  { id: "Y-07", categories: ["rings", "diamond-jewellery"], needsOwnerCheck: true, isPlaceholder: false },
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
