# Design System

Reference for every token, file, component, and structural pattern used across `css/`. This is the source of truth for *why* a value is what it is, and *where* to find it — if you're making a visual change, find the token here first rather than editing a raw value inline.

---

## CSS architecture

The stylesheet is split into 18 files under `css/`, loaded as separate `<link rel="stylesheet">` tags in `index.html`'s `<head>`, **in cascade order** — that order matters as much as the file contents, since later files can legitimately override earlier ones at equal specificity (this is used deliberately in a couple of places, e.g. `base/interactions.css` overriding a component's own hover state once JS adds a class).

```
css/
├── base/
│   ├── tokens.css         1. Every custom property (:root). Loads FIRST — everything else depends on it.
│   ├── reset.css          2. Browser normalization.
│   ├── typography.css     3. Base h1/h2/h3/p/.text-mono-label element styles.
│   ├── utilities.css      4. .container, .section, .grid-split, .stack, .cluster.
│   ├── motion.css         16. All @keyframes, plus the global prefers-reduced-motion override.
│   └── interactions.css   17. Loads LAST. Classes toggled by js/main.js (.reveal, .is-active, .site-header--scrolled, .back-to-top, .btn__ripple).
├── components/
│   ├── button.css         5. .btn and its variants (primary/secondary/link/compact) + ripple.
│   ├── badge.css          6. .badge eyebrow pill, used above nearly every section heading.
│   └── ai-assistant.css   15. The floating chat widget.
├── layout/
│   ├── skip-link.css      7.
│   ├── announcement-bar.css  8.
│   ├── header.css         9. Sticky nav + CSS-only mobile menu.
│   └── footer.css         14. Includes the closing CTA statement.
└── sections/
    ├── hero.css           10.
    ├── services.css       10B. Hub-and-node diagram (new).
    ├── capabilities.css   11. Featured Capability carousel.
    ├── platform.css       12. Orchestration diagram.
    └── how-it-works.css   13.
```

The numbers above are a holdover from when this was one file (`css/style.css`, section-numbered top to bottom) — they're kept in each file's own header comment so you can still find "section 12" by opening `sections/platform.css`, but they no longer imply a single reading order across files.

**Why split instead of one file:** each file is small enough to read end to end without scrolling past unrelated sections, a change to one section can't accidentally collide with another mid-file, and the browser fetches all 18 in parallel over HTTP — a single `<link>` tag pointed at one 2,800-line file doesn't parse or render any faster than this does.

**Every file's own header comment states its dependencies** (e.g. "Depends on: tokens.css, base/motion.css (glow-pulse keyframe)") — check that comment before moving a file's load order.

---

## Color

### Surfaces

| Token | Value | Used for |
|---|---|---|
| `--color-bg-primary` | `oklch(98% 0.004 80)` | Default page background (Hero, Services, Platform, How It Works) |
| `--color-bg-secondary` | `oklch(96% 0.005 80)` | Alternate section background (Featured Capability) |
| `--color-surface` | `oklch(99% 0.003 80)` | Cards, buttons-on-hover, mobile menu panel |
| `--color-glass-subtle` | `oklch(100% 0 0 / 0.55)` | Orchestration diagram's glass panel background |
| `--color-glass-medium` | `oklch(100% 0 0 / 0.7)` | Diagram capability nodes, floating chips, Services module cards |
| `--color-glass-strong` | `oklch(100% 0 0 / 0.85)` | Sticky header backdrop, AI assistant panel background |

Section backgrounds are **not** a strict alternation — the approved page order is primary (Hero) → primary (Services) → secondary (Featured Capability) → primary (Platform) → primary (How It Works) → gradient (Footer). Don't assume every other section should flip.

### Text

| Token | Value | Used for |
|---|---|---|
| `--color-text-primary` | `oklch(18% 0.006 80)` | Headings, primary body text, button labels on accent fill |
| `--color-text-secondary` | `oklch(42% 0.006 80)` | Paragraph copy |
| `--color-text-tertiary` | `oklch(60% 0.005 80)` | Mono labels, timestamps, muted UI text |

### Brand accent

