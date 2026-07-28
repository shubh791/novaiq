# NOVAIQ Homepage

Production build of the approved NOVAIQ marketing homepage. Semantic HTML5, a split CSS architecture (no preprocessor, no build step), and vanilla-JS for progressive enhancement — now including a light/dark theme toggle, a boot-up intro sequence, and a layer of futuristic interaction effects (custom cursor, magnetic buttons, 3D tilt, scroll parallax, glitch/scanline/holographic accents).

## Contents

```
.
├── index.html                       The homepage. One file, semantically sectioned.
├── css/
│   ├── base/                        Tokens (incl. dark-theme overrides), reset, typography, layout
│   │                                 primitives, motion (all @keyframes), the futuristic effects
│   │                                 layer (tilt/magnetic/glitch/scanline/holographic/parallax
│   │                                 utility classes), and JS-driven hooks.
│   ├── components/                  .btn, .badge, the custom cursor, the theme toggle, the boot
│   │                                 sequence, the AI assistant widget — reused across sections.
│   ├── layout/                      Skip link, announcement bar, header/nav, footer — site chrome.
│   └── sections/                    One file per homepage section (hero, services, capabilities, platform, how-it-works).
├── js/
│   ├── main.js                      Vanilla JS: smooth scroll, scroll reveal, sticky nav, AI
│   │                                 assistant, ripple, back-to-top, theme toggle, boot-sequence skip.
│   └── effects.js                   Vanilla JS: custom cursor, magnetic buttons, 3D tilt, scroll
│                                     parallax, glitch-text population — a separate file so this
│                                     higher-risk, per-frame layer can be disabled independently.
├── assets/images/
│   ├── hero/                        Hero visual.
│   ├── capabilities/                5 images for the Featured Capability carousel.
│   └── contact/                     Footer closing-CTA visual.
├── favicon.ico
├── README.md                        This file.
├── EDIT_GUIDE.md                    Non-developer guide: "I want to change X" → where to look.
└── DESIGN_SYSTEM.md                 Reference for every token, component, file, and pattern in use.
```

There are 22 CSS files instead of one. This is deliberate: each file owns one concern (a design-token layer, a reusable component, a page section), each is small enough to read end to end, and `index.html` loads them as separate `<link>` tags so the browser fetches them in parallel rather than one large file blocking render. See **DESIGN_SYSTEM.md → "CSS architecture"** for the full load order and what depends on what.

## Running it locally

There is nothing to install or build. Open `index.html` directly in a browser, or serve the folder with any static file server, for example:

```
npx serve .
```

or, with Python:

```
python -m http.server
```

## What's in this build

- **Semantic HTML5** — `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, correct heading order, and `aria-label`/`aria-labelledby` on every landmark and region.
- **A split stylesheet** (`css/base/`, `css/components/`, `css/layout/`, `css/sections/`) — no inline `style` attributes anywhere in the markup except a couple of one-off CSS custom-property assignments (`style="--node-index: …"`) used for staggering animations, which is the same pattern the design system already uses for one-off spacing overrides.
- **A design-token system** — every color, font size, spacing value, radius, shadow, and transition used on the page is declared once in `css/base/tokens.css` and referenced everywhere else by name.
- **Reusable components**: `.btn` (three variants, now with a ripple interaction), `.badge` (the eyebrow pill above every section heading), the AI assistant widget, plus a single `.container` layout primitive used by every section.
- **Interactive patterns that work with JavaScript disabled**: the dismissible announcement bar, the mobile navigation menu, the Featured Capability carousel, and the AI assistant panel are all built with the checkbox-hack pattern first — `js/main.js` only layers richer behavior (outside-click/Escape to close, smooth-scroll easing, etc.) on top.
- **`js/main.js`** — a single modular file: smooth-scroll navigation, active-nav highlighting via `IntersectionObserver`, a sticky-header scrolled state, scroll-reveal fade-ins, a button ripple effect, and AI-assistant close-on-outside-click/Escape. Every animated effect respects `prefers-reduced-motion`.
- **A hub-and-node Services diagram** — animated SVG connector lines radiating from a central hub to six floating service cards, with a plain stacked-list fallback below 1280px (real text cards don't have room to breathe in the hexagon layout below that width — see DESIGN_SYSTEM.md).
- **A light/dark theme toggle** — sun/moon button in the header and mobile menu, backed by a single `:root[data-theme="dark"]` override block in `tokens.css`. Defaults to the visitor's `prefers-color-scheme`, persists their explicit choice via `localStorage`, and is set before first paint by an inline script so there's no flash of the wrong theme.
- **A boot-up intro sequence** — a brief "system boot" splash (logo pulse, staggered status lines, progress bar) shown once per browser tab session before the hero settles in. Pure CSS reveal — works with JavaScript disabled — and skips entirely under `prefers-reduced-motion`.
- **A futuristic interaction layer** (`js/effects.js`, `css/base/effects.css`) — a custom cursor, magnetic-pull buttons, 3D mouse-tilt on cards/hero/carousel, scroll parallax on ambient glows, glitch-hover headings, and scanline/holographic accents. All gated behind `(hover: hover) and (pointer: fine)` and `prefers-reduced-motion`, so touch devices and reduced-motion visitors get the plain, unaugmented page.
- **Mobile-first responsive CSS** — base rules target small screens; each component carries its own `@media (min-width: …)` block immediately below it.
- **Accessibility**: skip link, keyboard-operable menu/dismiss/AI-assistant controls, visible focus states on every interactive element, `aria-hidden` on purely decorative graphics, `aria-current` on the active nav link, and a global `prefers-reduced-motion` override that the futuristic effects layer and the boot sequence both also respect.

## Editing this site

If you're a developer, start with `DESIGN_SYSTEM.md` to understand the token, file, and component architecture.

If you're a content editor with little or no HTML/CSS background, start with `EDIT_GUIDE.md` — it tells you exactly what to search for in `index.html` (and which CSS file to open) to find and safely change any piece of text, link, or image on the page.
