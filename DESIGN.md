---
name: DeCorte Industries
description: Senior data and cloud engineering plus small-business cleanup, shown as one flat pieced quilt joined by a single Signal stitch.
colors:
  ink: "#1B2430"
  paper: "#F5F6F3"
  smoke: "#5B6472"
  signal: "#3457A0"
  signal-dark: "#1F3567"
  signal-light: "#EDF1FA"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.1
  title:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.1em"
rounded:
  none: "0px"
  md: "6px"
spacing:
  gap: "12px"
  block-sm: "20px"
  block-lg: "24px"
  page-x: "16px"
  page-y: "48px"
components:
  quilt-block:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px"
  quilt-block-engineering:
    backgroundColor: "{colors.signal-light}"
  quilt-block-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  quilt-block-contact:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.white}"
    padding: "24px"
  quilt-block-contact-hover:
    backgroundColor: "{colors.signal-dark}"
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.signal-dark}"
  nav-link:
    textColor: "{colors.smoke}"
    typography: "{typography.label}"
    padding: "4px 12px"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
---

# Design System: DeCorte Industries

## Overview

**Creative North Star: "The Engagement Quilt"**

The site is a quilt: flat blocks of fabric pieced on a strict grid, divided by hairline seams, and joined by one dashed Signal stitch that runs from the services into the Contact block. Two audiences (engineering teams, small businesses) are two fabric families of equal weight in one piece. The craft is orderly and plain, matching a senior team that documents its work and hands it off.

Everything is flat. Fills are solid brand tokens, seams are 1px Ink hairlines, and nothing floats. Depth comes from the fabric change (Paper, Signal Light, Ink, Signal), not from shadow. Brand colours and fonts are fixed by the company branding note; this file records how the build uses them.

**Key Characteristics:**
- Flat solid fills from four brand tokens; no shadows, gradients, or data-pipeline motifs.
- One 12px grid gap and 1px low-opacity Ink seams between blocks.
- Mono cloth-label captions inside blocks; Space Grotesk titles.
- Signal marks action and the stitch only; corner brackets mark hover and focus.
- Measured motion: the stitch draws once (1.2s), brackets fade in (120ms).

## Colors

A cool, near-monochrome palette with one blue that always means "act here" or "follow the thread".

