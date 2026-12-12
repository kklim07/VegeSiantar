# Menu-first Favorites Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign Vegesiantar into a professional menu-first site and add the `/favoritesmenu` route with photo-ready favorite-menu rows and real contact actions.

**Architecture:** Keep the existing React/Vite application dependency-free. Centralize data in `siteContent`, introduce focused page and section components, and select the two-page surface from `window.location.pathname` so the existing Cloudflare SPA fallback continues to support direct loads.

**Tech Stack:** React 19, TypeScript, Vite, Vitest, Testing Library, plain CSS, Cloudflare Workers static assets.

**Spec:** `docs/superpowers/specs/2026-12-12-menu-first-favorites.md`

## Global Constraints

- Implement only the accepted menu-first visual direction and preserve its general public copy.
- Do not add food claims, prices, MOQ, reseller/franchise wording, or AI/stock food imagery.
- Keep all editable menus, contacts, navigation, and photo paths in `src/content/site.ts`.
- `/favoritesmenu` must work after a direct load and the default route must remain usable for unexpected paths.
- Preserve accessible keyboard navigation, reduced-motion support, readable contrast, and mobile one-column list behavior.
- Do not deploy, push, or merge this branch.
- For this execution environment, run checks through `vegesiantar_node=/Users/klim/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node`.

## Review Focus

- Direct `/favoritesmenu` loads must not render the home page or a blank shell; Task 2 adds a pathname test.
- Favorite rows need title, description, and an image label even before photos arrive; Task 1 adds contract tests.
- Phone, WhatsApp, Instagram, and Maps must use exact owner-provided destinations; Task 1 and Task 2 add href tests.
- The redesign must not leak B2B/reseller language into the public favorites page; Task 2 asserts the visible page copy.
- Narrow screens must not create horizontal overflow or hide list content; Task 3 verifies a mobile browser viewport.

---

### Task 1: Favorite-menu and contact content contract

**Files:**
- Modify: `src/content/site.ts`
- Modify: `src/content/site.test.ts`
- Modify: `src/components/PhotoSlot.tsx`
- Modify: `src/components/PhotoSlot.test.tsx`

**Interfaces:**
- Produces: `FavoriteMenu`, widened `PhotoReference`, `siteContent.favorites`, and `siteContent.contact` for page components.
- Consumes: existing optional-`src` `PhotoSlot` rendering behavior.

- [ ] **Step 1: Write failing content-contract tests**

Add tests that require four favorite entries with non-empty title, description, and photo alt text; exact normalized phone, WhatsApp, and Instagram URLs; and no reseller/franchise terms in the favorite entries.

- [ ] **Step 2: Run the focused tests to verify they fail**

Run: `vegesiantar_node=/Users/klim/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node; "$vegesiantar_node" node_modules/vitest/vitest.mjs run src/content/site.test.ts`

Expected: FAIL because `favorites` and `contact` do not exist.

- [ ] **Step 3: Implement the typed content contract in `src/content/site.ts`**

Define `FavoriteMenu` and `ContactDetails`, widen `PhotoReference.id` to support menu items, add four non-claiming temporary menu rows, contact links, and updated navigation metadata. Preserve optional photo sources.

- [ ] **Step 4: Run focused tests to verify they pass**

