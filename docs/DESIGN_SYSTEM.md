# Design System — "Night Window" (Gece Vitrini)

The site feels like arriving at the real shop at dusk: black glass, the gold SARAY sign, the lit window full of gold. Every token and effect below serves that idea. Reference photos: `public/images/store/V-06.webp` (the sign) and `V-05.webp` (the lit window).

## 1. Principles

1. **Built from the real storefront.** Black glass → dark surfaces. Brass letters → gold used as *light*, never as a fill or gradient. The facade's **vertical gold bars of different lengths** are the site's one structural motif (hero, section openings, dividers) — not generic hairline rules.
2. **One bold moment per page, quiet everywhere else.** On Home: the sign lighting up + the window "turning on". The name necklace preview is the interactive highlight. Other sections use calmer, purposeful motion.
3. **The light sheen is the signature.** A thin reflection sliding across gold — logo, gold bars, primary buttons, photos when they enter the viewport. The same curve and speed everywhere so it reads as one language.
4. **Photos stay honest.** Most source photos are ~800px wide: never shown larger than their real size, never zoomed past 1.05. Large/cinematic effects only use the high-resolution window photos (V-01…V-05).
5. **Mobile is the main stage.** Most visitors come from Instagram/WhatsApp links on a phone: effects are lighter on touch devices, contact actions stay one thumb away.

## 2. Skill overrides (CLAUDE.md and the brief win over skill defaults)

| Skill default | Our decision | Why |
|---|---|---|
| high-end-visual-design: exaggerated squircle radii, double-bezel rounded cards | Architectural edges: photos and panels 2px radius; only buttons are pills | The storefront is rectilinear (glass, straight brass bars) |
| high-end-visual-design: glass pill nav with heavy backdrop blur | Solid near-black header that tightens on scroll, no blur | Brief bans glassmorphism; blur is costly on phones |
| high-end-visual-design: fade-up **with blur** on every entry | Masked line reveals + clip-path curtains, no filter blur | Animate only transform/opacity/clip-path (mobile perf) |
| design-taste-frontend: centered hero banned | Followed — split hero (text left, lit window right; stacked on mobile) | — |
| frontend-design: avoid ALL-CAPS labels | Letter-spaced caps only where the sign uses them: the "GOLD & DIAMOND" brand line. Everything else sentence case | Caps are part of the real brand, not template chrome |
| frontend-design: avoid fade-up on every section | Followed — each section gets one specific behaviour (see §6), many get none | — |
| Generic "chat bubble" icon (Phase 2) | Phosphor `WhatsappLogo` (Light) | Recognisable WhatsApp mark = more taps; linking to WhatsApp is nominative use |

## 3. Colour

| Token | Hex | Role |
|---|---|---|
| `night` | `#0E0D0B` | Main dark background — the black glass. Warm, never pure #000 |
| `ink` | `#181612` | Raised dark surfaces, "velvet" panels behind pieces |
| `smoke` | `#2E2A23` | Hairlines and borders on dark |
| `ivory` | `#F4EFE6` | Light sections; primary text on dark |
| `parchment` | `#E9E1D3` | Secondary light surface |
| `gold` | `#C9A55C` | The accent: brass of the sign. Lines, icons, primary button fill, gold text on dark |
| `gold-light` | `#E8D3A0` | Sheen highlight only |
| `gold-deep` | `#7A5B24` | Gold *text* on ivory (the bright gold is too light there) |
| `stone` | `#A39B8B` | Secondary text on dark |
| `umber` | `#5E574A` | Secondary text on ivory |

Contrast (WCAG AA ≥ 4.5:1 for text):

| Text / background | Ratio |
|---|---|
| ivory on night | ~17:1 |
| gold on night | ~8.4:1 |
| night on gold (button label) | ~8.4:1 |
| stone on night | ~7.0:1 |
| gold-deep on ivory | ~5.4:1 |
| umber on ivory | ~6.2:1 |
| gold on ivory | ~2.0:1 — **not allowed for text** (decoration only) |

