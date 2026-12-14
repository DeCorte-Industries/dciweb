# Engagement Quilt redesign: design spec

Date: 2026-12-10. Branch: `redesign/impeccable` (fast-forwarded to `origin/master` d9bbf75, batch 1 live).
Seed: `seed:4bdca5e2a6529e35`. Direction: Engagement Quilt (`textiles-weave-drape-fashion-memory-quilt-atlas`).

## Goal

Replace the site's data-pipeline visual identity with one memorable world, the quilt, without changing the brand, the routes, the copy decisions already made in batches 1 to 3, or the CMS schema. The site must stop reading as data-engineering-centric and show two equal audiences (engineering teams, small businesses) and one senior team.

## Constraints (from the repo and ProjectOS)

- Brand is fixed: Ink `#1B2430`, Paper `#F5F6F3`, Smoke `#5B6472`, Signal `#3457A0` (the only interactive colour), Signal light `#EDF1FA`, Signal dark `#1F3567`. Space Grotesk headlines, IBM Plex Sans body, IBM Plex Mono labels. Logo mark unchanged. These override impeccable's default font ban list; the choice is recorded here, and the quilt's character comes from structure, scale and stitching rather than new fonts.
- Bronze, Silver and Gold are data-tier colours. They are not used as quilt fabric colours; the pipeline diagram and `-- sql` eyebrow motif are retired from the hero and headings.
- No prices. No invented clients, logos, testimonials or metrics. The travel-industry client is never named. Bookkeeping disclaimer stays where bookkeeping is mentioned. The repo is public.
- Stack stays (Astro 4, TypeScript, Tailwind 3). No new dependencies. No Sanity schema changes; quilt content is local data derived from `src/lib/services.ts` and the batch 2 case studies.
- Routes and the copy approved in batches 1 to 3 are kept. Build must pass `npm run build` (includes `astro check`).

## The world

One quilt: pieced fabric blocks on a strict square grid, joined by visible ruled seams. Blocks are flat fills built from the brand palette only: Paper, white, Signal light, Ink, and Ink and Signal at low opacity for tonal variation. No gradients, glows or shadows.

- The single accent is the **stitch**: a thin Signal line that threads from block to block and ends at Contact. It is the only decorative use of Signal besides links and buttons, so it reads as "the path to us".
- Two fabric families, one per audience: **Engineering** blocks (cool, Signal-light and Ink tones) and **Small business** blocks (Paper and white tones with an Ink edge). Equal share of the grid; neither leads.
- Headlines stay Space Grotesk but are set monumental (very large, tight leading) and used sparingly. Block captions are IBM Plex Mono small caps in the style of a cloth label ("engineering / data platforms / 2024").
- Hover and keyboard focus draw corner brackets around a block (Viewfinder idea), which also serve as the focus indicator.

## Pages

- **Home:** monumental headline (existing approved H1), the quilt as the hero: eight service blocks (four per audience) plus case-study patches, stitch running to the "Book a free 15-minute intro call" block. Below: "how we work" principles as cloth-label strips, about teaser, closing CTA. The two-door cards are absorbed into the quilt.
- **Services (and /services/<slug> from PR #4):** quilt grouped by audience; each block opens the service page. Service pages get a single large block header and the stitch to Contact.
- **Case studies / /work (batch 3):** each study is a patch with label (industry, year range), problem and result copy as approved.
- **About:** one wide cloth-label block, no photo (existing decision).
- **Contact:** the stitch terminates here; the booking block is where the Signal thread ends, with the existing booking options unchanged.
- **Blog:** posts as patches in a quilt-like list.
- **404:** a dropped stitch: the thread ends mid-block with a link home.

## Behaviour and motion

- The stitch draws once on load (stroke-dashoffset, about 1.2 s). Under `prefers-reduced-motion` it is drawn static.
- Corner brackets animate in 120 ms on hover and focus; no motion required to use the site.
- Mobile (below 768 px): the quilt reflows to a single column of blocks in a fixed order (engineering, then small business), with the stitch as a vertical line at the left edge.

## Components and files

New: `src/components/Quilt.astro` (grid and stitch), `QuiltBlock.astro` (block, label, brackets), `Stitch.astro` (SVG thread). Changed: `Header.astro`, `Footer.astro`, `BaseLayout.astro`, `global.css`, `tailwind.config.mjs` (tokens only), and the page files above. Removed from use: `PipelineDiagram.astro`; `ServiceIcon.astro` is replaced by block treatment where the icons were data-flavoured. Each unit has one job and takes props only (title, label, href, family).

## Sequencing risk

PR #4 (batch 2) is a draft awaiting review and batch 3 is approved but unbuilt, and both touch the same pages. Build the shared quilt components and tokens first on this branch; apply them to the batch 2 and 3 pages after those merge, or rebase onto PR #4 if it merges first. The Workers Builds preview for this branch is the review surface.

## Verification

- `npm run build` passes with 0 errors.
- `impeccable detect --json` clean for the changed pages.
- Screenshots at 1440 px and 390 px of home, services, contact and 404; keyboard focus visible on every block; contrast checked at WCAG AA against Paper and Ink.
- Finish review via `impeccable-finish-reviewer`, then `DESIGN.md` via `impeccable-documenter`.

## Risks

- The quilt can read as craft-fair rather than senior and technical. Mitigation: strict grid, ruled seams, Mono labels, no ornament.
- Without case-study patches the grid has only service blocks. Mitigation: services alone fill it; patches are added as PR #4 and batch 3 land.
- Invented copy: none added by this redesign; any new microcopy (labels, 404) is marked `INVENTED COPY: review` in source as the repo does.

## Project housekeeping (AGENTS.md)

On completion: log decisions in the ProjectOS dciweb note, append a work report and a Time Log row, bump the version (MINOR, a visual redesign) in `package.json`, and tell Foreman the theme changed so the branding note is updated.
