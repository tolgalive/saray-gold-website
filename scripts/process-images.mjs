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
