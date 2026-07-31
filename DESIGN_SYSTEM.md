# NOVAIQ — Design System & Architectural Standards

> Complete design system specification, color token hierarchy, component architecture, and interaction standards for the NOVAIQ platform.

---

## 🎨 1. Core Color System (OKLCH Tokens)

The NOVAIQ platform leverages the `oklch()` color space in `css/base/tokens.css` for wide-gamut vibrancy, smooth gradients, and predictable contrast compliance:

```css
:root {
  /* Dark Mode Surfaces */
  --color-bg-primary: oklch(14% 0.02 278);
  --color-bg-secondary: oklch(18% 0.025 278);
  --color-surface: oklch(22% 0.03 278);
  --color-glass-strong: color-mix(in oklch, var(--color-surface), transparent 12%);

  /* Brand Accent Tokens */
  --color-accent: oklch(64% 0.22 278);          /* Electric Purple / Indigo */
  --color-accent-strong: oklch(72% 0.24 278);   /* Bright Violet Glow */
  --color-glow: oklch(75% 0.18 215);            /* Cyan Telemetry Glow */
  --color-highlight: oklch(70% 0.2 150);        /* Emerald Green Status */

  /* Text & Border Tokens */
  --color-text-primary: oklch(98% 0.005 278);
  --color-text-secondary: oklch(78% 0.015 278);
  --color-border: color-mix(in oklch, var(--color-accent), transparent 82%);
}
```

---

## 📐 2. Layout & Container Standards

- **Max Container Width**: `1280px` (`max-width: var(--container-max-width, 1280px)`).
- **Gutter Padding**: `clamp(1rem, 4vw, 2.5rem)`.
- **Single Picture Container Standard**: All image containers (`.industry-hero-visual`, `.industry-picture-frame`, `.practice-visual`) use a single glassmorphism frame:
  - `padding: 0;`
  - `overflow: hidden;`
  - `border-radius: var(--radius-xl, 16px);`
  - `border: 1px solid var(--color-border);`
- **Placeholder Badges**: Text placeholder badges (`.picture-placeholder-tag`) are hidden globally (`display: none !important;`).

---

## ⚡ 3. Component Architecture

### Buttons (`.btn`, `.btn--primary`, `.btn--secondary`)
- **Clip Safety**: All `.btn` elements enforce `position: relative !important; overflow: hidden !important; width: auto; max-width: max-content; align-self: inline-flex; flex: 0 0 auto; box-sizing: border-box;`.
- **Ripple Interaction**: `.btn__ripple` is created on click and clipped strictly inside the button boundary, automatically removed via JS timer.

### Sticky Sub-Navigation Bar (`.lifecycle-subnav-sticky`)
- Sticky position `top: 72px` with `backdrop-filter: blur(16px)` and active hash link tracking (`#solutions`, `#capabilities`, `#architecture`, `#impact`).

---

## 🔄 4. Shared Dynamic Component Engine (`js/components.js`)

All 32 HTML pages import `js/components.js`, which dynamically mounts:
1. **Announcement Bar**: Key announcements and status badges.
2. **Site Header**: Includes Azilen-style mega menu dropdowns for Product Engineering (Sunflower SVG card), Data & AI, Enterprise Practices (Mound SVG card), Industries, and Resources.
3. **Mobile Drawer Navigation**: Touch-friendly navigation drawer.
4. **Global Footer**: Comprehensive site map, practice links, and copyright.

---

## 📊 5. Interactive SVG Technical Architecture Pipeline Standard (PART 03)

Every industry practice page embeds a responsive SVG architecture diagram:
- Standard ViewBox: `viewBox="0 0 800 340"` with `width="100%"` and `height="auto"`.
- Real-time keyframe signal flow lines using `stroke-dasharray: 8, 8;` and CSS animation (`@keyframes flowDash*`).
- Central glowing AI core node with pulsing outer glow (`@keyframes *Glow`).