## 4. Typography

| Role | Typeface | Notes |
|---|---|---|
| Logo | Cinzel 600/500 (outlined to SVG paths) | Closest free match to the Trajan-style letters on the sign. Not loaded as a web font |
| Display / headings | Cormorant Garamond 500–600 | Editorial serif, tight leading. No single-word italic/colour accents |
| Body / UI | Geist | Clean sans, already in the project, allowed by all skills |
| Name necklace preview | A script face with full Turkish support (latin-ext) — chosen in stage 2 after a render test of `ğ ş ı İ ç ö ü` | Used only on the nameplate |

Type scale (fluid, `clamp`):

| Token | Size | Line height | Use |
|---|---|---|---|
| `display-xl` | 2.75rem → 6rem | 0.95 | Hero headline |
| `display-l` | 2.25rem → 3.75rem | 1.0 | Section headlines |
| `display-m` | 1.75rem → 2.5rem | 1.1 | Sub-sections, piece names |
| `title` | 1.375rem | 1.25 | Card titles (Cormorant 600) |
| `body-l` | 1.125rem | 1.7 | Intro paragraphs, max 60ch |
| `body` | 1rem | 1.65 | Default text (16px minimum on mobile) |
| `small` | 0.875rem | 1.5 | Meta, notes, price notice |
| `brand-line` | 0.75rem, tracking 0.32em, caps | 1 | "GOLD & DIAMOND" only |

## 5. Space, layout, shape

- **Spacing scale (4px base):** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 160.
- **Section rhythm:** 96px vertical on mobile, 128–160px on desktop.
- **Breakpoints:** mobile-first; `sm` 640, `md` 768, `lg` 1024, `xl` 1280. Asymmetric layouts collapse to one column below 768px.
- **Container:** max 1280px, 20px side padding on mobile, 40px on desktop. Text blocks max 60ch.
- **Full-height sections:** `min-h-[100dvh]`, never `h-screen`.
- **Radius:** 2px for photos and panels; `rounded-full` for buttons and the TR/EN toggle.
- **Elevation:** no grey drop shadows. Depth comes from surface colour (night → ink) and gold hairlines. A soft warm glow (`gold` at low opacity) is allowed only behind the nameplate.
- **Touch targets:** ≥ 44 × 44px, ≥ 8px apart.
- **Icons:** Phosphor Light, 1.5px strokes, one size scale (16 / 20 / 24).

## 6. Motion system

**Libraries:** GSAP (ScrollTrigger, SplitText) via `useGSAP` (automatic cleanup), Lenis for smooth scroll on desktop.

**Easing tokens**

| Token | Curve | Use |
|---|---|---|
| `ease-glide` | `cubic-bezier(0.16, 1, 0.3, 1)` (GSAP `expo.out`) | Reveals, text lines, most entries |
| `ease-curtain` | `cubic-bezier(0.76, 0, 0.24, 1)` (GSAP `power4.inOut`) | Clip-path curtains, page transitions, menu |
| `ease-sheen` | `cubic-bezier(0.65, 0, 0.35, 1)` | The light sheen |
| spring (stiffness 150, damping 15) | — | Magnetic buttons (desktop) |

**Duration tokens:** micro 200ms · UI 400ms · reveal 900ms · curtain 800ms · sheen 1400ms · stagger 60ms per line, 40ms per letter · intro ≤ 1500ms total.

**Effect map**

