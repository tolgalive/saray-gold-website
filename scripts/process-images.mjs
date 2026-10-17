/**
 * Turns the owner's source photos into web-ready WebP files and writes a
 * manifest (size + blur placeholder) the site reads at build time.
 *
 *   npm run images
 *
 * Input:  assets-source/originals/<source>
 * Output: public/images/<folder>/<id>.webp
 *         src/content/data/image-manifest.json
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { images, maxWidth } from "./images.config.mjs";

const root = path.resolve(import.meta.dirname, "..");
const sourceDir = path.join(root, "assets-source", "originals");
const publicDir = path.join(root, "public", "images");
const manifestPath = path.join(root, "src", "content", "data", "image-manifest.json");

const manifest = {};

for (const entry of images) {
  const input = sharp(path.join(sourceDir, entry.source));
  const { width, height } = await input.metadata();

  const crop = entry.crop ?? {};
  const left = Math.round(width * (crop.left ?? 0));
  const top = Math.round(height * (crop.top ?? 0));
  const extractWidth = width - left - Math.round(width * (crop.right ?? 0));
  const extractHeight = height - top - Math.round(height * (crop.bottom ?? 0));

  const cropped = sharp(path.join(sourceDir, entry.source)).extract({
    left,
    top,
    width: extractWidth,
    height: extractHeight,
  });

  const outDir = path.join(publicDir, entry.folder);
  await mkdir(outDir, { recursive: true });

  const limit = maxWidth[entry.folder];
  const { data, info } = await cropped
    .resize({ width: limit, height: limit, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true });
  await writeFile(path.join(outDir, `${entry.id}.webp`), data);

  const blur = await sharp(data).resize({ width: 16 }).webp({ quality: 40 }).toBuffer();

  manifest[entry.id] = {
    src: `/images/${entry.folder}/${entry.id}.webp`,
    width: info.width,
    height: info.height,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  console.log(`${entry.id.padEnd(5)} ${entry.source.padEnd(8)} -> ${info.width}x${info.height}  ${(data.length / 1024).toFixed(0)} KB`);
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`\n${images.length} images written. Manifest: ${path.relative(root, manifestPath)}`);

// Social share image (Open Graph, 1200x630): the shop window, darkened on the
// left, with the stacked logo. Referenced by src/lib/metadata.ts.
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const ogDir = path.join(root, "public", "og");
await mkdir(ogDir, { recursive: true });
const shade = Buffer.from(
  `<svg width="${OG_WIDTH}" height="${OG_HEIGHT}"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#0e0d0b" stop-opacity="0.96"/><stop offset="0.5" stop-color="#0e0d0b" stop-opacity="0.78"/><stop offset="1" stop-color="#0e0d0b" stop-opacity="0.15"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`
);
const logo = await sharp(path.join(root, "public", "brand", "logo-stacked.svg"), { density: 300 })
  .resize({ width: 420 })
  .png()
  .toBuffer();
const logoMeta = await sharp(logo).metadata();
await sharp(path.join(publicDir, "store", "V-01.webp"))
  .resize(OG_WIDTH, OG_HEIGHT, { fit: "cover", position: "centre" })
  .composite([
    { input: shade },
    { input: logo, left: 110, top: Math.round((OG_HEIGHT - logoMeta.height) / 2) },
  ])
  .jpeg({ quality: 84 })
  .toFile(path.join(ogDir, "og.jpg"));
console.log("Open Graph image: public/og/og.jpg");
