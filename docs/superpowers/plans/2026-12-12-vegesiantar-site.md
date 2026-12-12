# Vegesiantar Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, accessible React landing page for Vegesiantar that can be deployed as static assets to Cloudflare Workers and updated later with the owner’s photos.

**Architecture:** A Vite React single-page app renders structured site content from one TypeScript configuration module. Small semantic components own the navigation, image-slot fallback, service cards, and CTA sections. CSS variables implement the approved teal/jade/clay theme and responsive layout; `wrangler.jsonc` serves Vite’s `dist/` assets with SPA fallback.

**Tech Stack:** React 19, TypeScript, Vite, Vitest, Testing Library, CSS, Wrangler static assets.

**Spec:** `docs/superpowers/specs/2026-12-12-vegesiantar-site.md`

## Global Constraints

- Use the accepted Theme B palette: deep teal, jade green, rice cream, and clay red.
- Use local photo slots only until the owner supplies real images.
- Do not hard-code unverified contact details, prices, operating hours, delivery claims, or menu items.
- Do not publish, deploy, or push any code.
- Preserve large text, high contrast, keyboard access, and reduced-motion support.

## Review Focus

- Mobile menu must expose navigation links to keyboard users and close after selection.
- All CTAs must lead to a real, appropriate destination or on-page section; no fake submissions.
- Hero image fallback must remain readable when no photo exists.
- Google Maps link must use the user-supplied URL and open safely in a new tab.
- `npm run build` must produce Cloudflare-deployable `dist/` assets without shipping preview-only assets.

---

### Task 1: Create the testable React project foundation

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/test/setup.ts`, `src/content/site.ts`, `src/content/site.test.ts`, `wrangler.jsonc`, `README.md`

**Interfaces:**
- Produces: `siteContent` data object with `locationUrl`, navigation labels, service copy, and typed photo references for all UI components.

- [ ] **Step 1: Write failing content tests**

Create `src/content/site.test.ts` that asserts the supplied Google Maps URL is present, each of the three offers has a title and description, and every image configuration has non-empty alt text.

- [ ] **Step 2: Run the content test to verify it fails**

Run: `npm test -- --run src/content/site.test.ts`
Expected: FAIL because the project and `siteContent` module do not exist.

- [ ] **Step 3: Implement project configuration and `siteContent`**

Create the Vite/Vitest foundation and define `siteContent` as the only source of copy, links, and future photo paths. Configure `wrangler.jsonc` to serve `./dist` as a single-page application.

- [ ] **Step 4: Run the content test and production build**

Run: `npm test -- --run src/content/site.test.ts && npm run build`
Expected: PASS; Vite emits `dist/`.

### Task 2: Build accessible primitive components from tests

**Files:**
- Create: `src/components/PhotoSlot.tsx`, `src/components/PhotoSlot.test.tsx`, `src/components/SiteHeader.tsx`, `src/components/SiteHeader.test.tsx`

**Interfaces:**
- Consumes: `PhotoReference` and navigation values from `src/content/site.ts`.
- Produces: `PhotoSlot({ photo, priority? })` and `SiteHeader({ links, brandName })`.

- [ ] **Step 1: Write failing component tests**

Test that `PhotoSlot` renders a labeled accessible placeholder when its source is absent and renders an image with the configured alt text when a source exists. Test that the header’s menu button has an accessible expanded state and a navigation link can be selected.

- [ ] **Step 2: Run component tests to verify they fail**

Run: `npm test -- --run src/components/PhotoSlot.test.tsx src/components/SiteHeader.test.tsx`
Expected: FAIL because components do not exist.

- [ ] **Step 3: Implement the minimal components**

Use semantic header/nav elements. The menu must use a button with `aria-expanded`, close when a mobile navigation link is clicked, and work without pointer-only behavior.

- [ ] **Step 4: Run component tests**

Run: `npm test -- --run src/components/PhotoSlot.test.tsx src/components/SiteHeader.test.tsx`
Expected: PASS.

### Task 3: Compose the landing page and responsive theme

**Files:**
- Create: `src/App.tsx`, `src/App.test.tsx`, `src/styles.css`
- Modify: `src/main.tsx`

**Interfaces:**
- Consumes: `siteContent`, `PhotoSlot`, and `SiteHeader`.
- Produces: one semantically sectioned landing page with IDs referenced by navigation and CTAs.

- [ ] **Step 1: Write failing page tests**

Test that the page renders the hero heading and all three offers, that the Maps CTA preserves the configured URL and new-tab safety attributes, and that the catering CTA targets the catering section rather than a fake form.

- [ ] **Step 2: Run page test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL because `App` does not exist.

- [ ] **Step 3: Implement `App` and Theme B styles**

Create sections for hero, vegetarian promise, daily buffet, catering/events, partnership, location, and footer. Implement responsive CSS with wide readable type, visible focus states, no auto-playing animation, and reduced-motion support.

- [ ] **Step 4: Run page tests and full suite**

Run: `npm test -- --run && npm run build`
Expected: PASS; production build completes.

### Task 4: Document local use and Cloudflare handoff

**Files:**
- Modify: `README.md`

**Interfaces:**
- Consumes: `siteContent` photo paths and package scripts.
- Produces: direct instructions for adding owner photos, local development, production build, and manual Cloudflare upload/deploy.

- [ ] **Step 1: Write a failing documentation check**

Add `src/content/readme-contract.test.ts` that reads `README.md` and asserts it includes `npm run dev`, `npm run build`, `npm run deploy`, and the `src/content/site.ts` photo-update path.

- [ ] **Step 2: Run the documentation check to verify it fails**

Run: `npm test -- --run src/content/readme-contract.test.ts`
Expected: FAIL because the required handoff instructions are absent.

- [ ] **Step 3: Write the handoff instructions**

Document that actual images belong in `public/images/` and are enabled by assigning their path and alt text in `src/content/site.ts`; document `npm run build` and the user-controlled `npm run deploy` action.

- [ ] **Step 4: Run the full suite and build**

Run: `npm test -- --run && npm run build`
Expected: PASS.

### Task 5: Rendered responsive verification

**Files:**
- No committed files required unless a verified UI problem is found.

**Interfaces:**
- Consumes: built app served locally.
- Produces: verified desktop and mobile screenshots and a concise QA result.

- [ ] **Step 1: Start the development server**

Run: `npm run dev -- --host 127.0.0.1`
Expected: Vite reports a local URL.

- [ ] **Step 2: Verify the primary flow on desktop and mobile**

Check: app loads → visible hero renders → mobile menu opens/closes → navigation link scrolls to the matching section. Inspect page identity, non-blank content, framework overlay, console errors, and screenshots at desktop and mobile viewport sizes.

- [ ] **Step 3: Fix any discovered UI regression using RED→GREEN tests**

If verification reveals an issue, first reproduce it in a component/page test, confirm RED, make the smallest fix, then rerun the whole suite and build.

## Self-Review

- The plan covers the approved visual direction, all three business offers, photo readiness, accessibility, responsive rendering, static Cloudflare Worker configuration, and non-deployment handoff.
- One source of truth (`siteContent`) prevents unverified operational details from being scattered in components.
- Tests pin content truth, placeholder behavior, accessible navigation, CTA destinations, and deployment handoff text.
- No payment, contact-form, tracking, or deployment behavior is added because none was requested.

