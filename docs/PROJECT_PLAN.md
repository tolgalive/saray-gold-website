# Project Plan — Saray Gold & Diamond Website (v1)

This is a proposal for Phase 2 (implementation). Nothing here has been built yet — see [CLAUDE.md](../CLAUDE.md) for the current-phase restriction (planning only, no `create-next-app` yet).

## Recommended Technology Stack

- **Framework:** Next.js (App Router), TypeScript.
  - Reasoning: built-in i18n-friendly routing via route groups/segments (`/tr`, `/en`), excellent static generation for a catalogue site, strong SEO tooling (metadata API, sitemap, structured data), easy free/low-cost hosting (Vercel), and it's a marketable, portfolio-relevant skill.
- **Rendering mode:** Static Site Generation (SSG) for all pages — no server-side data fetching needed since content is local structured files, not a database.
- **Styling:** Tailwind CSS.
  - Reasoning: fast to keep a small, consistent design system (warm white / charcoal / gold-accent palette) without a heavy component library; easy to enforce spacing/typography scale for a premium-but-restrained look.
- **i18n mechanism:** Next.js App Router `[locale]` dynamic segment (`/tr/...`, `/en/...`) with a small hand-rolled dictionary loader — no need for a heavy i18n framework given only 2 languages and static content.
- **Data:** Local TypeScript/JSON files in the repo (no database). Content editing = editing a data file and redeploying.
- **Images:** Next.js `<Image>` component for optimization once real photos are supplied; placeholder components/illustrations until then.
- **Hosting/deployment:** Static export or Vercel deployment (decision point for later phase — both are compatible with this plan).
- **Linting/formatting:** ESLint + Prettier, TypeScript strict mode.

This stack choice is a recommendation, not final — confirm before Phase 2 begins.

## Complete Folder Structure (proposed, for Phase 2)

```
saray-gold-website/
├── CLAUDE.md
├── docs/
│   ├── BUSINESS_INFO.md
│   ├── PROJECT_SCOPE.md
│   ├── PROJECT_PLAN.md
│   └── MISSING_INFORMATION.md
├── public/
│   └── images/
│       ├── placeholders/         # generic labelled placeholders, no real product photos yet
│       └── products/             # real product photos, added later per PRODUCT IMAGE WORKFLOW below
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx                      # Home
│   │   │   ├── about/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── catalogue/
│   │   │   │   ├── page.tsx                  # category overview
│   │   │   │   └── [category]/page.tsx       # category detail
│   │   │   ├── privacy/page.tsx
│   │   │   └── terms/page.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── layout.tsx                        # root layout, redirects "/" -> "/tr"
│   ├── components/
│   │   ├── layout/          # Header, Footer, LanguageSwitcher, MobileNav
│   │   ├── ui/               # Button, Card, Section, Container (design-system primitives)
│   │   ├── catalogue/        # CategoryCard, ProductCard, CategoryGrid
│   │   └── whatsapp/         # WhatsAppButton (single source of truth for wa.me links)
│   ├── content/
│   │   ├── dictionaries/
│   │   │   ├── tr.json
│   │   │   └── en.json
│   │   └── data/
│   │       ├── business.ts   # mirrors docs/BUSINESS_INFO.md as typed data
│   │       └── categories.ts # the 7 confirmed categories + placeholder items
│   ├── lib/
│   │   ├── i18n.ts           # locale config, dictionary loader
│   │   └── whatsapp.ts       # helper to build wa.me links with localized prefilled text
│   └── types/
│       └── catalogue.ts      # Category, Product types
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Page Structure

| Route (TR / EN) | Purpose |
|---|---|
| `/` | Redirects to `/tr` (default locale) |
| `/tr`, `/en` | Home — brand intro, category highlights, WhatsApp CTA, location snippet |
| `/tr/hakkimizda`, `/en/about` | About — confirmed facts only |
| `/tr/iletisim`, `/en/contact` | Contact — address, map, hours, WhatsApp, social links |
| `/tr/katalog`, `/en/catalogue` | Category overview grid |
| `/tr/katalog/[kategori]`, `/en/catalogue/[category]` | Category detail with placeholder/real items |
| `/tr/gizlilik`, `/en/privacy` | Privacy notice |
| `/tr/kosullar`, `/en/terms` | Terms/disclaimer (minimal) |

(Exact localized slugs are a later decision — English slugs shown above as placeholders; could also keep slugs identical across locales for simplicity. Flag as a decision point in Phase 2.)

## Reusable Component Structure

- **Layout:** `Header` (logo, nav, language switcher, WhatsApp button), `Footer` (address, hours, social links, legal links), `LanguageSwitcher`.
- **UI primitives:** `Button`, `Section` (consistent vertical rhythm), `Container` (max-width + padding), `Heading`.
- **Catalogue:** `CategoryCard` (image/placeholder + name + short description + link), `CategoryGrid`, `ProductCard` (for when real products exist — image, name, short spec line, WhatsApp CTA), `PlaceholderBadge` ("Example item — details to be confirmed").
- **WhatsApp:** single `WhatsAppButton` component that all CTAs use, so the number and message-building logic exist in one place (`src/lib/whatsapp.ts`).

## Turkish–English Dictionary Structure

Flat, namespaced JSON per locale, e.g.:

```json
// src/content/dictionaries/en.json
{
  "nav": { "home": "Home", "about": "About", "catalogue": "Catalogue", "contact": "Contact" },
  "home": { "heroTitle": "...", "heroSubtitle": "...", "ctaWhatsapp": "Ask on WhatsApp" },
  "categories": { "gold": "Gold Jewellery", "diamond": "Diamond Jewellery", "..." },
  "contact": { "hoursLabel": "Opening Hours", "addressLabel": "Address" }
}
```

- Mirrored key structure in `tr.json`.
- A typed `getDictionary(locale)` loader in `src/lib/i18n.ts` ensures both files are kept structurally in sync (TypeScript type generated/asserted from one file, reused for the other) — a page should fail to compile if a key is missing in one language.
- Category/product **names and descriptions** live separately, in `content/data/categories.ts`, with `{ tr: string; en: string }` shape per field — not in the UI dictionary — since they're content data, not interface strings.

## Local Product Data Structure

Category-first, matching [PROJECT_SCOPE.md](PROJECT_SCOPE.md):

```ts
// src/types/catalogue.ts
type LocalizedText = { tr: string; en: string };

