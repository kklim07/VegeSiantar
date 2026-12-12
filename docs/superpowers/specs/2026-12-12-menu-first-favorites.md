# Menu-first Vegesiantar redesign — design specification

## Goal

Replace the generic landing-page treatment with a restrained, menu-first restaurant experience. The home page should feel authentic and easy to scan; the full favorite-menu list must live at `/favoritesmenu`.

## Accepted visual direction

- Treat the site like an editorial restaurant menu: menu-paper off-white, ink forest-green type, tomato-red primary action, hairline rules, small or square corners, and generous whitespace.
- Use serif type only for display headings and a clean sans-serif for body copy and controls.
- Remove visual signals that made the previous version feel generic: gradients, glow effects, decorative blobs, emoji symbols, rotated media, repeated offer-card grids, and oversized ornamental image containers.
- The visual concepts are preview-only references, not production assets:
  - `/Users/klim/.codex/generated_images/01a148c6-a9c3-7453-840d-8ab30f9a78b9/exec-6256019f-3591-45c2-8074-5a8905551932.png`
  - `/Users/klim/.codex/generated_images/01a148c6-a9c3-7453-840d-8ab30f9a78b9/exec-b4abcdde-1828-47b9-ad82-0667facf37eb.png`

## Information architecture

### `/`

1. Quiet header with a clear Menu Favorit link and contact action.
2. Concise hero: `Vegetarian yang terasa seperti rumah.`
3. A short buffet introduction.
4. Calm Katering & Acara and Kemitraan strips.
5. A contact section and footer.

The home page links to `/favoritesmenu`; it does not duplicate the full favorite-menu list.

### `/favoritesmenu`

1. A simple `Menu Favorit` title and general intro: `Koleksi menu vegetarian Vegesiantar.`
2. A numbered vertical list. Every row has one 4:3 photo, title, and description, separated by fine rules. It is a list, not a card grid.
3. A concise contact section at the bottom.

No visible B2B, reseller, franchise, pricing, MOQ, or supply-language is allowed on this route. The layout should be professional and work for the owner’s intended audience without stating that audience publicly.

## Content contract

- Store all navigation, contacts, menu rows, and photo metadata in `src/content/site.ts`.
- A `FavoriteMenu` has an `id`, `title`, `description`, and a `PhotoReference`.
- The owner has not supplied dish names, descriptions, or photos yet. Seed four clearly temporary, non-claiming entries (`Menu favorit 01` through `Menu favorit 04`) and photo slots. They must be replaced before public promotion; do not invent dishes or food imagery.
- Keep photo `src` optional. Original assets later go in `public/images/` and only need a config update.
- Contacts use exactly:
  - phone/tel: `+62 821-7804-7070` / `tel:+6282178047070`
  - WhatsApp: `https://wa.me/6282178047070`
  - Instagram: `https://www.instagram.com/rmsiantarvegetarian/`
  - current Google Maps URL: `https://maps.app.goo.gl/cz4yLx5sRDxZMQPJ6`

## Routing and interaction contract

- `/favoritesmenu` renders the dedicated page after a direct load and after activating home-page/header links.
- Any other path renders the home page rather than a blank page.
- Retain Cloudflare Workers static-asset SPA fallback so direct deployment URL visits work.
- Contact actions are real links: phone/WhatsApp/Instagram/Maps. External links open safely with `target="_blank"` and `rel="noreferrer"`; the tel link stays in the same context.

## Accessibility and responsive behavior

- Keep semantic headings, landmark regions, a skip link, visible keyboard focus, readable contrast, and 44px-or-larger tap targets.
- The favorite list is one column on every screen; it compresses from `number + image + copy` into a compact image-above-copy list on mobile without hidden content or horizontal overflow.
- Respect `prefers-reduced-motion`.

## Non-goals

- No ordering, payment, inventory, filtering, or backend form.
- No fabricated dishes, reviews, prices, menu availability, or imagery.
- No deployment, domain change, or push.
