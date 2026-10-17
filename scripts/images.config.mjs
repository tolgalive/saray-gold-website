/**
 * Source-photo processing config, read by scripts/process-images.mjs.
 *
 * To add a new photo:
 *   1. Put the original in assets-source/originals/ (e.g. 64.jpg).
 *   2. Add an entry below (id, source file, output folder, optional crop).
 *   3. Run `npm run images`.
 *   4. Reference the id in src/content/data/pieces.ts or gallery.ts.
 *
 * crop: fractions (0-1) trimmed from each edge before resizing — used to cut
 * out Instagram UI marks (carousel arrows, dots, user-tag icons), supplier
 * names, and campaign text. Omit for no crop.
 */

/** @typedef {{ id: string, source: string, folder: "pieces" | "gallery" | "store", crop?: { left?: number, right?: number, top?: number, bottom?: number }, note?: string }} ImageEntry */

/** @type {ImageEntry[]} */
export const images = [
  // Necklaces
  { id: "K-01", source: "3.webp", folder: "pieces", crop: { right: 0.06 }, note: "carousel arrow right" },
  { id: "K-02", source: "8.webp", folder: "pieces", crop: { left: 0.06 }, note: "carousel arrow left" },
  { id: "K-03", source: "9.webp", folder: "pieces" },
  { id: "K-04", source: "16.webp", folder: "pieces" },
  { id: "K-05", source: "17.webp", folder: "pieces" },
  { id: "K-06", source: "19.webp", folder: "pieces" },
  { id: "K-07", source: "20.webp", folder: "pieces" },
  { id: "K-08", source: "46.webp", folder: "pieces", crop: { bottom: 0.04 }, note: "carousel dots" },
  { id: "K-09", source: "52.webp", folder: "pieces", crop: { top: 0.02 }, note: "light band at top" },
  { id: "K-10", source: "53.webp", folder: "pieces", crop: { left: 0.24 }, note: "drop the cut-out panel on the left" },
  { id: "K-11", source: "42.png", folder: "pieces" },
  { id: "K-12", source: "43.webp", folder: "pieces" },

  // Sets
  { id: "S-01", source: "21.webp", folder: "pieces", crop: { bottom: 0.04 }, note: "user-tag icon" },
  { id: "S-02", source: "40.webp", folder: "pieces", crop: { left: 0.02, bottom: 0.04 }, note: "user-tag icon" },
  { id: "S-03", source: "26.webp", folder: "pieces" },
  { id: "S-04", source: "24.webp", folder: "pieces", crop: { bottom: 0.18 }, note: "supplier name on stand" },
  { id: "S-05", source: "25.webp", folder: "pieces", crop: { bottom: 0.38 }, note: "supplier name overlaps pendant: keep top only" },
  { id: "S-06", source: "27.webp", folder: "pieces", crop: { bottom: 0.12 }, note: "supplier name on stand" },

  // Bracelets
  { id: "B-01", source: "13.webp", folder: "pieces", crop: { right: 0.06 }, note: "carousel arrow right" },
  { id: "B-02", source: "14.png", folder: "pieces", crop: { left: 0.06 }, note: "carousel arrow left" },
  { id: "B-03", source: "15.webp", folder: "pieces" },
  { id: "B-04", source: "36.webp", folder: "pieces" },
  { id: "B-05", source: "37.webp", folder: "pieces", crop: { left: 0.05, right: 0.05 }, note: "carousel arrows" },
  { id: "B-06", source: "38.webp", folder: "pieces" },
  { id: "B-07", source: "39.webp", folder: "pieces" },
  { id: "B-08", source: "10.webp", folder: "pieces" },
  { id: "B-09", source: "55.webp", folder: "pieces", crop: { left: 0.06, bottom: 0.04 }, note: "carousel arrow + dots" },
  { id: "B-10", source: "44.png", folder: "pieces", crop: { bottom: 0.36 }, note: "campaign text" },

  // Rings
  { id: "Y-01", source: "4.webp", folder: "pieces" },
  { id: "Y-02", source: "23.png", folder: "pieces" },
  { id: "Y-03", source: "47.png", folder: "pieces" },
  { id: "Y-04", source: "48.png", folder: "pieces", crop: { left: 0.04 }, note: "possible carousel arrow" },
  { id: "Y-05", source: "49.png", folder: "pieces" },
  { id: "Y-06", source: "50.png", folder: "pieces" },
  { id: "Y-07", source: "45.webp", folder: "pieces", crop: { top: 0.21 }, note: "campaign text" },

  // Pendant trays (gallery only — a tray holds many pieces, so no single piece id)
  { id: "G-01", source: "28.webp", folder: "gallery", crop: { left: 0.04, bottom: 0.06 }, note: "arrow + dots" },
  { id: "G-02", source: "29.webp", folder: "gallery" },
  { id: "G-03", source: "30.webp", folder: "gallery" },
  { id: "G-04", source: "31.webp", folder: "gallery", crop: { right: 0.04 }, note: "carousel arrow right" },
  { id: "G-05", source: "32.webp", folder: "gallery", crop: { bottom: 0.06 }, note: "carousel dots" },
  { id: "G-06", source: "33.webp", folder: "gallery", crop: { bottom: 0.06 }, note: "carousel dots" },
  { id: "G-07", source: "34.webp", folder: "gallery" },
  { id: "G-08", source: "35.webp", folder: "gallery", crop: { bottom: 0.36 }, note: "drop bottom row (luxury-brand pendant)" },

  // Store and shop window (high resolution, used for hero and large effects)
  { id: "V-01", source: "57.jpg", folder: "store" },
  { id: "V-02", source: "58.jpg", folder: "store" },
  { id: "V-03", source: "59.jpg", folder: "store" },
  { id: "V-04", source: "60.jpg", folder: "store" },
  { id: "V-05", source: "61.jpg", folder: "store" },
  { id: "V-06", source: "18.webp", folder: "store", crop: { bottom: 0.42 }, note: "keep the sign only; discount poster sits below it" },
];

/** Longest output edge per folder. Never upscales beyond the source. */
export const maxWidth = {
  pieces: 1000,
  gallery: 1200,
  store: 2000,
};