| Token | Value | Used for |
|---|---|---|
| `--color-accent` | `oklch(68% 0.14 55)` | Primary button fill, checklist dots, glow gradients |
| `--color-accent-strong` | `oklch(58% 0.16 55)` | Hover states, link color, badge text |
| `--color-accent-soft` | `oklch(90% 0.05 55)` | Badge/icon-tile backgrounds |
| `--color-accent-border` | `oklch(68% 0.14 55 / 0.35)` | "Automate" card border, divider gradient, button hover glow |
| `--color-highlight` | `oklch(70% 0.13 145)` | Secondary (green) accent — status dots, card meta dots |
| `--color-border` | `oklch(90% 0.005 80)` | Every hairline border and divider |

Changing `--color-accent` and `--color-accent-strong` re-colors every button, badge, checklist marker, and link on the site in one edit — that's every file in `css/`, since they all read from `base/tokens.css`.

---

## Shadows

Each shadow token is tied to the exact element it was designed for — they intentionally have different blur/spread/opacity values rather than sharing three generic elevation levels.

| Token | Used for |
|---|---|
| `--shadow-menu` | Mobile navigation panel, sticky header once scrolled |
| `--shadow-panel` / `--shadow-panel-hover` | Orchestration glass panel, AI assistant button/panel, Services module cards |
| `--shadow-chip` | Floating "Integration" / "Compliance" chips |
| `--shadow-node` | Diagram capability nodes, AI assistant avatar |
| `--shadow-card` / `--shadow-card-hover` | Workflow cards 1–3 (Observe, Understand, Decide) |
| `--shadow-card-accent` / `--shadow-card-accent-hover` | Workflow card 4 (Automate) — slightly stronger |
| `--shadow-btn-hover` | Primary button hover glow, AI assistant send button, announcement bar CTA |

---

## Typography

**Families:** `--font-heading` (Space Grotesk), `--font-body` (Inter), `--font-mono` (IBM Plex Mono, for eyebrows/labels/system readouts).

### Heading scale

Each section heading has its own fluid `clamp()` size — they are intentionally *not* uniform, matching the approved design's per-section hierarchy:

| Token | Range | Section |
|---|---|---|
| `--text-display` | 2.25rem → 4.25rem | Hero `<h1>` |
| `--text-heading-xl` | 2rem → 3.75rem | Footer closing statement `<h2>` |
| `--text-heading-lg` | 2rem → 3.5rem | Platform `<h2>` |
| `--text-heading-md` | 1.9rem → 3rem | How It Works `<h2>` |
| `--text-heading-sm` | 1.75rem → 2.75rem | Featured Capability `<h2>`, Services `<h2>` |
| `--text-heading-card` | 1.05rem (fixed) | Workflow card `<h3>`, Services node `<h3>` |

### Lead paragraph scale

| Token | Range | Used in |
|---|---|---|
| `--text-lead-lg` | 1.05rem → 1.3rem | Hero |
| `--text-lead-md` | 1.05rem → 1.25rem | Platform, Footer closing statement |
| `--text-lead-sm` | 1rem → 1.15rem | Featured Capability, How It Works, Services intro |

### Fixed UI and label sizes

`--text-base` (1rem, buttons) down through `--text-2xs` (0.8125rem, footer legal bar / announcement bar CTA) cover interface text; `--text-label-lg` (0.75rem) down through `--text-label-2xs` (0.5rem) cover the monospace eyebrow/badge/stat-readout scale, including the Platform diagram's Security/Automation/Scale node labels. See `base/tokens.css` for the full list — each is commented with exactly which element it belongs to.

### Weight, line-height, letter-spacing

Weights follow the standard 400/500/600/700 scale (`--fw-regular` through `--fw-bold`). Line-heights and letter-spacing are also section-specific tokens (`--lh-display`, `--lh-heading-tight`, `--ls-label-2xl`, etc.) — see `base/tokens.css` for the full list.

---

## Spacing

A small fixed scale (`--space-1` through `--space-10`, 4px base unit) handles component-internal gaps (button padding, card gaps, list spacing). Section-level rhythm uses three fluid tokens instead, so the page breathes correctly at every viewport width:

