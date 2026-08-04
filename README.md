# Saray Gold & Diamond — Website

Bilingual (Turkish/English) catalogue and local-business website for **Saray Gold & Diamond** (Saray Kuyumculuk Ankara), a jewellery shop in Çankaya, Ankara.

This is Phase 2 of the project: application foundation + first working homepage. See [CLAUDE.md](CLAUDE.md) and [docs/](docs/) for full project rules, scope, and plan.

## Installation

```bash
npm install
```

Requires Node.js 20+ (built and tested with Node 24).

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to [http://localhost:3000/tr](http://localhost:3000/tr) (Turkish, the default locale). English is at [http://localhost:3000/en](http://localhost:3000/en).

## Production build

```bash
npm run build
npm run start
```

Other checks:

```bash
npm run lint      # ESLint
npx tsc --noEmit  # TypeScript, no build output
```

## Folder structure

```
src/
├── proxy.ts                     # Redirects "/" -> "/tr" (Next's proxy/middleware file)
├── app/
│   ├── globals.css              # Design tokens (warm white / charcoal / gold) + Tailwind
│   ├── sitemap.ts                # /sitemap.xml — lists /tr and /en
│   ├── robots.ts                 # /robots.txt
│   └── [locale]/                 # Root layout lives here — see "Bilingual routing" below
│       ├── layout.tsx            # <html>/<body>, fonts, Header, Footer, floating WhatsApp button
│       ├── page.tsx               # Homepage (hero, collections, categories, hours, contact...)
│       ├── not-found.tsx          # Bilingual 404 (invalid locale or unknown page)
│       └── [...rest]/page.tsx     # Catch-all so any unmatched path renders the bilingual 404
├── components/
│   ├── layout/                   # Header, Footer, MobileMenu, LanguageSwitcher
│   ├── ui/                       # Button, Container, Section/SectionHeading
│   ├── whatsapp/                 # WhatsAppButton, WhatsAppFloatingButton, ChatIcon
│   ├── catalogue/                # CategoryCard/Grid, ProductCard, PlaceholderGraphic/Badge, PriceNotice
│   └── home/                     # Homepage sections (Hero, FeaturedCollections, VisitUs, ...)
├── content/
│   ├── dictionaries/
│   │   ├── tr.json                # All Turkish UI text
│   │   └── en.json                # All English UI text (same key structure as tr.json)
│   └── data/
│       ├── business.ts            # Confirmed business info (name, address, hours, WhatsApp, social)
│       ├── categories.ts          # The 8 confirmed product categories
│       ├── featured-products.ts   # Homepage placeholder product cards
│       └── navigation.ts          # Nav item keys + anchor hrefs
├── lib/
│   ├── i18n.ts                    # locale list, dictionary loader, locale validation
│   ├── whatsapp.ts                # Builds wa.me URLs + prefilled messages
│   └── structured-data.ts         # LocalBusiness (JewelryStore) JSON-LD, confirmed fields only
└── types/
    └── catalogue.ts               # Category / Product / LocalizedText types

docs/                              # Planning docs (Phase 1) — business info, scope, plan, open questions
```

## Bilingual routing

- Turkish is the default locale: `/tr`. English is at `/en`.
- `/` redirects to `/tr` via `src/proxy.ts`.
- Any other locale (e.g. `/fr`) or unknown path renders the bilingual not-found page — see `src/app/[locale]/not-found.tsx`.
- The `[locale]` segment layout (`src/app/[locale]/layout.tsx`) is the app's **root layout** (it renders `<html>`/`<body>`) — this is the pattern Next.js recommends for i18n, so there is no separate top-level `app/layout.tsx`.

## Editing language content (Turkish / English text)

All UI strings live in the dictionaries — never hardcoded in components:

- Turkish: [`src/content/dictionaries/tr.json`](src/content/dictionaries/tr.json)
- English: [`src/content/dictionaries/en.json`](src/content/dictionaries/en.json)

Both files must have the **same keys** — `src/lib/i18n.ts` type-checks `tr.json` against the shape of `en.json` at compile time (`npx tsc --noEmit` will fail if a key is missing).

Category and product **names/descriptions** are not in the dictionaries — they're bilingual fields (`{ tr, en }`) directly in `src/content/data/categories.ts` and `featured-products.ts`, since they're content data rather than interface text.

## Editing business information

Edit [`src/content/data/business.ts`](src/content/data/business.ts) — name, address, opening hours, WhatsApp number, and social links all come from this one file, which mirrors [`docs/BUSINESS_INFO.md`](docs/BUSINESS_INFO.md). Keep both in sync if anything changes. Do not add unconfirmed fields (phone landline, email) — see [`docs/MISSING_INFORMATION.md`](docs/MISSING_INFORMATION.md).

## Replacing products and images

Real products are added incrementally — no rebuild required:

1. Open [`src/content/data/featured-products.ts`](src/content/data/featured-products.ts) or [`categories.ts`](src/content/data/categories.ts).
2. For a confirmed real product, fill in the real `name`/`description` (both `tr` and `en`) and set `isPlaceholder: false`.
3. Once the business owner approves a specific photo, save it manually under `public/images/products/<category>/` (create the folder) with a descriptive filename — **never** scrape or bulk-download from Instagram/Facebook.
4. Set the product's `image` field to that path. Until an `image` is set, the card automatically falls back to the neutral local `PlaceholderGraphic` (`src/components/catalogue/PlaceholderGraphic.tsx`) — no code changes needed.
5. Do not add `price`, karat, weight, gemstone, or certification fields unless that information has been explicitly confirmed by the business owner (see `docs/MISSING_INFORMATION.md`). The site never displays a price — every product/category CTA opens WhatsApp with the message "Güncel fiyat için WhatsApp'tan iletişime geçin." / "Contact us on WhatsApp for the current price."

## Editing the WhatsApp number

Change `whatsapp.displayNumber` and `whatsapp.internationalNumber` in [`src/content/data/business.ts`](src/content/data/business.ts). `internationalNumber` must stay in international format with **no `+` and no spaces** (e.g. `905365642890`) — it's used directly in the `wa.me` URL built by [`src/lib/whatsapp.ts`](src/lib/whatsapp.ts). Every WhatsApp button on the site (header, floating button, category cards, contact section) goes through this one helper, so changing the number here updates it everywhere.

## What's intentionally not built yet (Phase 2 scope)

Shopping cart, online payment, shipping, authentication, database, admin panel, analytics, a contact-form backend, and Instagram scraping/syncing are all out of scope — see [CLAUDE.md](CLAUDE.md) "First-Version Restrictions" and [docs/PROJECT_SCOPE.md](docs/PROJECT_SCOPE.md).
