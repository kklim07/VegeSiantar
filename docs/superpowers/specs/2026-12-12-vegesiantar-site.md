# Vegesiantar Website Specification

## Goal

Create a fast, accessible, one-page React marketing website for Vegesiantar, a vegetarian prasmanan restaurant in Pematangsiantar. It must communicate three offers equally clearly: daily vegetarian meals, catering/events, and white-label partnership for people who sell the supplied food under their own brand.

## Accepted Design Direction

- Theme B: deep teal, jade green, rice cream, and clay red.
- Warm, familiar editorial tone: vegetarian food should feel comforting and approachable, not exclusive or clinical.
- Large, high-contrast type and large touch targets for customers of all ages, including older visitors.
- Page direction approved in the interactive preview: simple top navigation; photograph-led hero; vegetarian proof strip; three service paths; partnership call-to-action; location/contact ending.

## Content Scope

- Hero: “Vegetarian yang terasa seperti rumah.”
- Explain that Vegesiantar is vegetarian prasmanan food.
- Explain catering and event availability.
- Explain the partnership offer: Vegesiantar supplies ready-to-sell vegetarian food and partners may use their own brand.
- Link users to the supplied Google Maps short link for location/directions.
- Do not publish unverified phone numbers, operating hours, prices, emails, menu items, or delivery claims.

## Images

- The user will supply original restaurant and food photos later.
- Until then, use tasteful, clearly intentional local image slots rather than fabricated restaurant imagery.
- Centralize photo filenames and alt text in a content configuration file so supplied images can replace placeholders without redesigning the page.

## Interactions

- Desktop navigation scrolls to the matching section.
- Mobile navigation can open and close accessibly.
- Primary location button opens the supplied Google Maps destination in a new tab.
- Other CTAs scroll to their relevant on-page information; do not simulate a booking or contact submission without a real destination.

## Technical Constraints

- React 19, TypeScript, Vite, and lightweight project-local CSS only.
- No external tracking, payments, database, or contact form backend.
- Build output is `dist/`.
- Cloudflare Workers static-assets deployment configuration must support future SPA paths.
- Do not publish or deploy; the user will upload/deploy to Cloudflare Workers.

## Quality Requirements

- Keyboard-accessible navigation and mobile menu.
- Semantic headings, landmarks, link labels, and image alt text.
- Responsive desktop and mobile layout.
- Honor reduced-motion preference.
- Page remains useful before restaurant photos arrive.