### Primary
- **Signal Blue** (#3457A0): buttons, the Contact block, the stitch, focus ring, text links. Signal Dark (#1F3567) is its hover state. Signal Light (#EDF1FA) is the engineering-family fabric.

### Neutral
- **Ink** (#1B2430): headings, primary text, the dark fabric block, closing CTA band, footer, seams at 10 to 20% opacity.
- **Paper** (#F5F6F3): page background and the default block fabric. A cool off-white, not cream.
- **Smoke** (#5B6472): body copy, captions, nav links at rest.
- **White** (#FFFFFF): text on Ink and Signal, and the fill of the "how we work" list.

Bronze, silver, and gold exist in the Tailwind config as data-tier colours (raw, cleaned, business-ready). They belong to data content only and are not part of the quilt or shared chrome.

### Named Rules
**The One Thread Rule.** Signal is the only accent. It appears as the primary button, the Contact block, the stitch, links, and focus marks. Do not add a second accent hue.

**The Fabric Family Rule.** Engineering blocks are Signal Light; small-business blocks are Paper with a 20% Ink border; one block per quilt may be Ink. Family is carried by fill, never by icon or illustration.

## Typography

**Display Font:** Space Grotesk (sans-serif fallback), weight 600
**Body Font:** IBM Plex Sans (sans-serif fallback)
**Label/Mono Font:** IBM Plex Mono (monospace fallback)

**Character:** A geometric grotesk for headings against a humanist workhorse body, with mono used for cloth-label captions and utility text.

### Hierarchy
- **Display** (600, 2rem mobile / 3rem at sm / 3.5rem at lg, line-height 1.05, tracking tight, balanced wrap): home H1 only.
- **Headline** (600, 1.875rem, 2.25rem at sm): page and section headings on inner pages.
- **Title** (600, 1.125 to 1.5rem, leading snug): block titles (1.125rem), card headings (1.25rem), closing CTA (1.5rem), Contact block (1.5rem).
- **Body** (400, 1rem, 1.125rem for the home lede; Smoke; line length capped at max-w-2xl, 42rem): paragraphs.
- **Label** (IBM Plex Mono, 500, 0.75rem, 0.1em tracking, uppercase): block cloth-labels, nav links, footer column heads. Footer legal and location lines are mono 0.75rem sentence case.

### Named Rules
**The Label Is Cloth Rule.** Mono uppercase text lives inside a block or in navigation, as the sewn-in label of that piece. Titles are Space Grotesk; body is Plex Sans.

## Layout

Content sits in a centred column, max-w-6xl (72rem) with 16px side padding and 48px vertical padding. The quilt is a grid: one column on mobile, five columns from md. Gap is 12px. Large blocks span two columns on desktop. Order is fixed: engineering family, then small-business family, then the full-width Contact block, so mobile reads the same sequence. Small blocks have a 9rem minimum height; blocks use `justify-between` with the label top and title bottom, 20px padding (24px for Contact).

On mobile the stitch runs vertically down a 24px left gutter beside the whole quilt. On desktop it runs horizontally along the seam between the two families, then drops down the gap beside the last column into Contact. The home first viewport holds H1, lede, primary action, location, bookkeeping disclaimer, and the quilt with the stitch visible. Secondary sections use a two-column grid from lg with 40px gutters and 64px between sections.

## Elevation & Depth

Flat by definition. There are no shadows (`box-shadow: none` on every block). Depth is conveyed by fabric change, 1px seam borders, and the Ink band and footer. State is shown with corner brackets, a colour step (Signal to Signal Dark), and the 2px Signal focus ring (2px offset), never lift.

### Named Rules
**The No Lift Rule.** Hover and focus change colour or reveal brackets. Nothing rises, blurs, or casts a shadow.

## Shapes

Quilt blocks are square-cornered rectangles with a 1px seam border: the pieced fabric. Buttons are the only rounded element (6px). Focus ring radius is 2px. Corner brackets are 10px L-shapes drawn in 2px Signal at the block's top-left and bottom-right, inset 6px (0 on nav links); they are visible on hover and keyboard focus, and permanently white on the Contact block. The stitch is a 2px dashed line (6 on, 4 off, butt caps).

## Components

### Quilt Block
Linked flat tile. Mono uppercase label top, Space Grotesk 600 title bottom, 20px padding, 12px grid gap. Variants by fill: Paper (small business, 20% Ink border), Signal Light (engineering), Ink with white text (the single dark fabric, large). Hover and focus reveal Signal corner brackets (white on Ink); 120ms linear fade.

### Contact Block
Full-width Signal tile that ends the stitch. Mono label "contact / start here" and the title "Book a free 15-minute intro call" in white, 24px padding; row layout from md. Hover goes Signal Dark; brackets are always visible and white.

### Stitch
Dashed Signal SVG line, horizontal or vertical, decorative (aria-hidden). Draws itself once over 1.2s ease-out via clip-path reveal; static under reduced motion.

### Buttons
- **Shape:** 6px radius.
- **Primary:** Signal fill, white text, 14px semibold Plex Sans; 10px 20px (home hero), 8px 16px (header), 12px 24px (closing band).
- **Hover / Focus:** fill to Signal Dark, `transition`; focus shows the global 2px Signal ring.
- **Secondary:** underlined Ink text link (underline at 30% Ink, full on hover), no fill.

### Navigation
Header on Paper with a 15% Ink bottom rule; logo icon plus Space Grotesk wordmark left; mono uppercase links in Smoke (Ink when current or hovered) with corner brackets on hover/focus; "Book a call" as the primary button. Below sm, a three-bar toggle opens a stacked list of the same links.

### Footer
Ink band, Paper at 70% text, three columns from sm (identity and contact, site links, elsewhere), mono column heads, legal line and bookkeeping disclaimer in mono at 70%.

## Do's and Don'ts

### Do:
- **Do** use flat fills from Ink, Paper, Smoke, Signal and Signal Light only.
- **Do** keep seams as 1px Ink hairlines (10% default, 20% for small-business) and gaps at 12px.
- **Do** keep a visible focus ring (2px Signal, 2px offset) and corner brackets on every linked block.
- **Do** end any stitch at a Contact block, and respect `prefers-reduced-motion`.
- **Do** keep Plex Sans body text in Smoke on Paper or white, Ink for headings.

### Don't:
- **Don't** add shadows, blur, gradients, or lift on hover.
- **Don't** use bronze, silver, or gold in the quilt or shared chrome.
- **Don't** add pipeline, node-graph, or data-flow motifs, or icons, to quilt blocks.
- **Don't** introduce a second accent colour or a second stitch per quilt.
- **Don't** use Space Grotesk for body copy or Plex Mono for headings.
