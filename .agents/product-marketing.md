# Product Marketing Context — Northline

## Business Context

Northline is a growth marketing consultancy for ambitious founders and brand leaders. It positions itself as an **embedded strategist, not a project vendor**: audit → rewrite positioning → run the campaigns → report the one number that moved.

**Three service lines** (see `#services` in index.html):
1. **Positioning & Message Strategy** — customer interviews to find the sentence that makes people buy, then rewrite every touchpoint around it.
2. **Growth Campaigns** — paid, lifecycle, and content work built to a CAC target from day one.
3. **Conversion & Funnel Audits** — full trace of drop-off, ranked by revenue impact, with fixes shippable the same week.

**Ideal customer:** founders and marketing leaders, from early-stage teams with paying customers and a story worth sharpening, up through established brands scaling an existing funnel. Testimonials span B2B (Halcyon Goods, Fieldnote) and consumer/DTC (Boro Studio) — this is not vertical-specific.

**Typical engagement:** 90 days to a first measurable result, then month-to-month retainer.

## Current Lead Generation

- **Primary CTA:** `#contact` enquiry form → FormSubmit AJAX endpoint (`khinewailwin145@gmail.com`). Promise: reply within one business day, 20-minute intro call, proposal within 48 hours.
- **Lead magnet (live):** the **12-Point Growth Audit Checklist** (`#audit` section) — the same checklist Northline runs before every client kickoff. Gated by name + email only (`audit-form`), delivered instantly as `growth-audit-checklist.html` opened in a new tab (no email delivery step). Framed as "no sales call required." Proof point used: "Used in 40+ client kickoffs since 2021."
- No other gated content, email sequence, or CRM integration exists yet — this is a single static page, not a marketing site with a blog/resource library.

## Content Assets

- `growth-audit-checklist.html` — the existing lead magnet, standalone page.
- Testimonials (3), FAQ (5 questions) already written in `index.html` — reusable proof points and objection-handling copy for any new offer.
- No blog, no case study pages, no video content yet.

## Goals

- Fill the consultancy's pipeline with **qualified enquiries**, not self-serve signups — this is high-touch B2B services, not a SaaS product.
- Any new lead magnet or content offer should sit comfortably alongside the Growth Audit Checklist (same "no fluff, here's the actual checklist" tone) rather than compete with it or dilute its framing.
- Site is deployed as a static page (GitHub Pages) — no backend, no CMS, no server-side rendering. Any recommendation must work within plain HTML/CSS/JS and FormSubmit.

## Brand Voice

Confident, plain-spoken, numbers-forward (stat strip: "2x qualified leads," "⅓ lower CAC," "40+ engagements"). Light editorial/field-notes motif — copy refers to "client field notes," uses a handwritten accent font for annotations. No corporate filler, no vague claims; specific and evidence-led.

## Visual Identity

- **Palette:** paper neutrals (`--paper #f3f6f4`, `--paper-deep #e8ede9`, `--surface #fff`, ink tones `--ink #142420` → `--ink-faint #7c8b85`) with two accents — **coral** (`--coral #de4e28`) and **moss green** (`--moss #2f6a46`), each with a deep/tint variant.
- **Type system:** `Bricolage Grotesque` (display), `Inter` (body), `IBM Plex Mono` (data/mono accents), `Caveat` (handwritten annotations, e.g. "this is the sentence that changes your funnel").
- **Layout constants:** `--max-width: 1160px`, `--radius: 10px` / `--radius-sm: 6px`, `--nav-height: 72px`.

Reference this instead of asking the founder to restate it — only ask when a task needs a decision this doesn't cover.
