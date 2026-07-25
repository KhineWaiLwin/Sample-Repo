# Sample-Repo

A static, one-page marketing consultancy website built with vanilla HTML/CSS/JS — no frameworks, no build tools, no package manager.

![Screenshot of the live site](assets/screenshot.png)

**Live site:** https://khinewailwin.github.io/Sample-Repo/

## Files

- `index.html` — all markup; loads Google Font "Inter", then `styles.css`, then `script.js` (deferred)
- `styles.css` — CSS custom properties for palette (deep navy backgrounds, teal accent) and layout constants; mobile-first with `min-width` media queries
- `script.js` — sets the footer year and handles enquiry-form validation and submission

## Sections

Single page with three anchor-linked sections targeted by the sticky nav:

- `#home` — hero
- `#testimonials`
- `#contact` — enquiry form

## Running locally

No build or dev server is required. Open `index.html` directly in a browser, or serve the directory with any static file server if `fetch()` calls need a non-`file://` origin:

```bash
python -m http.server
```

## Enquiry form

The enquiry form validates Name, Email, and Message client-side (Company is optional), then submits via `fetch()` as JSON to a [Formspree](https://formspree.io/) endpoint.

`script.js` currently points `FORMSPREE_ENDPOINT` at a placeholder (`https://formspree.io/f/YOUR_FORM_ID`). Replace this with a real Formspree form ID for the form to submit successfully — until then, submissions will hit the JS error path as expected.

## Deployment

This site is deployed via GitHub Pages (see `.github/workflows/`).
