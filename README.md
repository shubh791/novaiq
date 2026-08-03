# Neuron Technologies — Enterprise Technology Website

Production-ready, multi-page marketing website built with semantic HTML, modular CSS, and vanilla JavaScript. No framework or build system is required.

## Production highlights

- Shared production header and footer are sourced from `index.html` and mounted on standalone pages by `js/components.js`.
- Neuron Technologies branding is used in the shared header, footer, browser title, AI assistant, and `favicon.ico`.
- The footer presents four focused areas: Neuron Technologies, Gurgaon office, Chennai office, and support contact.
- Support contact: `support@neurontechnologies.co.in`.
- The responsive mobile drawer works below `1100px`; compact-phone handling at `480px` prevents header controls from overflowing.
- Light/dark theme preferences are persisted in local storage.

## Local development

Serve the repository from its root with a static web server. Do not open pages directly with `file://`, because standalone pages fetch the shared layout from `index.html`.

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/index.html`.

## Project structure

```text
index.html                    Shared header, footer, homepage, and source layout
contact.html                  Contact page and office/support details
css/base/                     Tokens, reset, typography, motion, utilities
css/layout/                   Shared header, footer, and announcement styles
css/sections/                 Page-section styles
css/custom/mobile-premium.css Mobile and compact-device overrides
js/components.js              Shared header/footer mounting on standalone pages
js/main.js                    Navigation, theme, accessibility, and interaction behavior
favicon.ico                   Neuron Technologies browser and shared logo mark
assets/images/                Referenced industry, capability, and resource media
```

## Brand and content maintenance

- Change the shared header/footer only in `index.html`.
- Keep the wordmark as `Neuron Technologies` and use `favicon.ico` for shared brand marks.
- Keep the footer copy: “Engineering Enterprise Intelligence” and the enterprise infrastructure description.
- Keep the support email and both office addresses consistent between `index.html` and `contact.html`.
- Do not remove files from `assets/images` without checking every HTML, CSS, and JavaScript reference first; the current media is used by site pages.

## Release checks

1. Run the site through a local static server.
2. Check the header and mobile drawer at 320px, 375px, 480px, 768px, and desktop widths.
3. Verify both light and dark themes, keyboard navigation, and `prefers-reduced-motion`.
4. Confirm the shared footer appears on every standalone page and support links open `mailto:support@neurontechnologies.co.in`.
5. Run `git diff --check` and ensure there are no missing local assets in browser developer tools.

## Technology

HTML5 · CSS3 · Vanilla JavaScript · SVG · static hosting
