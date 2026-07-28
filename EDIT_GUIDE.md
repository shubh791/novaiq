# Edit Guide

A plain-language guide to changing the NOVAIQ homepage without needing to understand HTML or CSS in depth. Every instruction below tells you **what to search for** and **which file to open** so you can jump straight to the right spot in any text editor (Ctrl+F / Cmd+F).

> **Rule of thumb:** you can safely change anything *between* tags — the words a visitor reads. Avoid changing anything *inside* angle brackets (`<...>`) unless this guide tells you to — that's what keeps the page working and looking right.

---

## How the site is organized

**All page content lives in one file: `index.html`.** Open it and search for `SECTION:` — you'll find landmark comments that divide the page top to bottom, in the order they appear on screen:

| Search for this exact text | Finds |
|---|---|
| `SECTION: BOOT SEQUENCE` | The brief "system boot" splash shown once per tab session before the hero appears |
| `SECTION: ANNOUNCEMENT BAR` | The dismissible bar at the very top |
| `SECTION: HEADER / NAVIGATION` | Logo, menu links, theme (light/dark) toggle, "Contact Us" button |
| `SECTION: HERO` | The big introductory headline + hero image |
| `SECTION: SERVICES` | "Six disciplines, one intelligence layer" — the hub-and-node diagram |
| `SECTION: FEATURED CAPABILITY` | "Decision intelligence, operationalized" — the 5-slide carousel |
| `SECTION: PLATFORM OVERVIEW` | "Infrastructure that grows ahead..." block |
| `SECTION: HOW IT WORKS` | The four-step Observe → Automate workflow |
| `SECTION: FOOTER` | Closing statement (this is also the "Contact" section, `id="contact"`), link columns, legal bar |
| `SECTION: AI ASSISTANT` | The floating chat widget, bottom-right |
| `SECTION: CUSTOM CURSOR` | The decorative cursor markup at the very end of `<body>` |

Each section is also wrapped in `<!-- ═══ ... ═══ -->` banner comments, so scrolling through the file you'll always know which part of the page you're looking at.