type Category = {
  slug: string;               // "gold-jewellery"
  name: LocalizedText;
  description: LocalizedText;
  image?: string;              // path under public/images, optional until supplied
  items: Product[];
};

type Product = {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  image?: string;
  isPlaceholder: boolean;      // true until business confirms this is a real listed product
  // Deliberately NO price/purity/weight/certification fields populated
  // until confirmed by the business owner — fields can be added when that data exists.
};
```

- `isPlaceholder: true` items render with a visible "Example — details to be confirmed" label; this flag is removed once the business confirms real data.
- This structure lets Phase 3+ add real products by editing `categories.ts` (or splitting into per-category files) — no schema/rebuild needed.

## Product Image Workflow

1. Business owner selects/approves specific photos (e.g. from their own Instagram) — manually, one by one. **No automated scraping or bulk download**, per [CLAUDE.md](../CLAUDE.md).
2. Approved images are manually saved into `public/images/products/<category>/`, named descriptively (e.g. `wedding-band-01.jpg`).
3. The corresponding `Product` entry in `categories.ts` gets its `image` field set to that path, and `isPlaceholder` set to `false` once other fields (name, description) are also confirmed.
4. Until then, category pages render a neutral placeholder graphic/pattern (not a stock photo) with the "Example item" label, generated locally rather than sourced from a third party — avoiding any copyright/licensing risk noted in CLAUDE.md.

## SEO Structure

- Next.js Metadata API per route: localized `title`, `description`, canonical URL, `hreflang` alternates (`tr`/`en`) on every page.
- `LocalBusiness` (or `JewelryStore`) JSON-LD structured data on the Home/Contact pages, populated only from confirmed data in `BUSINESS_INFO.md` (name, address, hours, phone if/when confirmed, url, sameAs: Instagram/Facebook).
- `sitemap.ts` and `robots.ts` generated to include both locale trees.
- Descriptive, human-readable slugs per locale (see Page Structure table).
- Image `alt` text required on every image, including placeholders (e.g. "Example gold ring — image to be confirmed").

## Accessibility Requirements

- WCAG AA color contrast for all text, including gold-accent text on warm-white backgrounds (verify accent gold isn't used for body text on light backgrounds where contrast would fail).
- Semantic HTML landmarks (`header`, `nav`, `main`, `footer`) and heading hierarchy (one `h1` per page).
- All interactive elements (language switcher, WhatsApp buttons, nav) keyboard-operable with visible focus states.
- `alt` text on all images, including placeholders.
- `lang` attribute set correctly per route (`lang="tr"` / `lang="en"`).
- Touch targets sized appropriately for mobile (WhatsApp CTA, nav items).

## Mobile-First Design Strategy

- Design and build for 360–430px width first (most traffic expected via Instagram/WhatsApp mobile links), then scale up to tablet/desktop breakpoints.
- Sticky or easily-reachable WhatsApp CTA on mobile (e.g. persistent bottom bar or floating button).
- Collapsible/hamburger navigation on mobile; full nav + language switcher visible on desktop.
- Category grids reflow from multi-column (desktop) to single/double column (mobile).
- Test real device widths, not just browser resize, before considering a milestone done (per CLAUDE.md quality checks).

## Development Milestones (proposed for Phase 2+)

1. **Phase 2 — Scaffold:** `create-next-app` with TypeScript + Tailwind, i18n routing skeleton, dictionary loader, base layout (Header/Footer/LanguageSwitcher) with confirmed business data wired in.
2. **Phase 3 — Static pages:** Home, About, Contact (with map link, hours, WhatsApp) in both locales.
3. **Phase 4 — Catalogue:** Category overview + category detail pages using placeholder items, WhatsApp CTA wired per category.
4. **Phase 5 — SEO & accessibility pass:** metadata, structured data, sitemap/robots, contrast/keyboard/alt-text audit.
5. **Phase 6 — Real content integration:** swap in real product entries/images as the business owner supplies them (no rebuild required, per data structure above).
6. **Phase 7 — Deployment:** connect hosting, custom domain, final QA on real devices.

## Testing and Deployment Process

- **Local testing:** `npm run dev`, manually verify both locales render identically in structure; resize to mobile/tablet/desktop.
- **Linting/type-checking:** `npm run lint` and `tsc --noEmit` before considering any milestone complete.
- **Content QA:** every new page checked against CLAUDE.md's "no invented facts" rule before merging.
- **Deployment target:** Vercel (or static export to any static host) — decision confirmed at Phase 2 kickoff, not before.
- **Pre-launch checklist:** both locales complete, WhatsApp links tested on a real phone, map link verified, social links verified, no console errors, Lighthouse pass on performance/accessibility/SEO.
