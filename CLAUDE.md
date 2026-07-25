# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A static, one-page marketing consultancy website for **Northline** (growth marketing consultancy), built with vanilla HTML/CSS/JS — no frameworks, no build tools, no package manager. Core files: `index.html`, `styles.css`, `script.js`, plus a standalone lead-magnet page `growth-audit-checklist.html`.

## Running the site

There is no build/dev server step. Open `index.html` directly in a browser, or serve the directory with any static file server (e.g. `python -m http.server`) if `fetch()` calls need a non-`file://` origin.

There are no tests, linters, or package scripts configured.

## Architecture

Single page with six sections, each an anchor-linked `<section id="...">` targeted by the sticky nav: `#home` (hero), `#services`, `#audit` (free lead magnet — the Growth Audit Checklist), `#testimonials`, `#faq`, `#contact` (enquiry form).

- **index.html** — all markup; loads Google Fonts "Bricolage Grotesque", "Inter", "IBM Plex Mono", and "Caveat" via `<link>`, then `styles.css`, then `script.js` (deferred) at the end of `<body>`. Also carries SEO metadata: title/description, canonical, Open Graph/Twitter tags, and `ProfessionalService` + `FAQPage` JSON-LD schema.
- **styles.css** — CSS custom properties in `:root` define the palette (paper neutrals `--paper`/`--paper-deep`/`--surface`/`--ink*`, plus **coral** and **moss** accents) and layout constants (`--nav-height`, `--max-width`, `--radius`). Mobile-first: base rules are single-column/mobile with reduced section padding, `min-width` media queries scale up spacing and grids (e.g. services/testimonial grids collapse to 1 column below 700px). `scroll-behavior: smooth` + `scroll-padding-top: var(--nav-height)` on `html` drives anchor-nav scrolling — no JS needed for that part.
- **script.js** — sets the footer year, owns the mobile nav toggle, and drives two forms:
  - `#enquiry-form` (bottom-of-funnel) — validates Name/Email/Message (Company optional), then `fetch()` POSTs JSON to a FormSubmit endpoint.
  - `#audit-form` (top-of-funnel lead magnet) — validates Name/Email, POSTs to the same FormSubmit endpoint, then on success reveals a link to `growth-audit-checklist.html` and a secondary upsell link bridging to `#contact`.
- **growth-audit-checklist.html** — the standalone lead-magnet page delivered after audit-form signup; shares `styles.css`.
- **robots.txt** / **sitemap.xml** — reference the two public pages above.

## Lead magnet funnel

The Growth Audit Checklist (`#audit`) is the top-of-funnel offer; the enquiry form (`#contact`) is the actual conversion goal. Both sections cross-link to each other (post-signup upsell on the audit form → `#contact`; "not ready to talk yet" link on `#contact` → `#audit`), and Services ends with a CTA into `#audit`. See `.agents/product-marketing.md` for the full business context (audience, services, brand voice, design tokens).

## FormSubmit integration

`script.js` posts to `FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/khinewailwin145@gmail.com"`. FormSubmit requires no signup, but the **first** submission to a new destination email triggers a one-time confirmation email to that address — subsequent submissions aren't delivered until that confirmation link is clicked.

## Skills

`.agents/skills/` holds project-scoped Claude Code skills (`frontend-design`, `lead-magnets`, `seo-audit`) used to plan and review changes to this site. `.agents/product-marketing.md` is the shared business-context file those skills read automatically before asking questions.
