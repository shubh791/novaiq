# NeuroSoft Editing Guide

## Shared layout source

`index.html` is the source of truth for the shared header, mobile drawer, shared footer, and AI assistant. `js/components.js` loads those sections into standalone pages when the site is served from a web server.

Do not duplicate shared-layout edits across every page. Make them in `index.html`, then test a standalone page such as `about.html` or `contact.html` through a local server.

## Header and mobile navigation

- Desktop navigation: `.site-header__links`
- Mobile drawer: `.mobile-menu-panel`
- Header styles: `css/layout/header.css`
- Mobile overrides: `css/custom/mobile-premium.css`

When adding a navigation route, add it to both desktop and mobile navigation. Keep the mobile drawer working at 320px, 375px, 480px, 768px, and 1024px.

## Footer and contact details

Update these two files together whenever contact information changes:

- `index.html`: shared footer
- `contact.html`: contact-page office and email details

Current values:

- Head office: 1284, 2nd Floor, 5th Block, HBR Layout, Service Road, Outer Ring Road, Bengaluru, Karnataka 560043, India.
- Gurgaon office: Unitech Cyber Park 2, 3rd Floor, Tower-B, Unitech Cyber Park, Sector - 39, Gurgaon 122002.
- Support: `support@neurosoft.co.in`

The footer uses `.site-footer__office`, `.site-footer__contact`, and `.site-footer__contact-icon`. Preserve its semantic `address` elements and the `mailto:` support link.

## Brand settings

- Wordmark: `NeuroSoft`
- Tagline: `Engineering Enterprise Intelligence`
- Favicon and shared icon: `/favicon.ico`
- Assistant name: `NeuroSoft AI`

Update user-facing brand copy, page titles, meta descriptions, and accessible labels together. Do not rename existing local-storage or custom-event keys unless the related JavaScript migration is planned and tested.

## Assets

Assets in `assets/images/` are shared across industry, capability, resource, and mega-menu pages. Before removing any asset, search every `.html`, `.css`, and `.js` file for its path. Do not remove a file merely because it is not visible on the homepage.

## Verification before release

1. Serve from the project root using a static server.
2. Visit `index.html`, `contact.html`, and at least one industry/resource page.
3. Check shared header/footer, mobile drawer, support link, favicon, and light/dark modes.
4. Test keyboard navigation and reduced-motion behavior.
5. Run `git diff --check`.
