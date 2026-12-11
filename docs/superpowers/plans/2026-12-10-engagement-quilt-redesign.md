# Engagement Quilt Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the live DeCorte Industries site a quilt-based visual identity (pieced blocks, one Signal stitch to Contact) on the fixed brand, replacing the data-pipeline look.

**Architecture:** Three small presentational Astro components (`Stitch`, `QuiltBlock`, `Quilt`) fed by a typed local data module (`src/lib/quilt.ts`). Brand tokens stay in `tailwind.config.mjs`; quilt-specific CSS (seams, brackets, stitch draw, reduced-motion) lives in `src/styles/global.css`. Pages are restyled one by one on top of batch 1; no routes, copy or Sanity schema change.

**Tech Stack:** Astro 4, TypeScript, Tailwind CSS 3. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-10-engagement-quilt-redesign-design.md`

## Global Constraints

- Brand tokens only: Ink `#1B2430`, Paper `#F5F6F3`, Smoke `#5B6472`, Signal `#3457A0`, Signal light `#EDF1FA`, Signal dark `#1F3567`. Fonts: Space Grotesk (headlines), IBM Plex Sans (body), IBM Plex Mono (labels). Logo mark unchanged.
- Bronze, Silver, Gold are data-tier colours and are not used as quilt fabric colours.
- Signal is the only accent: links, buttons, focus, and the stitch.
- No gradients, glows or shadows. Flat fills and ruled seams.
- No prices. No invented clients, logos, testimonials or metrics. Never name the travel-industry client; never mention lost baggage. Bookkeeping disclaimer stays beside bookkeeping mentions. The repo is public.
- No new runtime dependencies (Vitest as a devDependency only, Task 1). No Sanity schema changes. Routes and batch 1 copy unchanged.
- Any new microcopy is marked `INVENTED COPY: review` in source.
- `prefers-reduced-motion`: stitch drawn static, no hover animation required.
- Mobile (below 768 px): single column, engineering blocks then small-business blocks, stitch as a vertical line at the left.
- `npm run build` (runs `astro check`) must pass with 0 errors after every task.

## Review Focus

- Keyboard-only user: every block link shows a visible focus indicator (the corner brackets) and tab order follows reading order.
- Reduced-motion user: stitch visible and complete, nothing animates.
- Sanity unconfigured (the default): build and pages render from local data with no network call.
- Narrow viewport (320 px): no horizontal scroll, block text not clipped.
- Long service/case-study titles wrap inside a block without overflowing the seam.

Task 1 adds Vitest (devDependency, approved by Jason 2026-12-11) with `"test": "vitest run"` for the data module. Every other task's check is `npm run build` plus the named browser checks (`npm run dev`). `npm test` must pass after every task.

---

### Task 1: Quilt data and stitch/block primitives

**Files:**
- Create: `src/lib/quilt.ts`, `src/lib/quilt.test.ts`, `src/components/Stitch.astro`, `src/components/QuiltBlock.astro`
- Modify: `src/styles/global.css`, `package.json` (add `vitest` devDependency and `test` script), `package-lock.json`

**Interfaces:**
- Produces: `export type QuiltFamily = 'engineering' | 'small-business'`; `export interface QuiltBlockData { title: string; label: string; href: string; family: QuiltFamily }`; `export const quiltBlocks: QuiltBlockData[]`; `QuiltBlock.astro` props `{ block: QuiltBlockData; size?: 'sm' | 'lg' }`; `Stitch.astro` props `{ orientation?: 'horizontal' | 'vertical' }`.