Run: `vegesiantar_node=/Users/klim/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node; "$vegesiantar_node" node_modules/vitest/vitest.mjs run src/content/site.test.ts src/components/PhotoSlot.test.tsx`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/content/site.ts src/content/site.test.ts src/components/PhotoSlot.tsx src/components/PhotoSlot.test.tsx
git commit -m "add favorites and contact content contract"
```

### Task 2: Two-page React composition and real contact links

**Files:**
- Create: `src/components/FavoritesMenuList.tsx`
- Create: `src/components/ContactSection.tsx`
- Create: `src/pages/HomePage.tsx`
- Create: `src/pages/FavoritesMenuPage.tsx`
- Modify: `src/App.tsx`
- Modify: `src/components/SiteHeader.tsx`
- Modify: `src/App.test.tsx`
- Create: `src/components/FavoritesMenuList.test.tsx`
- Create: `src/components/ContactSection.test.tsx`
- Modify: `src/components/SiteHeader.test.tsx`

**Interfaces:**
- Consumes: Task 1 `siteContent.favorites`, `siteContent.contact`, `PhotoReference`, and navigation metadata.
- Produces: `FavoritesMenuList` and `ContactSection`, plus home/favorites route rendering for Task 3 styling.

- [ ] **Step 1: Write failing component and route tests**

Test that every favorite renders its title, description, and image label; `/favoritesmenu` shows the general `Menu Favorit` page; `/unknown` renders the home hero; home/header links point to `/favoritesmenu`; and contact actions use exact safe hrefs.

- [ ] **Step 2: Run the focused tests to verify they fail**

Run: `vegesiantar_node=/Users/klim/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node; "$vegesiantar_node" node_modules/vitest/vitest.mjs run src/App.test.tsx src/components/FavoritesMenuList.test.tsx src/components/ContactSection.test.tsx src/components/SiteHeader.test.tsx`

Expected: FAIL because the new pages/components and route behavior do not exist.

- [ ] **Step 3: Implement the page components and lightweight path routing**

Create the focused components, render `FavoritesMenuPage` only for `window.location.pathname === '/favoritesmenu'`, make other paths render `HomePage`, and update the header to use a normal route link on either page. Link the home CTA to `/favoritesmenu`; render contact links with the specified safety behavior.

- [ ] **Step 4: Run focused tests to verify they pass**

Run: `vegesiantar_node=/Users/klim/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node; "$vegesiantar_node" node_modules/vitest/vitest.mjs run src/App.test.tsx src/components/FavoritesMenuList.test.tsx src/components/ContactSection.test.tsx src/components/SiteHeader.test.tsx`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/App.test.tsx src/components src/pages
git commit -m "add favorites menu route and contact actions"
```

### Task 3: Menu-paper visual system and responsive QA

**Files:**
- Modify: `src/styles.css`
- Modify: `src/styles.test.ts`
- Modify: `README.md`
- Modify: `src/content/readme-contract.test.ts`

**Interfaces:**
- Consumes: Task 2 semantic class names and page structures.
- Produces: the accepted visual language and a photo-replacement handoff for the owner.

- [ ] **Step 1: Write failing style and handoff tests**

Extend the style contract with the new menu-paper tokens and favorite-list selectors. Update the README contract test if its exact command/path expectations change.

- [ ] **Step 2: Run the focused tests to verify they fail**

Run: `vegesiantar_node=/Users/klim/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node; "$vegesiantar_node" node_modules/vitest/vitest.mjs run src/styles.test.ts src/content/readme-contract.test.ts`

Expected: FAIL because the new visual tokens and photo/menu handoff are absent.

- [ ] **Step 3: Replace the generic style system and update the handoff guidance**

Implement the reference design with open page bands and a hairline-separated list, rather than cards or gradients. Ensure 44px target sizes, high-contrast buttons, image aspect ratios, one-column mobile behavior, and reduced motion. Document the `siteContent.favorites[*].photo.src` update path in the README.

- [ ] **Step 4: Run the full automated suite and production build**

Run: `vegesiantar_node=/Users/klim/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node; "$vegesiantar_node" node_modules/vitest/vitest.mjs run && "$vegesiantar_node" node_modules/typescript/bin/tsc --noEmit && "$vegesiantar_node" node_modules/vite/bin/vite.js build`

Expected: all tests PASS and `dist/` builds successfully.

- [ ] **Step 5: Run browser fidelity QA**

Start Vite locally. At desktop and mobile widths, verify the home route, `/favoritesmenu`, direct route reload, favorite list, real contact links, no console errors, and no horizontal overflow. Compare the browser screenshots with the accepted concept references and record any material deviation in the SDD ledger.

- [ ] **Step 6: Commit**

```bash
git add src/styles.css src/styles.test.ts README.md src/content/readme-contract.test.ts
git commit -m "redesign Vegesiantar menu experience"
```

## Self-review

- The plan maps every route, content, visual, contact, accessibility, and non-goal requirement in the specification to a task.
- Task 1 produces the typed content contract Task 2 consumes; Task 2 produces stable semantic sections Task 3 styles.
- Route fallbacks, public-copy restrictions, exact contact links, menu-row semantics, and mobile overflow all have an explicit automated or browser check.
- The plan intentionally avoids a router dependency, generated production assets, and data claims not supplied by the owner.