| Effect | Where | Desktop | Touch / mobile | Reduced motion |
|---|---|---|---|---|
| Sign-lighting intro (letters light up one by one, diamond drawn in gold line) | First visit per session, any page | Yes | Yes (shorter, 1.1s) | Skipped |
| Hero "lights on" (window photo dark → lit, sheen sweep, headline line-by-line mask) | Home hero | Yes + light parallax | Yes, no parallax | Static, lit |
| Facade bars drawing down | Hero, section openings | Yes | Yes | Static |
| Light sheen | Logo, gold bars, primary buttons (hover/focus), photos entering viewport | Yes | On viewport entry only | Off |
| Masked line reveal | Section headlines only (not body text) | Yes | Yes | Fade |
| Clip-path curtain | Large photos (story, about, piece hero) — not every thumbnail | Yes | Yes | Fade |
| Pinned horizontal "collections window" | Home | Yes (each window lights up at centre) | Swipe carousel with scroll-snap | Plain list |
| "1990" reveal + years line drawing | Home story | Yes | Yes | Static |
| Services marquee | Home | Yes (pauses on hover) | Yes (slower) | Static list |
| Piece → detail image expand | Collections/category → piece | View Transitions API where supported, fade fallback | Same | Instant |
| Page transition curtain | Page changes within one language | Yes | Yes | Instant |
| Magnetic buttons | Primary CTAs | Yes | No | Off |
| Smooth scroll (Lenis) | Whole site | Yes | Native scroll | Native scroll |
| Header tightens on scroll | All pages | Yes | Yes | Instant |
| Custom cursor | — | **Never** | — | — |

**Performance rules:** animate only `transform`, `opacity`, `clip-path`; no layout shift (every image has width/height + blur placeholder from `image-manifest.json`); heavy effects lazy-loaded below the fold; Lighthouse mobile performance target 85+.

## 7. Components

Brand and layout: `Logo` (stacked / horizontal / mark, `currentColor`), `SiteHeader`, `LanguageToggle` (TR · EN, plain `<a>` links), `MobileMenu` (Radix Dialog, full screen, focus trap, Escape, scroll lock), `SiteFooter`, `FloatingContact` (mobile bottom bar: WhatsApp + Call).

Actions: `Button` (primary gold pill with icon wrapper, secondary hairline, text link), `WhatsAppButton`, `CallButton`, `DirectionsButton`.

Motion primitives: `IntroOverlay`, `SmoothScroll`, `PageTransition`, `FacadeBars`, `Sheen`, `RevealHeading`, `CurtainImage`, `Marquee`, `Magnetic`.

Content: `CollectionsWindow`, `CategoryPanel`, `ComingSoonPanel`, `PieceCard`, `PieceGallery`, `PieceDetail`, `StorySection` (1990), `NameNecklacePreview`, `ServicesMarquee`, `TrustStrip`, `HoursTable`, `AddressBlock`, `PriceNotice`, `Breadcrumbs`.

Every interactive component ships with hover, focus-visible, active and disabled states; data-driven lists ship with an empty state.

## 8. Image map

IDs are what customers quote on WhatsApp ("K-03"). Prefixes: **K** necklace (kolye), **S** set, **B** bracelet (bilezik), **Y** ring (yüzük), **G** gallery tray, **V** store/window (vitrin). ◆ = placed in Diamond Jewellery provisionally (user: "decide yourself, we will correct later"). Stones cannot be identified from a photo — the owner must verify. Piece names never say "diamond"; only the category does.

### Store and window (high resolution)

| ID | Source | Use |
|---|---|---|
| V-05 | 61 | **Home hero** (side view of the lit window) |
| V-06 | 18 | 1990 story section, intro reference (the sign) |
| V-01 | 57 | Contact / visit section (window, front) |
| V-02 | 58 | About page |
| V-03 | 59 | Collections window background, gallery |
| V-04 | 60 | Gallery, about |

### Pieces

