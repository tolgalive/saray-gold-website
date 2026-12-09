# Saray Gold & Diamond — Website Project

Codebase and project instructions for Claude Code when working in this repository.

## Project Goal

Build a bilingual (Turkish/English) catalogue and local-business website for **Saray Gold & Diamond** (local name: Saray Kuyumculuk Ankara), a jewellery shop in Ankara, Türkiye.

Version 1 is a marketing/catalogue site, not e-commerce. Its job is to:
- Present the shop, its categories of gold and diamond jewellery, and its location professionally online.
- Let visitors browse product categories with placeholder/example content until real products are supplied.
- Convert visitors into WhatsApp enquiries — WhatsApp is the only contact/transaction channel in v1.

See [docs/PROJECT_SCOPE.md](docs/PROJECT_SCOPE.md) for objectives/pages/features and [docs/PROJECT_PLAN.md](docs/PROJECT_PLAN.md) for the technical plan.

## Technology Requirements

- Framework: Next.js 16 (App Router, Turbopack) — installed. This Next.js version has breaking changes vs. older docs (e.g. `middleware` is now `proxy.ts`, `params` are Promises); check `node_modules/next/dist/docs/` before using an unfamiliar API.
- Language: TypeScript.
- Styling: Tailwind CSS v4 (CSS-first config in `src/app/globals.css`, no tailwind.config file).
- Motion: GSAP (ScrollTrigger, SplitText) + Lenis. See `docs/DESIGN_SYSTEM.md`.
- `[locale]` holds the root layout. Never link between locales with `next/link` — use a plain `<a>` (see `LanguageSwitcher.tsx` for why).
- No database, no backend API, no authentication in v1. Product/business data lives in local structured files (e.g. JSON/TS) inside the repo.
- Static export (`output: "export"`), hosted on Cloudflare (see README "Deployment"). No server features: no `proxy.ts`, route handlers that read the request, next.config redirects/headers, or Next image optimization. Every dynamic route needs `generateStaticParams` + `dynamicParams = false`.
- All code, comments, identifiers, filenames, and commit messages: **English only**, regardless of the site's bilingual content.

## Bilingual Routing Rules

- Turkish is the **default language**. English is available via a visible language switcher.
- Turkish routes: `/tr/...`
- English routes: `/en/...`
- Every page must exist in both locales with equivalent content — no English-only or Turkish-only pages.
- Do not hardcode UI strings inline; use a dictionary/translation structure (see PROJECT_PLAN.md) so both locales stay in sync.
- A root route (`/`) should redirect to the default locale (`/tr`) unless otherwise decided.

## Product and Image Rules

- Real product names, codes, specifications, and prices **will be added later** — do not invent them now.
- Never infer or fabricate gold purity, weight, gemstone type, price, certification, or stock availability from a photograph or from category names.
- The owner's own photos (selected manually from his Instagram and supplied by Tolga) are approved. Originals live in `assets-source/originals/`; processed web versions in `public/images/`. `assets-source/excluded/` holds other brands' ads and legally risky images — never publish them (the whole `assets-source/` folder is gitignored and kept only on Tolga's computer, because the repository is public).
- Images must **never be automatically scraped, downloaded in bulk, or pulled programmatically** from Instagram, Facebook, or any third-party source.
- Categories without approved photos show a "photos coming soon, ask on WhatsApp" state — never stock photos presented as this shop's inventory.
- Do not use other brands' ads, third-party brand logos, or designs that imitate luxury brands (e.g. visible BVLGARI/Versace marks, Cartier-style bangles).

## Security and Privacy Rules

- No online payment, shopping cart, shipping, customer accounts, authentication, database, or admin dashboard in v1.
- No collection of personal data through the site beyond what a visitor voluntarily sends via WhatsApp (which happens outside this codebase, in WhatsApp itself).
- No forms that submit personal data to this app/server in v1 (no newsletter sign-up, no contact-form backend) unless explicitly scoped later.
- Client-side-only inputs are allowed when nothing is stored or sent anywhere except a WhatsApp link the visitor chooses to open (e.g. the name necklace preview).
- Never commit secrets, API keys, or credentials to this repository.
- Do not scrape or bulk-download content from Instagram/Facebook/Yandex Maps — link to them instead.

## Design Direction

- Concept: **"Night Window" (Gece Vitrini)** — the site feels like arriving at the real shop at dusk: black glass, the gold SARAY sign, the lit window full of gold. Full system in [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).
- Palette: deep warm black/charcoal, warm ivory, and gold used as light, not as fill. Avoid heavy gold gradients or "casino gold" aesthetics (the only metal gradient allowed is the contained name-necklace plate).
- Strong mobile-first layout — most visitors will arrive on mobile via Instagram/WhatsApp links.
- Accessible typography and contrast (meet WCAG AA at minimum).
- Motion: rich but elegant (award-site level) — sign-lighting intro, light sheen signature, masked text reveals, pinned horizontal collections window. Fast on mobile, animate only transform/opacity/clip-path, no custom cursor, everything off under prefers-reduced-motion except simple fades.
- Avoid generic template clichés: no stock photos, no equal-weight card grids, no gold-foil textures, no diamond-sparkle GIFs.

## Quality Checks

Before considering any implementation phase "done":
- Both `/tr` and `/en` versions of every page render and are content-equivalent.
- No invented business facts (history, certifications, guarantees, prices, services) appear anywhere in copy or data files.
- No product image is used without explicit confirmation it was approved by the business owner.
- Mobile layout (360–430px width) checked, not just desktop.
- Accessibility basics checked: color contrast, alt text (even for placeholders), keyboard navigation.
- No secrets, API keys, or scraping logic present in the codebase.

## First-Version Restrictions

Explicitly **out of scope** for v1 (do not build even if it seems easy):
- Shopping cart, checkout, or any online payment.
- Shipping/delivery logic.
- Customer accounts or authentication.
- Database or CMS backend.
- Admin dashboard.
- Automated Instagram/Facebook scraping or syncing.
- Real-time gold price feeds or pricing calculators (unless explicitly requested later).

## Current Phase

**Redesign ("Night Window"), branch `approved-luxury-redesign`.** Work happens in 6 stages; after each stage stop and wait for the user's "devam". Current status, next step, and open questions are always in [docs/REDESIGN_PROGRESS.md](docs/REDESIGN_PROGRESS.md) — read it first when resuming. Open business questions: [docs/MISSING_INFORMATION.md](docs/MISSING_INFORMATION.md).

Test real behaviour with the static build on a local Cloudflare server (`npm run preview`, http://localhost:8787): on a cold `next dev` server every route compiles on first visit, so clicks can look dead for seconds.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