- [ ] **Step 0:** `npm install -D vitest`; add script `"test": "vitest run"`. Write `src/lib/quilt.test.ts` first, asserting: `quiltBlocks.length === 8`; four blocks per family; every block has non-empty `title`, `label`, and an `href` starting with `/`; no title or label matches `/\$|price|baggage/i`. Run `npm test` and confirm it fails (module missing), then continue.
- [ ] **Step 1:** In `src/lib/quilt.ts` define the types above and `quiltBlocks` with exactly eight entries, taken from the live home page door items, four per family (engineering: Data engineering, Python backend, AWS cloud, Fractional data engineer; small-business: Books and payroll cleanup, AI automation and SOPs, Websites, SEO). `label` is a Mono caption such as `engineering / 01`. `href` points to `/services` (batch 2 slugs are applied after PR #4 merges; see Task 6).
- [ ] **Step 2:** Add to `global.css`: `.quilt-block` (flat fill, 1px Ink/10 seam border, no shadow), family variants via `data-family`, `.quilt-block::before/::after` corner brackets hidden by default and shown on `:hover` and `:focus-visible` (120 ms opacity transition, no transition under `prefers-reduced-motion`), and `.stitch-path` with `stroke-dasharray`/`stroke-dashoffset` animation of 1.2 s, disabled under `prefers-reduced-motion`.
- [ ] **Step 3:** Implement `QuiltBlock.astro` as one `<a>` with `.quilt-block`, `data-family`, a Mono label and a Space Grotesk title; `size="lg"` spans two grid columns.
- [ ] **Step 4:** Implement `Stitch.astro` as an inline SVG path using `currentColor` Signal, `aria-hidden="true"`, horizontal or vertical.
- [ ] **Step 5:** Run `npm test` (passes) and `npm run build` (0 errors).
- [ ] **Step 6:** Commit `feat: add quilt data and block/stitch primitives`.

### Task 2: Quilt grid and home hero

**Files:**
- Create: `src/components/Quilt.astro`
- Modify: `src/pages/index.astro`; stop importing `PipelineDiagram`

**Interfaces:**
- Consumes: `quiltBlocks`, `QuiltBlock`, `Stitch` from Task 1.
- Produces: `Quilt.astro` props `{ blocks?: QuiltBlockData[]; showStitch?: boolean }` (defaults: all `quiltBlocks`, `true`), a 4-column grid at `md` and up, one column below, with the stitch ending at a final "Book a free 15-minute intro call" block linking `/contact`.

- [ ] **Step 1:** Implement `Quilt.astro`: grid of `QuiltBlock`s grouped engineering then small-business, equal share, then the contact block (`size="lg"`, Signal fill with white text), with `Stitch` running behind/along the blocks to it. Horizontal on desktop, vertical at the left edge on mobile.
- [ ] **Step 2:** In `index.astro` replace the pipeline hero column and the two-door section with `<Quilt />` under the existing H1 and subhead (copy unchanged, set larger: `text-5xl lg:text-7xl`, tight leading). Keep principles, about teaser, closing CTA and the bookkeeping disclaimer.
- [ ] **Step 3:** Run `npm run build`; start the dev server; verify at 1440 px and 390 px that the home page shows eight equal blocks, the stitch reaches the contact block, tabbing shows brackets on each block, and the page does not scroll horizontally at 320 px.
- [ ] **Step 4:** Commit `feat: quilt hero on home page`.

### Task 3: Retire data-pipeline motifs from shared chrome

**Files:**
- Modify: `src/styles/global.css` (eyebrow style), `src/components/Header.astro`, `src/components/Footer.astro`, `src/layouts/BaseLayout.astro`, `tailwind.config.mjs` (comments only)

- [ ] **Step 1:** Change `.eyebrow` to drop the `-- ` Silver prefix; keep IBM Plex Mono ~13 px in Smoke.
- [ ] **Step 2:** Header and Footer: ruled seam under the header and above the footer, focus brackets on nav links, no other layout change. Keep the logo mark rules from the branding note (white at 90% on Ink).
- [ ] **Step 3:** Update the tailwind config comments that describe bronze/silver/gold as hero-diagram colours so they say "data-tier colours, not used for the quilt"; values unchanged.
- [ ] **Step 4:** Run `npm run build`; check every page renders and no `-- ` prefix remains (`grep -rn "'-- '\|\"-- \"" src` returns nothing).
- [ ] **Step 5:** Commit `refactor: retire pipeline eyebrow and hero motifs from shared chrome`.

### Task 4: Services, About, Contact, Blog and 404

**Files:**
- Modify: `src/pages/services.astro`, `src/pages/about.astro`, `src/pages/contact.astro`, `src/pages/blog/index.astro`, `src/pages/blog/[slug].astro`, `src/pages/404.astro`, `src/pages/privacy.astro`

- [ ] **Step 1:** Services: group the existing service content into the two families using `Quilt` with `blocks` filtered by family; keep all existing copy. Stop using the bronze/silver/gold tier classes from `services.ts` for visuals.
- [ ] **Step 2:** About: one wide cloth-label block (Mono label, existing copy, no photo). Contact: stitch terminates at the booking options, which are unchanged. Blog index: posts as quilt patches. Privacy: ruled seams only.
- [ ] **Step 3:** 404: a dropped stitch (Stitch path ending mid-block) with the existing text and a link home. Mark any new text `INVENTED COPY: review`.
- [ ] **Step 4:** Run `npm run build`; screenshot 1440 px and 390 px for services, about, contact, 404; confirm focus brackets and AA contrast (Ink or Smoke on Paper, white on Ink or Signal).
- [ ] **Step 5:** Commit `feat: apply quilt system to remaining pages`.

### Task 5: Verification, finish review and documentation

**Files:**
- Create: `DESIGN.md`, `.impeccable/design.json` (via the documenter)
- Modify: `package.json` (version `0.1.0` to `0.2.0`)

- [ ] **Step 1:** Write the direction contract with `impeccable surface-brief write` (THESIS, OWN-WORLD, STORY, FIRST VIEWPORT, FORM with `seed:4bdca5e2a6529e35`, FINISH), outside shipped source.
- [ ] **Step 2:** Run `npm run build` and `impeccable detect --json`; fix any findings on changed pages.
- [ ] **Step 3:** Spawn `impeccable-finish-reviewer` (fresh context) and apply material fixes, then spawn `impeccable-documenter` for `DESIGN.md`.
- [ ] **Step 4:** Bump `package.json` to `0.2.0` (MINOR, backward compatible). Push the branch and open a draft PR for the Workers Builds preview; do not merge.
- [ ] **Step 5:** ProjectOS: append Decision Log entries, an Agent Activity Log report (with `Version: 0.1.0 → 0.2.0` and `Time: N min`) and a Time Log row; set `updated`/`last_worked`; tell Foreman the theme changed so the branding note is updated.
- [ ] **Step 6:** Commit `docs: add DESIGN.md and bump version to 0.2.0`.

### Task 6: Merge with batches 2 and 3 (deferred)

Runs only after PR #4 merges or by Jason's call. Rebase onto `master`; point `quiltBlocks` hrefs at `/services/<slug>/`; render case studies as patches in `Quilt` (blocks built from `src/lib/caseStudies.ts`, labels `industry / year range`, no metrics or client names); restyle the batch 3 pages the same way; rerun Task 5 steps 2 to 3. Not started until then.

## Self-Review

Spec coverage: world, pages, behaviour, components, sequencing and verification each map to Tasks 1 to 6. Types are consistent (`QuiltBlockData`, `QuiltFamily` used identically in Tasks 1, 2 and 4). No test runner exists, so build, detector and browser checks stand in for tests.
