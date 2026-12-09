# Saray Gold & Diamond — Website

Bilingual (Turkish / English) catalogue and local-business website for **Saray Gold & Diamond** (Saray Kuyumculuk Ankara), Çankaya, Ankara. Design concept: **"Night Window"** — the site feels like arriving at the real shop at dusk. Full design system: [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md). Project rules: [CLAUDE.md](CLAUDE.md). Work log: [docs/REDESIGN_PROGRESS.md](docs/REDESIGN_PROGRESS.md).

No cart, no payment, no database, no forms, no analytics: every enquiry goes to WhatsApp or the phone.

## Commands

```bash
npm install        # once
npm run dev        # development (http://localhost:3000) — slow on first visit of each page
npm run preview    # static build + local Cloudflare server (http://localhost:8787): real speed, redirects and 404s
npm run build      # static export to out/ only
npm run deploy     # build + upload to Cloudflare (needs: npx wrangler login, once)
npm run lint       # ESLint
npx tsc --noEmit   # TypeScript check
npm run images     # re-process photos (see "Photos" below)
```

Set `NEXT_PUBLIC_SITE_URL` in `.env.production` (committed; it is not a secret), e.g. `NEXT_PUBLIC_SITE_URL=https://example.com`: canonical links, Open Graph and the sitemap use it. The build warns while it is missing.

## Deployment (Cloudflare)

The site is a **static export** (`output: "export"`): `npm run build` writes plain HTML/CSS/JS to `out/`, and Cloudflare serves it (Workers static assets, free plan; commercial use allowed). No server code runs.

- Config: `wrangler.jsonc` (assets from `out/`; unknown paths get the nearest `404.html` with a 404 status).
- `public/_redirects`: `/` → `/tr` (replaces `proxy.ts`, which a static site cannot run).
- `public/_headers`: long cache for hashed `/_next/static/*` files, basic security headers.
- `scripts/postbuild.mjs`: copies the branded 404 to the root and flattens Next's segment prefetch files (the export writes them nested, the router requests flat names).
- Branded 404: `app/[locale]/404/page.tsx` → `/tr/404.html`, `/en/404.html` (noindex).
- Images are served as-is (`images.unoptimized`): they are already resized WebP files from `npm run images`.
- Deploy: `npm run deploy` (first time: `npx wrangler login`). The custom domain is attached in the Cloudflare dashboard (Workers & Pages → saray-gold-website → Settings → Domains & Routes).
- Live site: **https://saraykuyumcu.com** (also www.saraykuyumcu.com). Domain registered at Cloudflare Registrar (auto-renew on, renews every December). The site URL for canonical/OG/sitemap is in `.env.production`.
- The old Vercel preview project was deleted on 2026-12-09.

## Pages

| Route | Page |
|---|---|
| `/` | Redirects to `/tr` |
| `/tr`, `/en` | Home: intro, lit window hero, collections window, 1990 story, name necklace preview, services, trust, visit |
| `/{tr,en}/collections` | All 9 collections |
| `/{tr,en}/collections/{category}` | One collection (or "photos coming soon") |
| `/{tr,en}/collections/{category}/{id}` | One piece, e.g. `/tr/collections/necklaces/K-03` — shareable link |
| `/{tr,en}/gallery` | The Window (Vitrin): store photos with a lightbox |
| `/{tr,en}/about`, `/contact`, `/privacy` | About, contact, privacy notice |

## How to edit content

### Texts (Turkish and English)

All interface text is in two files with the **same keys**:

- `src/content/dictionaries/tr.json`
- `src/content/dictionaries/en.json`

Change the sentence in both files. If a key exists in one file but not the other, `npx tsc --noEmit` fails — that is intended.

### Business information

`src/content/data/business.ts` — address, phone numbers, WhatsApp number, opening hours, coordinates, social links, founding year, services, trust points, payment methods. Keep `docs/BUSINESS_INFO.md` in sync.

- **WhatsApp number:** change `whatsapp.displayNumber` and `whatsapp.internationalNumber` (international format, no `+`, no spaces, e.g. `905365642890`). Every WhatsApp button uses it.
- **Phone:** `phone.landline` (the "Call" buttons) and `phone.mobile`.
- **Opening hours:** `hours`. The "open now / closed now" line updates itself (Istanbul time).
- **Google Business link:** fill in `maps.googleListing` when available.

### Photos

1. Put the original photo in `assets-source/originals/` (e.g. `64.jpg`).
2. Add an entry to `scripts/images.config.mjs`: an `id`, the `source` file name, the `folder` (`pieces`, `gallery` or `store`) and an optional `crop` (fractions trimmed from each edge, used to remove Instagram arrows, logos or text).
3. Run `npm run images`. This writes the WebP file to `public/images/…`, updates `src/content/data/image-manifest.json` (size + blur placeholder) and regenerates the social share image `public/og/og.jpg`.

Never put other brands' ads or photos with visible luxury-brand logos on the site (see CLAUDE.md). The whole `assets-source/` folder is gitignored on purpose: the repository is public, and only the processed photos in `public/images/` are published.

### Pieces (products)

`src/content/data/pieces.ts` — one line per piece:

```ts
{ id: "K-13", categories: ["necklaces"], name: { tr: "…", en: "…" }, isPlaceholder: false },
```

- `id` is the code customers quote on WhatsApp and must match the photo id from `images.config.mjs`.
- The **first** category is the piece's home (its URL); others list it too.
- Names describe only what is visible. Do not add karat, weight, stone type or price unless the owner confirms it. `price` exists in the type for a future cart but is never displayed.
- To remove a piece, delete its line (and optionally its photo entry).
- `needsOwnerCheck: true` marks provisional Diamond Jewellery placements.

### Collections

`src/content/data/categories.ts` — name, description and `coverId` (the piece photo that represents the collection). Without `coverId` the collection shows the "photos coming soon" state.

### Logo

Temporary wordmark generated from the Cinzel typeface: `src/components/brand/logo-paths.ts` (used by `Logo.tsx`), `public/brand/*.svg`, favicon `src/app/icon.svg` and `src/app/apple-icon.png`. Replace these when the real logo exists.

## Folder structure

```
assets-source/        original photos (local only, gitignored)
scripts/              image pipeline (npm run images)
public/brand, images, og
src/app/[locale]/     pages (the [locale] layout is the root layout)
src/components/       brand, layout, home, catalogue, contact, motion, ui
src/content/          dictionaries (tr/en) and data (business, categories, pieces, gallery)
src/lib/              i18n, routes, whatsapp, metadata, structured data, images, gsap
docs/                 business info, design system, progress, open questions
```

## Technical notes

- Next.js 16 (App Router), Tailwind CSS v4, GSAP (ScrollTrigger, SplitText), Lenis, Radix Dialog, Phosphor icons.
- Language links between `/tr` and `/en` must be plain `<a>` tags, not `next/link` — see `LanguageToggle.tsx`.
- Most animations are CSS (`src/app/globals.css`) and switch off with "reduce motion".
