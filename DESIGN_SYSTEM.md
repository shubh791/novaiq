# Design System

Reference for every token, file, component, and structural pattern used across `css/`. This is the source of truth for *why* a value is what it is, and *where* to find it — if you're making a visual change, find the token here first rather than editing a raw value inline.

---

## CSS architecture

The stylesheet is split into 22 files under `css/`, loaded as separate `<link rel="stylesheet">` tags in `index.html`'s `<head>`, **in cascade order** — that order matters as much as the file contents, since later files can legitimately override earlier ones at equal specificity (this is used deliberately in a couple of places, e.g. `base/interactions.css` overriding a component's own hover state once JS adds a class, and `base/effects.css` layering the futuristic effects on top of everything else).

```
css/
├── base/
│   ├── tokens.css         1. Every custom property (:root), plus the :root[data-theme="dark"]
│   │                         override block. Loads FIRST — everything else depends on it.
│   ├── reset.css          2. Browser normalization.
│   ├── typography.css     3. Base h1/h2/h3/p/.text-mono-label element styles.
│   ├── utilities.css      4. .container, .section, .grid-split, .stack, .cluster.
│   ├── motion.css         16. All @keyframes, plus the global prefers-reduced-motion override.
│   ├── interactions.css   17. Classes toggled by js/main.js (.reveal, .is-active, .site-header--scrolled, .back-to-top, .btn__ripple).
│   └── effects.css        18. Loads LAST. The futuristic effects layer: magnetic wrappers,
│                              3D tilt wrappers, glitch-text, scanline/holographic accents,
│                              scroll parallax. Layers on top of every component/section above.
├── components/
│   ├── button.css         5. .btn and its variants (primary/secondary/link/compact) + ripple.
│   ├── badge.css          6. .badge eyebrow pill, used above nearly every section heading.
│   ├── cursor.css         The custom cursor (glow dot + trailing ring).
│   ├── theme-toggle.css   The light/dark sun/moon toggle button.
│   ├── boot-sequence.css  The "system boot" splash overlay.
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

The numbers above are a holdover from when this was one file (`css/style.css`, section-numbered top to bottom) — they're kept in each file's own header comment so you can still find "section 12" by opening `sections/platform.css`, but they no longer imply a single reading order across files. The newer files (cursor, theme-toggle, boot-sequence, effects) were added after that numbering scheme and don't carry a number — they're referenced by name instead.

**Why split instead of one file:** each file is small enough to read end to end without scrolling past unrelated sections, a change to one section can't accidentally collide with another mid-file, and the browser fetches all 22 in parallel over HTTP — a single `<link>` tag pointed at one large file doesn't parse or render any faster than this does.

**JavaScript is split into two files:** `js/main.js` (stable, established interactions — nav, scroll reveal, AI assistant, ripple, back-to-top, theme toggle, boot-sequence skip) and `js/effects.js` (the custom cursor, magnetic buttons, 3D tilt, and scroll parallax — a higher-risk, higher-volume layer of per-frame mouse/scroll code, isolated so it can be disabled by removing one `<script>` tag without touching anything stable). Both are separate IIFEs with their own `prefersReducedMotion` check computed once at the top.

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
| `--color-accent-soft` | `oklch(90% 0.05 55)` | Badge/icon-tile backgrounds, ambient radial glows — decorative, never paired with body text |
| `--color-accent-border` | `oklch(68% 0.14 55 / 0.35)` | "Automate" card border, divider gradient, button hover glow |
| `--color-highlight` | `oklch(70% 0.13 145)` | Secondary (green) accent — status dots, card meta dots |
| `--color-border` | `oklch(90% 0.005 80)` | Every hairline border and divider |

Changing `--color-accent` and `--color-accent-strong` re-colors every button, badge, checklist marker, and link on the site in one edit — that's every file in `css/`, since they all read from `base/tokens.css`. These, along with `--color-highlight`, keep the **same** value in both light and dark mode — see "Theming" below for why.

### Soft accent surface

| Token | Value (light) | Value (dark) | Used for |
|---|---|---|---|
| `--color-soft-surface` | `= --color-accent-soft` | `oklch(30% 0.05 55)` | Announcement bar background, AI assistant avatars + message bubbles |

**Why this exists, separately from `--color-accent-soft`:** several elements pair a soft accent-tinted background with `--color-text-primary` for free-form body text (the announcement bar's message, AI assistant chat bubbles). `--color-text-primary` flips from near-black to near-white in dark mode, but `--color-accent-soft` — a light peach — does not, since decorative uses of it (ambient glows, icon-tile chips) already look good unchanged in dark mode. Pairing near-white text with an unchanged light-peach background is nearly unreadable. `--color-soft-surface` gives those specific text-hosting chips their own token, identical to `--color-accent-soft` in light mode (zero visual change) but a dark amber tint in dark mode, so the paired text stays legible and the chip still reads as "on-theme" rather than a leftover light-mode patch. **If you add a new chip that hosts real body copy, use `--color-soft-surface`, not `--color-accent-soft` — Decorative-only backgrounds (glows, icon tiles, badges paired with `--color-accent-strong` text) should keep using `--color-accent-soft`.**

### System glow (futuristic accent)

| Token | Value | Used for |
|---|---|---|
| `--color-glow` | `oklch(74% 0.17 210)` | Custom cursor ring (active state), holographic sweep |
| `--color-glow-strong` | `oklch(62% 0.19 210)` | Custom cursor dot |
| `--color-glow-soft` | `oklch(92% 0.05 210)` | Reserved tint, mirrors `--color-accent-soft`'s role for the glow family |
| `--color-glow-border` | `oklch(74% 0.17 210 / 0.35)` | Cursor ring border (idle state) |
| `--color-glow-violet` | `oklch(60% 0.18 290)` | Internal sweep color inside `--gradient-holographic` only — never a standalone swatch |
| `--color-scanline` | `oklch(18% 0.006 80 / 0.05)` light / `oklch(95% 0.01 80 / 0.06)` dark | Hero image scanline texture (`.hero__visual.has-scanline::after`) |

This is a cool electric cyan-blue, deliberately a different hue from the warm amber brand accent — it's the "system/interaction" color (cursor, hover glows, holographic accents on neutral glass surfaces), never a CTA or brand-fill color, and never rendered edge-to-edge against amber. Same value in both themes: it already reads cleanly against both a cream and a near-black background.

---

## Theming: light/dark mode

Light is the default and the site's primary identity; dark is an on-demand alternative, not a full redesign — toggled via a sun/moon button in the header and mobile menu (`components/theme-toggle.css`), never automatically switched except as the *first-visit* default (see below).

**Mechanism:** a `data-theme="light"` / `data-theme="dark"` attribute on `<html>`, read by a single override block in `base/tokens.css`:
```css
:root[data-theme="dark"] { --color-bg-primary: oklch(16% 0.01 265); /* … */ }
```
Because every component/section file consumes color exclusively through `var(--color-*)` custom properties (no raw `oklch()`/hex anywhere else in `css/`, confirmed by grep when this was built), dark mode is almost entirely this one block — surfaces (`--color-bg-*`, `--color-glass-*`), text (`--color-text-primary/secondary/tertiary`), `--color-border`, `--color-scanline`, `--color-soft-surface`, and every `--shadow-*` token (see below) are redeclared; **accent (amber), highlight (green), and glow (cyan) are not** — all three already read cleanly against a dark surface, so they stay defined once, in the base `:root` block.

**Persistence and default:** an inline script at the very top of `index.html`'s `<head>` — before any stylesheet `<link>`, so the theme is known before first paint — reads `localStorage.getItem('novaiq-theme')`; if nothing is stored yet, it falls back to `window.matchMedia('(prefers-color-scheme: dark)')`. `js/main.js`'s `initThemeToggle()` writes the visitor's explicit choice back to that same `localStorage` key on click, and keeps both toggle buttons' `aria-pressed`/`aria-label` in sync.

**If you add a new component:** just use the existing color tokens and it will theme itself automatically. The one thing to check is whether it pairs a soft/light background with `--color-text-primary` body copy — if so, use `--color-soft-surface`, not `--color-accent-soft` (see above).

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
| `--shadow-glow-sm` / `--shadow-glow-md` / `--shadow-glow-lg` | Custom cursor (idle/active), holographic hover accents — the cyan glow family, same value in both themes |

**Every `--shadow-*` token except the `--shadow-glow-*` and `--shadow-btn-hover` family is redefined in the dark override block** (`:root[data-theme="dark"]` in `tokens.css`) — a soft, low-opacity *dark* shadow (the light-mode values) is invisible against a near-black background, so each dark equivalent is a near-black depth shadow plus a faint glow rim instead, rather than a reuse of the light-mode value. If you add a new `--shadow-*` token, add its dark counterpart in the same pass, or it'll silently vanish for dark-mode visitors.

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
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveal-on-load and scroll-reveal animations, tilt/magnetic easing |
| `--transition-magnetic` | 0.45s ease-out-expo | Magnetic button snap-back |
| `--transition-tilt` | 0.4s ease-out-expo | 3D tilt ease-back-to-flat |
| `--transition-theme` | 0.4s ease | Body background/color cross-fade on theme toggle |

Keyframes live in `base/motion.css`: `glow-pulse`, `reveal-up`, `float-a`/`float-b`, `dot-travel`, `core-ring`, `icon-spin`, `hero-float` (hero image idle float), `services-dash-flow` (Services connector pulse), `trust-scroll` (hero marquee), `carousel-autoplay` (Featured Capability), `glitch-shift-1`/`glitch-shift-2` (glitch-text RGB split), `scanline-drift` (hero/platform scanline texture), `holographic-sweep` (platform panel / Services node hover accent), `boot-halo-pulse`/`boot-line-in`/`boot-progress-fill`/`boot-wipe` (boot sequence). `btn-ripple` lives in `components/button.css` next to the `.btn__ripple` rule it belongs to, since it's only ever used there.

A global `@media (prefers-reduced-motion: reduce)` block in `base/motion.css` collapses every animation and transition to near-zero duration for users who have that OS preference set — applied uniformly rather than opt-in per element, with two explicit carve-outs beyond simple duration-collapse: the carousel (freezes on slide 1 rather than the keyframe's final opacity:0 frame) and `.glitch-text`'s pseudo-elements (frozen unglitched rather than mid-jitter). **The boot sequence gets a third, different kind of carve-out** (`.boot { animation: none !important; opacity: 0 !important; … }`) because collapsing its *duration* to 0.01ms isn't enough on its own — the rule doesn't touch `animation-delay`, so without this the overlay would still sit on screen for its full 1.3s delay before flashing away. `js/main.js` and `js/effects.js` each additionally check this preference once at the top of their own IIFE before running any JS-driven animation, so all three layers (CSS killswitch, main.js, effects.js) agree.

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

### Custom cursor (`components/cursor.css`, `js/effects.js`)

A glowing dot (follows the mouse instantly) plus a trailing ring (eased, exponential smoothing computed in JS) replace the system cursor — but only when `js/effects.js` confirms `matchMedia('(hover: hover) and (pointer: fine)')` matches *and* `prefers-reduced-motion` doesn't. If either check fails, the cursor markup (`<div class="cursor">`, statically present at the end of `<body>`) simply never gets the `html.has-custom-cursor` class, never receives listeners, and the native cursor is never hidden — touch devices are completely unaffected. A tiny synchronous inline script mirrors the same check in `<head>` so there's no one-frame flash of the native cursor while the deferred `effects.js` loads. The ring grows (`.cursor--active`) over `a, button, .btn, [data-cursor-hover]`, and hides (`.cursor--text`) over real text inputs so the native caret stays usable.

### Magnetic buttons (`.magnetic` in `base/effects.css`, `js/effects.js`)

Wraps a CTA in `<span class="magnetic">` so the mouse-pull transform lives on the wrapper, never on the `.btn` itself — `.btn--primary`/`.btn--secondary` already have their own `transform: translateY(-2px)` on `:hover` (`components/button.css`), and writing a second transform directly onto the same element would silently cancel it. Applied to the hero's two CTAs, the platform CTA, the footer closing CTA, and (at reduced strength, `.magnetic--compact`) the header's "Contact Us". Gated by the same pointer/reduced-motion check as the cursor.

### 3D tilt (`[data-tilt]` in `base/effects.css`, `js/effects.js`)

Mouse-driven `perspective()`/`rotateX()`/`rotateY()` on a dedicated wrapper element around the hero image, each Services node, each workflow card, and the capability carousel's image viewport. **Always a new wrapper, never applied to an element that already owns a transform or animation** — the hero image has `hero-float`, workflow cards have their own hover lift, the carousel has its radio-driven crossfade mechanism, and Services nodes already stack three transform-owning layers (`.services__node-position` → `.services__node-float` → `.services__node`; tilt is a fourth). Below 1280px, `.services__node-tilt` collapses to `display: contents` alongside its siblings so it doesn't add an extra box to the mobile stacked-list layout.

### Scroll parallax (`[data-parallax]` in `base/effects.css`, `js/effects.js`)

Subtle scroll-driven depth (±24px) on the hero visual and the decorative ambient glow blobs (Services, Platform) — deliberately **not** applied to anything that already animates its own transform, e.g. the How It Works floating dots (`float-a`/`float-b`).

### Glitch text, scanline, and holographic accents (`base/effects.css`)

`.glitch-text` is an RGB-channel-split hover/focus effect (two pseudo-elements clipped to horizontal bands, one-shot `steps()` jitter, not looping) applied to the hero's accent word and each section `<h2>`. `data-text` is populated by `js/effects.js` from the element's own live `textContent` at page load — never hand-authored in HTML — so it can't drift out of sync with edited copy.

`.has-scanline` (on `.hero__visual` and `.platform__panel`) adds a faint repeating-line texture via a pseudo-element, using the theme-aware `--color-scanline` token. `.platform__panel` and `.services__node` also get a permanent, low-opacity gradient stripe across their top edge (`--gradient-holographic`) that brightens and animates on hover/focus — the same "top-edge accent stripe" pattern already used by `.ai-assistant__panel::before`, chosen over a border-image trick specifically so it never touches either element's own `border-color`/background transitions.

### Theme toggle (`components/theme-toggle.css`)

Sun/moon icon button, sized to match the existing hamburger (`layout/header.css` `.site-header__hamburger`). Two instances exist — one in `.site-header__actions`, one in `.mobile-menu-panel` — both wired to `js/main.js`'s `initThemeToggle()` via a shared `[data-theme-toggle]` attribute selector, mirroring how nav links are already duplicated for desktop/mobile. See "Theming: light/dark mode" above for the underlying mechanism.

### Boot sequence (`components/boot-sequence.css`)

A brief "system boot" splash (logo halo pulse, three staggered mono-font status lines, a progress bar) shown once per browser tab session before the hero settles in. **Deliberately dark-themed with hardcoded colors regardless of the active light/dark toggle** — a splash screen is its own moment, not subject to the site's chosen theme. The reveal itself is pure CSS (`animation: boot-wipe … forwards`, ending in `opacity: 0; visibility: hidden;`) so it works with JavaScript disabled; a tiny inline script right after the overlay markup only handles the `sessionStorage` repeat-visit skip (`novaiq-booted` key), and `js/main.js`'s `initBootSequence()` only adds a click/keydown early-out for anyone who doesn't want to wait. See the Motion section above for why `prefers-reduced-motion` needed an explicit carve-out here beyond the usual duration-collapse.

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
5. **Boot sequence** — the "system boot" splash plays and reveals itself via a pure CSS `animation`; the only JS involved (sessionStorage skip, click/keydown early-out) is an enhancement, not a requirement.

**What genuinely requires `js/main.js`** (no CSS-only fallback exists, by nature of what they do): smooth-scroll easing on anchor links (native anchor jump still works without it), active-nav-link highlighting via `IntersectionObserver`, the sticky-header scrolled shadow, scroll-reveal fade-ins (content is still fully visible without JS — see `base/interactions.css`, `.reveal` only applies once JS adds the class), the button ripple, the back-to-top button (doesn't exist in the DOM's visible flow without JS toggling `.is-visible`), and the theme toggle's click behavior (without JS, the page still renders in *a* valid theme — whatever the inline `<head>` script determined from `localStorage`/`prefers-color-scheme`, since that script is tiny vanilla JS too — but clicking the button does nothing).

**What genuinely requires `js/effects.js`**: the custom cursor, magnetic button pull, 3D tilt, scroll parallax, and the glitch-text `data-text` population (without it, `.glitch-text` elements have no `data-text` attribute, so their `::before`/`::after` pseudo-elements render empty — harmless, since the real text is still the actual heading). All are pointer/motion-gated regardless, so touch and reduced-motion visitors never load-bearingly depend on this file either way.
