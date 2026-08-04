# Project Scope — Saray Gold & Diamond Website (v1)

## Project Objectives

1. Give Saray Gold & Diamond a professional, trustworthy bilingual (TR/EN) web presence.
2. Present the shop's category range (gold, diamond, investment gold, earrings, necklaces, rings, wedding bands) clearly, without inventing specific products.
3. Make it effortless for a visitor to find the shop (address, map link, hours) and contact it (WhatsApp).
4. Be structured so real product data and photography can be dropped in later without any redesign or rebuild (see "Adding real products later" in [PROJECT_PLAN.md](PROJECT_PLAN.md)).
5. Avoid scope creep: no commerce, accounts, or backend systems in v1.

## Included Pages

All pages exist in both `/tr` and `/en`:

- **Home** — brand introduction, category highlights, WhatsApp CTA, location summary.
- **Category / Catalogue overview** — lists the confirmed categories (gold jewellery, diamond jewellery, investment gold & bullion, earrings, necklaces, rings, wedding bands).
- **Category detail pages** — one per category, showing placeholder/example items until real products are supplied, each with a WhatsApp enquiry link.
- **About** — shop description using only confirmed facts (name, location, categories); no invented history until provided.
- **Contact / Visit Us** — address, map embed/link (Yandex Maps), opening hours, WhatsApp button, Instagram/Facebook links.
- **Legal pages** — minimal Privacy Notice and (if applicable) Terms/Disclaimer, scoped to "no data collection beyond WhatsApp redirect."

## Included Features

- Bilingual routing with a visible, always-accessible language switcher (TR default, EN available).
- WhatsApp click-to-chat buttons throughout (header/footer/category pages/product cards).
- Static category and (future) product data driven from local structured files.
- Responsive, mobile-first layout.
- Basic on-page SEO (titles, meta descriptions, hreflang for TR/EN, structured data for LocalBusiness).
- Map link/embed to the confirmed Yandex Maps listing.
- Social links to Instagram and Facebook (outbound links only).

## Excluded Features (v1)

- Online payment or checkout.
- Shopping cart.
- Shipping/delivery.
- Customer accounts or authentication/login.
- Database or CMS backend.
- Admin dashboard.
- Automated scraping or syncing of Instagram/Facebook content.
- Real-time gold price feeds, price calculators, or converters.
- Customer reviews/testimonials system (unless supplied as static confirmed content later).
- On-site contact forms that store/submit personal data (WhatsApp is the only contact channel).

## Turkish and English Language Requirements

- Turkish is the default locale (`/tr`); English is secondary (`/en`), reachable via a visible switcher on every page.
- Every page and every piece of UI copy must exist in both languages — no partially-translated pages.
- All strings live in a translation dictionary, not hardcoded per-page, so both locales stay consistent as content changes.
- URLs, metadata (title/description), and structured data must also be localized per route.
- Category names and category descriptions are localized; product-level data (once added) will follow the same TR/EN structure.

## Product Catalogue Structure

Until real products are supplied, the catalogue is **category-first**:

- 7 confirmed categories act as the primary structure: Gold jewellery, Diamond jewellery, Investment gold & bullion, Earrings, Necklaces, Rings, Wedding bands.
- Each category page shows clearly-labelled placeholder items (e.g. "Example item — details to be confirmed") rather than fabricated specific products.
- No fabricated product codes, prices, weights, purities, or certifications appear anywhere.
- The data structure (see PROJECT_PLAN.md) is designed so that when real products arrive, they slot into the existing category structure without a schema rebuild.

## WhatsApp Enquiry Flow

- Every category/product card and key page (home, contact) includes a "Ask on WhatsApp" call-to-action.
- The CTA opens `https://wa.me/905365642890` (using the confirmed WhatsApp number) — optionally pre-filled with a short, localized message such as "Hello, I'm interested in [category name]" via the `wa.me` `text` query parameter.
- No enquiry data is stored, logged, or processed by the website itself — WhatsApp handles the entire conversation outside the site.
- This is the sole conversion/contact mechanism in v1; no email form, no callback request form.
