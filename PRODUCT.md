# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences with equal weight (Jason, 2026-11-10): engineering teams (CTOs, engineering and product leads, founders) who need a senior engineer for data, Python, cloud, or AI work; and small-business owners who need clean books, documented processes, automation, or a website that works. They arrive to judge whether DeCorte Industries is senior and credible, then make contact.

## Product Purpose
The DeCorte Industries website exists to win consulting clients. Success is a qualified inquiry or a booked free 15-minute intro call. Secondary: the blog and case studies build credibility through demonstrated work.

## Positioning
A senior partner, not a vendor. The site speaks as "we". Claims a neighboring consultancy could not copy truthfully:
- Work is done directly by an experienced senior practitioner, with no account-manager layer.
- Python-first engineering rigor, and documented so clients are never stuck.
- Decades of hands-on small-business operations alongside the engineering.
Data engineering is one capability, not the identity.

## Services
The live site's service set is the source of truth (`src/lib/services.ts`, batch 2 in PR #4 adds /services pages). Two groups:
- For engineering teams: data engineering, Python backend, AWS cloud, fractional data engineer.
- For small businesses: books and payroll cleanup, AI automation and SOPs, websites, SEO.
Do not add or rename services in the redesign.

## Operating Context
Visitors evaluate quickly, usually on desktop, often after a referral or search. Content is optionally managed in Sanity; pages fall back to local content. Deployed to Cloudflare via wrangler (Workers Builds previews per branch); also self-hostable with Docker. The repo is public.

## Capabilities and Constraints
- Stack stays: Astro 4, TypeScript, Tailwind CSS 3, optional Sanity CMS. No new dependencies unless approved.
- Routes and content from batches 1 to 3 (nav, footer, /privacy, services pages, case studies, /work, /pricing, intake form) are kept; the redesign is a visual and layout change on top of them. No Sanity schema changes.
- The brand is fixed by the ProjectOS "DeCorte Industries Branding" note: Ink `#1B2430`, Paper `#F5F6F3`, Smoke `#5B6472`, Signal `#3457A0` (the only "click here" colour), Signal light/dark; Space Grotesk headlines, IBM Plex Sans body, IBM Plex Mono labels; the logo mark unchanged. Bronze, Silver and Gold mean data tiers only.
- Never: show prices; invent clients, logos, testimonials, benchmarks or customer names; name a client without permission (the travel-industry contract is described only as "a travel-industry company"); mention lost baggage.
- Bookkeeping disclaimer stays wherever bookkeeping is mentioned.

## Brand Commitments
- Name "DeCorte Industries" exactly; the logo mark is never redrawn or recoloured.
- If the theme or logo files change, tell Foreman so the branding note is updated.

## Evidence on Hand
- Case studies from batch 2 (PR #4): Math with Henry, DCI Payroll, Ampersight, and an unnamed travel-industry data platform. Problem and result copy is partly placeholder with no metrics.
- No client logos, testimonials or benchmarks exist. Design around their absence honestly.

## Product Principles
- Show seniority through specifics and clarity, not claims.
- Engineering rigor is the proof: precision in the interface reflects precision in the work.
- Breadth without dilution: several services, one senior accountable team.
- One clear action: make contact easy for the right visitor.
- Never fabricate proof; absence of evidence is designed around honestly.
