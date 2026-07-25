# Sample-Repo

A static, one-page marketing consultancy website for **Northline**, a growth marketing consultancy — built with vanilla HTML/CSS/JS, no frameworks, no build tools, no package manager.

![Screenshot of the live site](assets/screenshot.png)

**Live site:** https://khinewailwin.github.io/Sample-Repo/

## Files

- `index.html` — all markup; loads Google Fonts "Bricolage Grotesque" (display), "Inter" (body), "IBM Plex Mono" (data/labels), and "Caveat" (handwritten accents), then `styles.css`, then `script.js` (deferred). Also carries SEO metadata (title/description, canonical, Open Graph/Twitter tags, `ProfessionalService` + `FAQPage` JSON-LD schema).
- `styles.css` — CSS custom properties for the palette (paper neutrals + coral/moss accents) and layout constants; mobile-first with `min-width` media queries.
- `script.js` — sets the footer year, drives the mobile nav toggle, and handles validation/submission for both forms on the page.
- `growth-audit-checklist.html` — standalone lead-magnet page delivered after signing up for the free audit; shares `styles.css`.
- `robots.txt` / `sitemap.xml` — reference the two public pages above.
- `.agents/` — project-scoped Claude Code skills (`frontend-design`, `lead-magnets`, `seo-audit`) and `product-marketing.md`, the shared business-context file those skills read automatically.

## Sections

Single page with six anchor-linked sections targeted by the sticky nav:

- `#home` — hero
- `#services` — the three service lines
- `#audit` — free lead magnet (12-Point Growth Audit Checklist)
- `#testimonials`
- `#faq`
- `#contact` — enquiry form

The audit lead magnet and the enquiry form cross-link to each other, so a visitor who signs up for the free checklist is also offered a path to book a strategy call, and vice versa.

A floating WhatsApp widget (bottom-right, all sections) offers a few suggested pre-filled queries that open a chat with the business's WhatsApp number via `wa.me` links.

## Running locally

No build or dev server is required. Open `index.html` directly in a browser, or serve the directory with any static file server if `fetch()` calls need a non-`file://` origin:

```bash
python -m http.server
```

## Forms

Both forms validate client-side, then submit via `fetch()` as JSON to a [FormSubmit](https://formsubmit.co/) endpoint (`FORMSUBMIT_ENDPOINT` in `script.js`) — no signup or backend required.

- `#enquiry-form` — Name, Email, Message required (Company optional).
- `#audit-form` — Name, Email required; on success, reveals a link to `growth-audit-checklist.html`.

FormSubmit sends a one-time confirmation email to the destination address the first time it receives a submission — until that link is clicked, submissions won't be delivered.

## Deployment

This site is deployed via GitHub Pages using a GitHub Actions workflow (`.github/workflows/deploy.yml`) that runs on every push to `main`.