| ID | Source | Categories | Notes |
|---|---|---|---|
| K-01 | 3 | Necklaces | Two chains, heart + evil-eye lock pendants |
| K-02 | 8 | Necklaces | Three rope chains with beads |
| K-03 | 9 | Necklaces | Four layered chains — **Necklaces cover** |
| K-04 | 16 | Necklaces | Flat snake chains |
| K-05 | 17 | Necklaces | Long link necklace with tassel |
| K-06 | 19 | Necklaces, Bracelets | Curb chain + matching bracelet |
| K-07 | 20 | Necklaces, Bracelets | Curb chain with stone-set clasp + bracelet |
| K-08 | 46 | Necklaces | Fine flat chain, worn |
| K-09 | 52 | Necklaces, Diamond Jewellery ◆ | White-stone necklace, worn — **Diamond Jewellery cover** |
| K-10 | 53 | Necklaces, Diamond Jewellery ◆ | White-stone Y necklace + bracelet, worn |
| K-11 | 42 | Necklaces, Diamond Jewellery ◆ | Circle pendant with baguette stones (pastel background) |
| K-12 | 43 | Necklaces, Diamond Jewellery ◆ | Star pendants with baguette stones (pastel background) |
| S-01 | 21 | Gold Jewellery, Necklaces, Earrings | Traditional necklace set — **Gold Jewellery cover** |
| S-02 | 40 | Gold Jewellery, Necklaces, Earrings | Lattice bead necklace set |
| S-03 | 26 | Gold Jewellery, Earrings, Bracelets | Braided set: necklace, earrings, bangle, bracelet |
| S-04 | 24 | Gold Jewellery, Earrings | Lattice set — **Earrings cover** |
| S-05 | 25 | Gold Jewellery, Earrings | Bangle + earrings (top of the photo only) |
| S-06 | 27 | Gold Jewellery, Earrings | Geometric set |
| B-01 | 13 | Bracelets | Mesh bracelet with plate clasp |
| B-02 | 14 | Bracelets | Same style, in its box |
| B-03 | 15 | Bracelets | Three thin bangles, three colours |
| B-04 | 36 | Bracelets | Engraved openwork cuff, folded |
| B-05 | 37 | Bracelets | Engraved cuff, open with chains |
| B-06 | 38 | Bracelets | Engraved cuff, standing — **Bracelets cover** |
| B-07 | 39 | Bracelets | Two mesh bangles with beads |
| B-08 | 10 | Bracelets | Chunky curb bracelet, worn |
| B-09 | 55 | Bracelets | Bangle display with lily |
| B-10 | 44 | Bracelets, Diamond Jewellery ◆ | Crossed bangles with baguette stones (pastel background) |
| Y-01 | 4 | Rings, Diamond Jewellery ◆ | Stone-set rings on a leaf |
| Y-02 | 23 | Rings | Statement ring, worn |
| Y-03 | 47 | Rings | Stacked thin rings with coloured stones — **Rings cover** |
| Y-04 | 48 | Rings, Diamond Jewellery ◆ | Three thin rings, star motif |
| Y-05 | 49 | Rings, Diamond Jewellery ◆ | Four stacked rings with baguettes |
| Y-06 | 50 | Rings, Diamond Jewellery ◆ | Three thin rings |
| Y-07 | 45 | Rings, Diamond Jewellery ◆ | Stone-set rings (white illustrated background) |

### Gallery trays (gallery only — many pieces per photo, so no piece ID)

G-01 … G-08 (sources 28–35): pendant trays. G-08 shows only the top two rows.

### Categories

| Category | Pieces | Cover |
|---|---|---|
| Necklaces | 14 | K-03 |
| Bracelets | 13 | B-06 |
| Rings | 7 | Y-03 |
| Gold Jewellery | 6 | S-01 |
| Earrings | 6 | S-04 |
| Diamond Jewellery | 10 (provisional, owner to verify) | K-09 |
| Wedding Bands | 0 | "Coming soon" |
| Investment Gold and Bullion | 0 | "Coming soon" |
| Other Gold Products | 0 | "Coming soon" |

Not used: source 1 (street view — a large "%50 İNDİRİM" totem dominates it); 11 excluded files in `assets-source/excluded/`.

## 9. Dependencies to add in stage 2

`gsap`, `@gsap/react`, `lenis`, `@radix-ui/react-dialog`, `@phosphor-icons/react`.
