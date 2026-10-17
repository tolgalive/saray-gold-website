# Redesign Progress — "Night Window"

Read this first when resuming. Together with `git log` it says exactly where the work is.

- Branch: `approved-luxury-redesign` (never push without the user's request)
- Full brief: the user's stage prompt (summarised in CLAUDE.md "Current Phase" and docs/DESIGN_SYSTEM.md)
- Working rule: after each stage, stop, summarise in Turkish, wait for the user's "devam".

## Stages

| # | Stage | Status |
|---|---|---|
| 1 | Preparation + design system | Done |
| 2 | Layout (header, TR/EN, footer, mobile menu, contact buttons, page transitions, intro) + Home with motion and name necklace preview | Done |

> After stage 1 the user said "devam, finish the site, take initiative" — stages 2–6 run back to back without stopping (still one commit per stage).

## Stage 2 — done

- Libraries: gsap 3.15 (ScrollTrigger, SplitText), @gsap/react, lenis, @radix-ui/react-dialog, @phosphor-icons/react.
- `globals.css`: Night Window tokens, fluid type scale, CSS-only intro + hero "lights on", facade bars, reveal styles, light sheen, marquee, page-enter, reduced-motion fallbacks.
- Layout: `SiteHeader` (floating pill, TR · EN, WhatsApp), `MobileMenu` (Radix Dialog), `SiteFooter`, `FloatingContact` (phone bottom bar), `IntroOverlay`, `RevealObserver`, `SmoothScroll`, `template.tsx`.
- Home: `Hero`, `CollectionsWindow` (pinned horizontal on desktop), `StorySection` (1990), `NameNecklace` (Great Vibes, latin-ext), `ServicesSection` (marquee), `TrustStrip`, `VisitSection` (OpenStatus in Istanbul time).
- Data: `pieces.ts` (35 pieces), `gallery.ts`, categories with covers, rewritten TR/EN dictionaries.
- Bugs found and fixed while testing: ParallaxImage collapsed (relative vs absolute); `.sheen` overrode `absolute` (moved to `@layer components`); `template.tsx` animation with fill "both" broke GSAP pinning (now "backwards"); fonts lacked `latin-ext` (Turkish letters fell back).
- Note: the hero looks late on `next dev` (compile time); on the production build it is fully lit ~4s after a first visit (intro included).
| 3 | Collections, Category, Piece detail, Gallery | Done (commit "Stage 3") |

### Stage 3 notes
- Pages: `/collections` (zig-zag rows), `/collections/[category]` (masonry or ComingSoon), `/collections/[category]/[id]` (70 static piece pages), `/gallery` (Radix lightbox, arrows, focus return), restyled bilingual 404.
- Bugs fixed: IntersectionObserver treats a clip-path'ed / scaleX(0) element as not intersecting → curtain/line reveals now animate a ::before/::after cover; piece generateStaticParams only received { locale } → it now returns { category, id } itself.
- Browser-pane screenshots can look "late": the hidden pane does not composite frames, so CSS animations start at screenshot time. Check with document.getAnimations() instead.

## NEXT (resume here)
1. Stage 4: `/about`, `/contact`, `/privacy` pages (dictionary keys aboutPage/contactPage/privacyPage already exist), sitemap.ts for all routes (incl. 70 piece pages) with hreflang, robots, OG image `public/og/og.jpg` (1200x630 from V-01 + logo; referenced by lib/metadata.ts but NOT created yet).
2. Stage 5: motion polish + mobile performance.
3. Stage 6: finish-gate review, Lighthouse mobile, README "How to edit content".
4. Header nav links to /gallery, /about, /contact already exist → about/contact/privacy currently 404 until stage 4.
| 4 | About, Contact, Privacy, SEO (metadata, hreflang, sitemap, JSON-LD with telephone + geo) | Not started |
| 5 | Motion polish on all pages + mobile performance | Not started |
| 6 | Final check: finish-gate PASS/HOLD, Lighthouse mobile score, README "How to edit content" | Not started |

## Stage 1 — done

- Source photos copied into the repo: `assets-source/originals/` (50, committed) and `assets-source/excluded/` (11, gitignored — other brands' ads / legal risk).
- Language-switch bug: reproduced and fixed. Root cause: `[locale]` holds the root layout, so switching language is always a full page load; `next/link` first made a wasted RSC request, then fell back to a full reload — the click looked dead for seconds (worst on a cold dev server). Fix: plain `<a>` in `LanguageSwitcher.tsx`. Verified: 0 RSC requests, new page ready in ~230ms, both directions. Also fixed: the switcher's `aria-label` hid its visible text from screen readers; added `data-scroll-behavior="smooth"` to `<html>` (Next.js warning).
- Docs updated with owner-confirmed facts: BUSINESS_INFO.md, MISSING_INFORMATION.md, CLAUDE.md (concept, motion rule, client-side input rule, current phase). `business.ts` updated (new address, landline, coordinates, founding year, services, trust, payment, maps links).
- Bracelets category added to `categories.ts` (9 categories).
- Image pipeline: `npm run images` (`scripts/process-images.mjs` + `scripts/images.config.mjs`) → 49 WebP files in `public/images/{pieces,gallery,store}/` + `src/content/data/image-manifest.json` (size + blur placeholder). Crops remove Instagram UI marks, supplier names, campaign text, the luxury-brand pendant, and the discount poster.
- Temporary logo: Cinzel-based outlined SVG (`public/brand/`, `src/components/brand/logo-paths.ts`), favicon `src/app/icon.svg` + `apple-icon.png`. Old Next.js default favicon removed.
- Design system written: `docs/DESIGN_SYSTEM.md` (tokens, type, spacing, motion map, components, image map).
- New npm scripts: `images`, `preview` (production build + start).

## Next: stage 2

1. Install: `gsap @gsap/react lenis @radix-ui/react-dialog @phosphor-icons/react`.
2. Replace `globals.css` tokens with DESIGN_SYSTEM.md §3–5.
3. Build `Logo`, `SiteHeader` (+ `LanguageToggle` TR · EN), `MobileMenu`, `SiteFooter`, `FloatingContact`, `Button` family, motion primitives.
4. Create `src/content/data/pieces.ts` from the image map (DESIGN_SYSTEM.md §8).
5. Rebuild Home: intro, hero (V-05), collections window, 1990 story (V-06), name necklace preview (pick + test a Turkish-capable script font), services marquee, trust strip, visit + contact.
6. Rewrite TR/EN dictionaries for the new copy.
7. Stop checklist: lint, tsc, build; click everything on /tr and /en at 375px and 1280px; screenshots; update this file; commit.

## Decisions after stage 1

- Diamond Jewellery: the user said "decide yourself, we will correct later". Provisionally assigned 10 white-stone pieces: K-09 (cover), K-10, K-11, K-12, B-10, Y-01, Y-04, Y-05, Y-06, Y-07. Left out: Y-03 (coloured stones), Y-02 (fashion-style ring). In `pieces.ts` mark them `needsOwnerCheck: true`. Piece names never say "diamond" — only the category does.

## Open questions for the user

- Owner to verify the provisional Diamond Jewellery pieces.
- Google Business listing link (optional — directions already work via coordinates).
