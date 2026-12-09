// Runs after `next build` (static export to /out).
// 1. Replaces Next's unstyled root 404.html with the branded Turkish one, so
//    paths outside /tr and /en (e.g. /fr) also get the site's 404 page.
// 2. Flattens segment prefetch files. The export writes them nested
//    (tr/__next.$d$locale/__PAGE__.txt) but the client router requests a flat
//    name (tr/__next.$d$locale.__PAGE__.txt). Without a flat copy every link
//    prefetch 404s and the router falls back to a slower full-page payload.
// 3. Warns when the build has no public site URL (canonical links, sitemap
//    and Open Graph would point to localhost).
import { copyFileSync, existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = fileURLToPath(new URL("../out/", import.meta.url));

// 1. Root 404
const branded = join(outDir, "tr", "404.html");
if (!existsSync(branded)) {
  console.error("postbuild: out/tr/404.html is missing — was the static export built?");
  process.exit(1);
}
copyFileSync(branded, join(outDir, "404.html"));
console.log("postbuild: out/404.html <- out/tr/404.html");

// 2. Flat segment prefetch files
let flattened = 0;

function filesIn(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesIn(path) : [path];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      // __next.$d$locale/collections/__PAGE__.txt -> __next.$d$locale.collections.__PAGE__.txt
      for (const file of filesIn(path)) {
        const flatName = relative(dir, file).split(sep).join(".");
        copyFileSync(file, join(dir, flatName));
        flattened += 1;
      }
    } else {
      walk(path);
    }
  }
}
walk(outDir);
console.log(`postbuild: ${flattened} segment prefetch files flattened`);

// 3. Site URL check
const robots = readFileSync(join(outDir, "robots.txt"), "utf8");
if (robots.includes("localhost")) {
  console.warn(
    "postbuild: WARNING — NEXT_PUBLIC_SITE_URL is not set; sitemap and canonical links point to localhost.\n" +
      "           Set it in .env.production (e.g. NEXT_PUBLIC_SITE_URL=https://example.com) before deploying."
  );
}
