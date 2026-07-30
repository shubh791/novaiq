# NOVAIQ website

Static NOVAIQ enterprise-AI marketing site built with semantic HTML, CSS, and vanilla JavaScript. There is no framework, package manager, or build step.

## Run locally

Open `index.html` directly or run `python -m http.server` from the project root.

## Current structure

- `index.html` is the homepage: Hero, Services, Enterprise AI Development, Capabilities, Platform, How It Works, and footer CTA.
- `css/sections/enterprise-ai.css` owns the interactive Enterprise AI chapter.
- `css/sections/contact.css` owns the closing CTA illustration sizing, motion, and responsive rules.
- `js/main.js` owns smooth scrolling, active navigation, dropdowns, the Enterprise AI selector, theme persistence, reveals, and the Capabilities carousel.
- `js/effects.js` owns optional fine-pointer effects only.
- `about.html`, `careers.html`, `contact.html`, `privacy.html`, `terms.html`, `cookies.html`, and `accessibility.html` are standalone company and legal pages. `css/pages.css` supplies their shared presentation.

## Navigation

Homepage navigation uses in-page anchors. The Services, Capabilities, and AI Platform dropdowns are click disclosures: click once to open and again to close. The Enterprise AI nav link targets `#enterprise-ai`.

## Capability assets

Capability PNGs live in `assets/images/capabilities/`. The carousel source of truth is `capabilityData` in `js/main.js`; update its copy, image path, and alt text together.

## Documentation

- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) — architecture, design tokens, responsive systems, and ownership.
- [EDIT_GUIDE.md](EDIT_GUIDE.md) — safe updates to content, visuals, navigation, and standalone pages.
