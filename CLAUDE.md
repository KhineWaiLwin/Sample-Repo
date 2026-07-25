# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A static, one-page marketing consultancy website built with vanilla HTML/CSS/JS — no frameworks, no build tools, no package manager. Three files: `index.html`, `styles.css`, `script.js`.

## Running the site

There is no build/dev server step. Open `index.html` directly in a browser, or serve the directory with any static file server (e.g. `python -m http.server`) if `fetch()` calls need a non-`file://` origin.

There are no tests, linters, or package scripts configured.

## Architecture

Single page with three sections, each an anchor-linked `<section id="...">` targeted by the sticky nav: `#home` (hero), `#testimonials`, `#contact` (enquiry form).

- **index.html** — all markup; loads Google Font "Inter" via `<link>`, then `styles.css`, then `script.js` (deferred) at the end of `<body>`.
- **styles.css** — CSS custom properties in `:root` define the palette (deep navy backgrounds, teal `--teal`/`--teal-dark` accent) and layout constants (`--nav-height`, `--max-width`, `--radius`). Mobile-first: base rules are single-column/mobile, with `min-width` media queries (e.g. testimonial grid collapses to 1 column below 700px) scaling up. `scroll-behavior: smooth` + `scroll-padding-top: var(--nav-height)` on `html` drives anchor-nav scrolling — no JS needed for that part.
- **script.js** — sets the footer year, and owns all enquiry-form behavior: client-side validation (required Name/Email/Message, regex email check, Company optional), then `fetch()` POST as JSON to a Formspree endpoint (`Accept: application/json`), toggling a `form-status` element through "Sending…" / success / error states.

## Formspree integration

`script.js` posts to `FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID"` — this is a placeholder. Submitting the form as-is will always hit the JS error path (network/non-OK response), which is expected until a real Formspree form ID is substituted in.
