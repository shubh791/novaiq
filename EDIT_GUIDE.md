# NOVAIQ edit guide

## Homepage content

All homepage content is in `index.html`. Use the section comments or IDs to locate edits:

| Search | Area |
|---|---|
| `SECTION: HERO` | Hero |
| `SECTION: SERVICES` | Services |
| `id="enterprise-ai"` | Enterprise AI Development |
| `SECTION: FEATURED CAPABILITY` | Capabilities carousel |
| `SECTION: PLATFORM OVERVIEW` | Platform |
| `SECTION: FOOTER` | Closing CTA and footer links |

Preserve classes, IDs, and `aria-*` attributes when changing copy.

## Enterprise AI chapter

The selector buttons use `data-enterprise-area`, `data-title`, and `data-description`. Keep these in sync with the matching `data-enterprise-node` in the visual. `js/main.js → initEnterpriseAiSelector()` controls activation. Edit visual layout only in `css/sections/enterprise-ai.css`.

## Capabilities carousel

`capabilityData` in `js/main.js` is the runtime source of truth. Update `eyebrow`, `title`, `description`, `bullets`, `image`, and `alt` together. Preserve the five radio IDs and direct image stage markup.

## Navbar

Add a homepage anchor to both `.site-header__links` and `.mobile-menu-panel`. Dropdown top-level links require the existing `site-header__dropdown-toggle` class and matching `aria-controls`. Do not bypass `initDropdownNavigation()` with custom click handlers.

## Footer and standalone pages

Company links point to `about.html`, `careers.html`, `contact.html`, and `privacy.html`. Legal links point to `privacy.html`, `terms.html`, `cookies.html`, and `accessibility.html`.

Standalone pages share `css/pages.css`. Keep their existing foundation/header/footer/premium stylesheet links and their `favicon.ico` brand treatment. Keep page changes lightweight; do not load homepage-only assets or add a framework.

## Verification

Test desktop, tablet, and mobile widths; light and dark modes; keyboard operation; and `prefers-reduced-motion`. For JavaScript edits run `node --check js/main.js`. Confirm no horizontal scrolling and that footer links resolve to local pages.