| Token | Value | Controls |
|---|---|---|
| `--space-section-y` | `clamp(5rem, 8vw, 9rem)` | Vertical padding of every full-width section |
| `--space-container-x` | `clamp(1.25rem, 4vw, 4rem)` | Left/right page gutter |
| `--space-content-gap` | `clamp(3rem, 6vw, 5rem)` | Gap between the two columns in a split layout |

---

## Radius

| Token | Value | Used for |
|---|---|---|
| `--radius-sm` | 8px | Skip link, hamburger button, mono-label chips |
| `--radius-node` | 10px | Diagram capability nodes |
| `--radius-md` | 12px | Buttons, card icon tiles, capability carousel images |
| `--radius-lg` | 20px | Workflow cards, Services module cards |
| `--radius-xl` | 24px | Orchestration glass panel, AI assistant panel |
| `--radius-pill` | 999px | Badges, floating chips, AI assistant button, announcement bar CTA |

Note: the Hero and footer closing-statement images deliberately use **no** radius/border/shadow — see "Image treatment" below.

---

## Motion

| Token | Value | Used for |
|---|---|---|
| `--transition-base` | 0.25s ease | Link/color/border transitions |
| `--transition-slow` | 0.3s ease | Button fill/transform transitions |
| `--transition-card` | 0.35s ease | Workflow card hover, Services node hover |
| `--transition-panel` | 0.4s ease | Orchestration panel hover, AI assistant panel open/close |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveal-on-load and scroll-reveal animations |

Keyframes live in `base/motion.css`: `glow-pulse`, `reveal-up`, `float-a`/`float-b`, `dot-travel`, `core-ring`, `icon-spin`, `hero-float` (hero image idle float), `services-dash-flow` (Services connector pulse), `trust-scroll` (hero marquee), `carousel-autoplay` (Featured Capability). `btn-ripple` lives in `components/button.css` next to the `.btn__ripple` rule it belongs to, since it's only ever used there.

A global `@media (prefers-reduced-motion: reduce)` block in `base/motion.css` collapses every animation and transition to near-zero duration for users who have that OS preference set — applied uniformly rather than opt-in per element. `js/main.js` additionally checks this preference before running any JS-driven animation (scroll-reveal, smooth scroll, button ripple), so the two layers agree.

---

## Layout primitives

### `.container`

The single reusable page-width wrapper (`base/utilities.css`). Centers content, caps it at `--container-max-width` (1280px), and applies the fluid gutter (`--space-container-x`) on both sides.

`.container--narrow` swaps the cap to `--container-narrow-width` (780px) for centered copy blocks (Hero, Footer closing statement).

### `.section` / `.section--alt`

`.section` applies the fluid vertical rhythm (`--space-section-y`) to any full-width section. `.section--alt` swaps the background to `--color-bg-secondary` — currently used only by Featured Capability.

### `.grid-split`

Base two-column responsive grid (1 column under 900px, 2 columns above). Each section that uses it overrides the column *ratio* with its own scoped selector, since Featured Capability is an even split and Platform is asymmetric:

```css
.featured-capability .grid-split { grid-template-columns: 1fr 1fr; }
.platform .grid-split           { grid-template-columns: 5fr 7fr;  }
```

**`.grid-split > * { min-width: 0; }`** is load-bearing, not decorative — CSS grid items default to `min-width: auto`, meaning a column refuses to shrink below the widest *unshrinkable* thing inside it. The Hero's trust-marquee track (`width: max-content`, needed for its seamless scroll loop) was silently flooring the entire Hero content column at ~809px on every screen size before this rule was added — invisible in DevTools' layout view unless you check computed width, since the section's own `overflow: hidden` just clipped the result instead of producing a scrollbar. If a `.grid-split` column ever looks "stuck" at a width larger than its container on small screens, this is the first thing to check.

### `.stack` / `.cluster`

`.stack` is a vertical flex column (default gap `--space-6`); `.cluster` is a wrapping horizontal flex row (default gap `--space-4`). Both accept a per-instance override via `style="--stack-gap: …"` / `--cluster-gap` if a one-off spacing is ever needed, without creating a new class. The Services module cards' stagger delay (`style="--node-index: …"`) uses the same pattern.

