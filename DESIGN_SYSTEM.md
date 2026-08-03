# Neuron Technologies Design System

## Brand foundations

- **Brand name:** Neuron Technologies
- **Positioning:** Engineering Enterprise Intelligence
- **Primary support contact:** `support@neurontechnologies.co.in`
- **Brand mark:** `favicon.ico`, reused in the shared header and footer.

The product uses the existing OKLCH token system in `css/base/tokens.css`. Use token variables instead of introducing hard-coded colors, sizes, or shadows.

## Layout system

- Use `.container` for content alignment and the project’s existing fluid gutter tokens.
- Use CSS Grid for page-level column arrangements and Flexbox for component alignment.
- Keep responsive layouts single-column first, then add columns at the existing breakpoints.
- Prevent horizontal overflow at all viewport widths.

## Shared header

- The shared header source is in `index.html`; standalone pages receive it through `js/components.js`.
- Desktop navigation is visible from `1100px` upward.
- Below `1100px`, use the hamburger and the `.mobile-menu-panel` drawer.
- Below `480px`, keep the wordmark, favicon mark, and hamburger visible; hide only the duplicate header theme control because the drawer includes a theme control.
- The drawer must remain scrollable within the viewport and preserve keyboard access.

## Shared footer

The shared footer contains four sections:

1. Neuron Technologies brand mark and enterprise-intelligence description.
2. Gurgaon office address in Gurugram.
3. Chennai office address in Chennai.
4. Contact card with the support email.

Use the location and email SVG icons already in the footer markup. On desktop, address/contact columns use a left divider; on smaller screens they stack without dividers. The support email must remain a semantic `mailto:` link and wrap safely on narrow screens.

## Interaction and accessibility

- Preserve semantic landmarks, headings, labels, and existing `aria-*` attributes.
- All interactive controls require visible keyboard focus.
- Respect `prefers-reduced-motion` and avoid motion that is necessary to understand content.
- Use touch targets of at least 38px in the mobile navigation.
- Images require meaningful `alt` text; decorative images use empty `alt` text.

## Theme rules

- Maintain parity between light and dark themes.
- Use token-driven `color-mix()` and existing accent variables for new states.
- Verify footer text, dividers, icons, and contact card contrast in both themes.

## Asset policy

- Do not delete an asset based only on a single-page scan.
- Search all `.html`, `.css`, and `.js` files before removing an asset.
- Keep `favicon.ico` at the repository root; it is used as both the browser favicon and shared brand mark.
