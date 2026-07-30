# NOVAIQ design system

## Architecture and cascade

The site is static HTML. Stylesheet order in `index.html` is intentional: base tokens and primitives load first, components/layout follow, section styles load next, and `css/base/premium.css` is the final shared refinement layer.

| Area | Ownership |
|---|---|
| Foundation | `css/base/tokens.css`, reset, typography, utilities |
| Components | `css/components/` |
| Header and footer shell | `css/layout/` |
| Homepage chapters | `css/sections/` |
| Standalone company/legal pages | `css/pages.css` |
| Stable behavior | `js/main.js` |
| Optional pointer effects | `js/effects.js` |

## Theme and layout

Use semantic token properties instead of raw colors: surfaces use `--color-bg-*`, `--color-surface`, and `--color-glass-*`; type uses `--color-text-*`; accents use `--color-accent*` and `--color-glow*`. Dark mode is `html[data-theme="dark"]` and the persisted key is `novaiq-theme`.

`.container` controls width and gutters. `.grid-split` becomes a 12-column grid at 900px. Every grid child must keep `min-width: 0` to avoid horizontal overflow.

## Homepage chapter ownership

- Hero: `css/sections/hero.css`; HTML/CSS orchestration visual with CSS dashboard modules.
- Enterprise AI: `#enterprise-ai` and `css/sections/enterprise-ai.css`; 5/7 desktop split, architectural map, and five-button selector. `initEnterpriseAiSelector()` in `js/main.js` synchronizes active button, node, title, and description.
- Capabilities: `#capabilities`; `css/sections/capabilities.css`; do not alter carousel markup or `initCapabilityCarousel()` data synchronization without updating both.
- Closing CTA: `.site-footer__closing`; its illustration is inline SVG and the active illustration rules live in `css/sections/contact.css`.

## Navigation

Header dropdowns use `.site-header__dropdown-item.is-open`. `initDropdownNavigation()` handles click toggling, outside-click closure, Escape, and `aria-expanded`. Add homepage links as anchors in both desktop and mobile navigation so smooth scroll and active-link tracking continue to work.

## Standalone pages

Company pages (`about.html`, `careers.html`, `contact.html`, `privacy.html`) and legal pages (`terms.html`, `cookies.html`, `accessibility.html`) reuse foundation, header/footer, premium, and `pages.css`. Their brand treatment references `favicon.ico` from `pages.css` and includes the NOVAIQ tagline.

## Motion and accessibility

Use the transition tokens and `--ease-out-expo`. `motion.css` globally reduces nonessential motion under `prefers-reduced-motion`. Decorative visuals are `aria-hidden`; interactive selector items are native buttons with visible focus styles and keyboard support.