---

## Components

### `.btn` — the one button component (`components/button.css`)

Base class sets shape, padding, and transition behavior, plus `position: relative; overflow: hidden;` so the ripple effect clips to the button's rounded corners. Three modifiers set color treatment only:

- `.btn--primary` — solid accent fill (main call-to-action)
- `.btn--secondary` — outlined (paired alongside a primary button)
- `.btn--link` — text link with an animated underline/arrow shift on hover

`.btn--compact` shrinks padding for tight spaces (the header's "Contact Us"). Combine with a color modifier: `class="btn btn--primary btn--compact"`.

**Ripple:** `js/main.js` attaches a click listener to `.btn--primary`/`.btn--secondary` only (not `.btn--link` — a bare text link has no filled surface for a ripple to read against) that injects a `.btn__ripple` span at the click position, sized via inline `style`, removed on `animationend`. Uses `currentColor` so it automatically matches each button variant. Skipped entirely under `prefers-reduced-motion`.

### `.badge` — the eyebrow pill (`components/badge.css`)

Used above every section heading ("Enterprise AI & Automation", "Our Services", "Featured Capability", etc.). Always paired with a `.badge__dot` decorative marker.

### `.announcement-bar__link` (`layout/announcement-bar.css`)

A small pill-chip CTA ("Download Report →") rather than a bare underlined text link, so it reads as clearly tappable against the announcement bar's own tinted background. Built on top of `.btn.btn--link` — the pill's `padding`/`border-radius`/`background` intentionally override the base `.btn--link` styling (loads later in cascade order), while `.btn--link`'s font-family/cursor/transition-property defaults still apply underneath.

### AI assistant (`components/ai-assistant.css`)

Fixed floating chat launcher, bottom-right. Visibility is driven by a CSS-only checkbox toggle (`#ai-assistant-toggle`) so it works with JavaScript disabled; `js/main.js` layers in behaviors a checkbox alone can't do — close on outside click, close on `Escape` (returns focus to the toggle).

Visual details worth knowing if you touch this file:
- `.ai-assistant__glow` is a blurred radial-gradient halo, declared *before* the button in markup so it paints behind without needing a negative `z-index` inside the widget's own fixed stacking context.
- The button background is a `--color-accent` → `--color-accent-strong` gradient, not a flat fill.
- The panel uses `--color-glass-strong` + `backdrop-filter: blur(20px)` and a 3px gradient stripe (`::before`) across its top edge.
- Each message bubble is preceded by a small `.ai-assistant__message-avatar` icon — add one to any new message you add, or the layout will look unbalanced.

### Services hub-and-node diagram (`sections/services.css`)

Six glass-panel service modules connected to a central "NOVAIQ" hub by animated SVG paths (`.services__line`, a static low-opacity stroke, plus `.services__pulse`, a short bright dash that marches outward on a long dash-cycle — "one soft pulse at a time," not marching ants).

**This diagram only renders at `min-width: 1280px`.** Below that, the exact same markup renders as a plain stacked list (`.services__network` switches from `display:block` + `aspect-ratio` to `display:flex; flex-direction:column`). This isn't a design choice made for its own sake — real text cards measure ~280–330px tall and don't shrink proportionally the way an `aspect-ratio` box does, so below 1280px the rows overlap. If you're tempted to lower this breakpoint, verify first (a headless-browser measurement of actual card-vs-card overlap, not just "it looks okay at one width") that the cards still clear each other at your target width.

Three independent transform layers avoid clobbering each other — worth knowing before adding a fourth:
```
.services__node-position  →  static centering: translate(-50%, -50%)
.services__node-float     →  continuous idle float: transform: translateY(...)
.services__node           →  hover lift + glow: its own transition
```
Combining any two of these concerns on one element lets whichever one runs as a CSS *animation* silently overwrite the other's *transition*-driven `transform` value every frame.

### Platform orchestration diagram (`sections/platform.css`)

CSS-positioned (not literal SVG) diagram: a pulsing core ring, three connector lines (`transform: rotate()`), three capability nodes, and their labels. The **Security/Automation node labels sit at `top: 66%`, below the core ring** rather than beside it (`top: 38%`, at the same height as the core) — at the diagram's smallest rendered size (~113px on a phone), "Automation" is wide enough relative to the core that no side-by-side vertical offset clears it without shrinking the text below a legible size. Clearing the core vertically is what actually fixes it, confirmed by measuring core-vs-label bounding-box overlap in a headless browser from 320px up through 1280px+.

### Featured Capability carousel (`sections/capabilities.css`)

Pure CSS (radio-driven), auto-rotates every 4s via a shared keyframe animation (`carousel-autoplay`, staggered `animation-delay` per slide). Manual controls (arrows/dots) are available from the start and, once used, override the auto-rotation permanently for that visit — a `!important` author rule beats a running animation per the CSS cascade, the only way to combine the two without JavaScript.

The five `.carousel__image` elements are real `<img>` tags (`loading="lazy"`), each stacked in the same grid cell (`grid-area: 1 / 1`) and crossfaded via the shared animation — `object-fit: cover` inside a fixed `16 / 10` box keeps all five visually consistent regardless of each source image's native aspect ratio.

### Image treatment: Hero and footer closing-CTA visuals

`.hero__image` and `.site-footer__closing-image` deliberately carry **no** `border-radius`, `border`, or `box-shadow` — unlike the carousel/card images above. Both source files already have their own soft vignette baked in, so an added CSS "card" frame just double-boxes them and reads as a placeholder container rather than art floating in the section. Both use `aspect-ratio: 3 / 2` (their actual file dimensions, 1536×1024) with `object-fit: contain` so nothing gets cropped. If you swap either image for a different file, update its `aspect-ratio` to match the new file's real ratio, or `contain` will letterbox it.

---

## Responsive breakpoints

| Breakpoint | Governs |
|---|---|
| 480px | Orchestration panel shrinks further; AI assistant/back-to-top move to `--space-4` from viewport edge |
| 520px | Announcement bar padding tightens; header's "Contact Us" hides |
| 700px | Footer link grid goes from 1 to 3 columns |
| 900px | Split-layout sections go from 1 to 2 columns; Platform diagram grows |
| 1024px | Footer link grid goes from 3 to 5 columns |
| 1100px | Desktop nav links appear; hamburger/mobile menu disappear |
| 1250px | Header tagline ("Engineering Enterprise Intelligence") appears |
| 1280px | Services diagram switches from stacked list to the hub-and-node layout (see above) |

Every breakpoint is a plain pixel value in a `@media` query local to the component it affects — there's no separate token for breakpoints, since CSS custom properties can't be interpolated into a media query condition.

---

## Progressive enhancement: what works without JavaScript

Several interactive pieces are built CSS-only first, with `js/main.js` layering in behavior a checkbox/radio alone can't express. All of them degrade gracefully to their CSS-only behavior if the script fails to load:

1. **Announcement bar dismiss** — hidden `<input type="checkbox" id="announcement-dismiss">` + `<label for="announcement-dismiss">` (the × button). CSS hides the bar when `:checked`.
2. **Mobile menu** — same pattern with `#mobile-menu-toggle`, toggling `.mobile-menu-panel`.
3. **Featured Capability carousel** — five `<input type="radio" name="capability-slide">` control which slide is pinned via `:checked` selectors; without them it just auto-rotates.
4. **AI assistant** — `#ai-assistant-toggle` checkbox controls panel visibility; JS adds outside-click/Escape-to-close on top.

**What genuinely requires `js/main.js`** (no CSS-only fallback exists, by nature of what they do): smooth-scroll easing on anchor links (native anchor jump still works without it), active-nav-link highlighting via `IntersectionObserver`, the sticky-header scrolled shadow, scroll-reveal fade-ins (content is still fully visible without JS — see `base/interactions.css`, `.reveal` only applies once JS adds the class), the button ripple, and the back-to-top button (doesn't exist in the DOM's visible flow without JS toggling `.is-visible`).