**Styling is split across 22 files under `css/`** instead of one big stylesheet — `css/base/`, `css/components/`, `css/layout/`, `css/sections/`. You will rarely need to open these just to change text (that's all in `index.html`), but you will need them to change colors, spacing, or image sizing. See "Changing colors, fonts, or spacing" below, and `DESIGN_SYSTEM.md` for the full file map.

**Interactive behavior (smooth scrolling, animations, the theme toggle, the back-to-top button) lives in `js/main.js`.** The custom cursor, magnetic buttons, 3D tilt, and scroll parallax live in a separate file, `js/effects.js`. You shouldn't need to touch either file for content edits — everything in them reacts to existing HTML classes/IDs/attributes rather than containing any text a visitor reads.

### Light/dark mode

A sun/moon button in the header (and in the mobile menu) lets visitors switch themes; it defaults to their device's own light/dark preference and remembers whichever they pick. There's no separate content to edit here — every color on the page is already theme-aware. To change what dark mode actually looks like, see `DESIGN_SYSTEM.md → "Theming: light/dark mode"` and edit the `:root[data-theme="dark"]` block in `css/base/tokens.css`, not individual section files.

---

## Common edits

### Change any heading or paragraph text
Find the section using the table above, then look for text sitting between a tag and its closing tag, e.g.:

```html
<h1 id="hero-heading" class="hero__heading">
  Decision intelligence, engineered for
  <span class="hero__heading-accent">enterprise scale</span>.
</h1>
```

Only replace the words — never delete the `<h1 ...>`, `<span ...>`, or their closing tags (`</h1>`, `</span>`). The `<span class="hero__heading-accent">` wraps the part of the headline that shows in the orange accent color; keep that wrapper around whichever words you want highlighted.

### Change a button's label or destination
Every button looks like this:

```html
<a class="btn btn--primary" href="#contact">
  Book Consultation <span aria-hidden="true">&rarr;</span>
</a>
```

- To change the label, edit the words before `<span aria-hidden="true">`.
- To change where it links: `href="#contact"` scrolls to the footer's closing CTA; `href="#platform"`, `href="#services"`, `href="#capabilities"`, `href="#how-it-works"`, `href="#home"` scroll to those sections. To link to a real page instead, replace with a full URL, e.g. `href="https://novaiq.com/contact"`.
- Leave `<span aria-hidden="true">&rarr;</span>` alone — it's the small arrow icon, and `aria-hidden="true"` tells screen readers to skip it since it's decorative.
- `class="btn btn--primary"` controls the button's *look* (solid orange fill, and a click "ripple" from `js/main.js`). Don't remove `btn`.

### Change navigation links
Search for `SECTION: HEADER / NAVIGATION`. The six links (Home, Services, Capabilities, AI Platform, How It Works, Contact) appear **twice** — once for desktop (`<ul class="site-header__links">`), once inside `<div class="mobile-menu-panel">` for the mobile menu. Update both copies together so desktop and mobile stay in sync.

**Every nav link must point to a real `id`** that exists somewhere on the page (`#home`, `#services`, `#capabilities`, `#platform`, `#how-it-works`, `#contact`). If you add a brand-new section, give it a unique `id` on its `<section>` tag first, then point a nav link at `#that-id`. Don't point a link at an `id` that doesn't exist — it'll just do nothing when clicked, and `js/main.js`'s active-highlighting won't find it either.

The footer's own link columns (Company, Solutions, Resources, Connect) are a separate, independent list — they're a sitemap, not the primary nav, and can point anywhere (including `#` placeholders for pages that don't exist yet, like Careers or Privacy).

### Replace an image
Three spots on the page use real images; all live under `assets/images/`:

| Section | File(s) to replace | Expected size |
|---|---|---|
| Hero (right side) | `assets/images/hero/novaaih.png` | Any size works — `object-fit: contain` shows the whole image without cropping, but a roughly 3:2 (landscape) image will fill the space most cleanly. |
| Featured Capability carousel (5 slides) | `assets/images/capabilities/predectivemodeling.png`, `autonomousworkflow.png`, `realtime.jpg`, `adaptive-demand.jpg`, `multicloud.jpg` | Any size — `object-fit: cover` crops to fill a 16:10 box, so all five look consistent regardless of source size. |
| Footer closing CTA (this is the "Contact" section) | `assets/images/contact/novaaiq.png` | Same as hero — `contain`, no cropping, ~3:2 looks best. |

**To swap an image, just replace the file with the same name** (keep the same filename and folder) — nothing in `index.html` or the CSS needs to change. To use a *different* filename, search `index.html` for the old filename (e.g. search `novaaih.png`) and update the `src="..."` attribute on that `<img>` tag.

Avoid spaces in image filenames (use `-` instead, e.g. `adaptive-demand.jpg` not `adaptive demand.jpg`) — spaces in a `src` path can break in some contexts.

### Update the copyright year or company details
Search for `&copy; 2026 NOVAIQ`. That single line in the footer is the entire copyright notice.

### Change the boot sequence's status lines
Search for `SECTION: BOOT SEQUENCE`. The three lines ("Initializing NOVAIQ systems", "Authenticating secure channel", "System online") are plain text inside `<span class="boot__line" style="--boot-index: N;">`. Edit the words freely; leave the `style="--boot-index: …"` attribute alone — it controls the stagger timing (each line waits `N × 0.35s` before fading in), and removing it would make all the lines appear at once.

### Things marked `aria-hidden="true"` — leave the structure alone
Several elements across the page (background glows, the Platform section's connecting-line diagram, the Services hub-and-node diagram's SVG paths, floating chips, decorative dots, message avatars in the AI assistant) are purely visual and carry `aria-hidden="true"`. You can restyle their *colors* via tokens (see `DESIGN_SYSTEM.md`), but changing their HTML structure risks breaking the layout — many of these use precise percentage-based positioning to line up with each other and with an SVG in the same section.

---

## Changing colors, fonts, or spacing site-wide

Don't hunt through `index.html` for colors — there aren't any there. Every color, font size, and spacing value lives in one place: `css/base/tokens.css`, inside the `:root { ... }` block.

For example, to change the accent color used on buttons, badges, and highlights everywhere on the site, change this one line:

```css
--color-accent: oklch(68% 0.14 55);
```

Every button, badge, and highlight on the page will update automatically — you never need to find and replace a color multiple times, and it doesn't matter that the styling is split across 22 files, since all of them read from this same file. See `DESIGN_SYSTEM.md` for the full token reference and what each one controls.

To change one specific section's look only (not site-wide), open its file under `css/sections/` (e.g. `css/sections/platform.css` for the Platform diagram) rather than editing tokens.

---

## What *not* to change without a developer

- Anything inside `.platform__diagram`, `.platform__panel`, `.services__network`, or `.workflow__connector` (`css/sections/platform.css`, `css/sections/services.css`) — these use precise percentage-based and rotational positioning, some of it synced to matching coordinates in an inline `<svg>`, to draw the orchestration/hub diagrams and the workflow connector lines. Small edits can visibly misalign them.
- The `#announcement-dismiss`, `#mobile-menu-toggle`, `#ai-assistant-toggle`, and `#capability-slide-N` checkboxes/radios and their matching `<label>` elements — these are how the dismissible bar, mobile menu, AI assistant, and carousel work *without* any JavaScript. Removing one breaks that feature even with `js/main.js` loaded, since the script builds on top of them rather than replacing them.
- The `data-theme-toggle` attribute on the two theme-toggle buttons (header + mobile menu), the `data-boot` attribute on the boot overlay, and the `data-tilt`/`data-parallax`/`data-cursor-hover`/`.magnetic`/`.glitch-text` markers scattered across the page — `js/main.js` and `js/effects.js` both select elements by these, not by their visible class names alone. Removing one silently turns off that element's effect rather than causing an error.
- The three inline `<script>` blocks near the top of `<head>`/`<body>` (theme detection, boot-sequence session flag, cursor pointer/motion check) — each is deliberately synchronous and positioned before the content it affects, so removing or `defer`-ing one reintroduces the exact flash-of-wrong-state it exists to prevent.
- The `<link rel="stylesheet">` tags in `index.html`'s `<head>` — their **order** matters (later files can override earlier ones), not just their presence. `css/base/effects.css` in particular must stay last. Don't reorder them without checking `DESIGN_SYSTEM.md`'s "CSS architecture" section first.
- Class names (the `class="..."` attribute) and `id` attributes referenced by a nav link, a JS selector, or an SVG's `<linearGradient id="...">`/`stroke="url(#...)"` pair. Renaming one half of a linked pair without the other breaks the connection.
