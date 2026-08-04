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

- Framework: Next.js (App Router), to be initialised in a later phase — **not yet installed**.
- Language: TypeScript.
- Styling: a utility-first or component approach suited to a static/catalogue site (final choice recorded in PROJECT_PLAN.md).
- No database, no backend API, no authentication in v1. Product/business data lives in local structured files (e.g. JSON/TS) inside the repo.
- Static-first rendering — the site should be deployable as a static or near-static Next.js site.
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
- Product images will be added later **with the business owner's explicit permission**.
- Images may eventually be selected manually from the business owner's Instagram, but they must **never be automatically scraped, downloaded in bulk, or pulled programmatically** from Instagram, Facebook, or any third-party source.
- Until real photography is supplied, use clearly-labelled placeholders — never stock photos presented as if they were this shop's actual inventory.
- Do not use copyrighted images, third-party brand logos, or any unapproved media anywhere in the project.

## Security and Privacy Rules

- No online payment, shopping cart, shipping, customer accounts, authentication, database, or admin dashboard in v1.
- No collection of personal data through the site beyond what a visitor voluntarily sends via WhatsApp (which happens outside this codebase, in WhatsApp itself).
- No forms that submit personal data to this app/server in v1 (no newsletter sign-up, no contact-form backend) unless explicitly scoped later.
- Never commit secrets, API keys, or credentials to this repository.
- Do not scrape or bulk-download content from Instagram/Facebook/Yandex Maps — link to them instead.

## Design Direction

- Elegant, modern, premium — but trustworthy and restrained, appropriate for a real neighbourhood jewellery shop in Ankara, not a flashy template.
- Palette: warm white, charcoal, and **restrained** gold accents. Avoid heavy gold gradients or "casino gold" aesthetics.
- Strong mobile-first layout — most visitors will arrive on mobile via Instagram/WhatsApp links.
- Accessible typography and contrast (meet WCAG AA at minimum).
- Subtle animations only (e.g. gentle fades/transitions) — no flashy or distracting motion.
- Avoid visual clutter and generic "luxury template" clichés (e.g. overused serif-on-black-with-gold-foil clichés, stock diamond-sparkle GIFs).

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

**Phase 1: project setup and planning only.** Do not run `create-next-app`, install a framework, or write application code until the user explicitly approves moving to implementation. See [docs/PROJECT_PLAN.md](docs/PROJECT_PLAN.md) for the proposed stack and milestones, and [docs/MISSING_INFORMATION.md](docs/MISSING_INFORMATION.md) for open questions blocking later phases.
