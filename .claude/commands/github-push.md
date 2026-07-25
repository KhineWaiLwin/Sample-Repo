---
description: Security-scan, document, and push the project to GitHub, then wire up GitHub Pages and repo metadata
---

Run the following steps in order. Stop and ask the user before continuing if any step fails or finds something that needs a judgment call (e.g. suspected secrets).

## 1. Security scan (do this before touching git)

- Review all changed/new files (`git status`, `git diff`) for secrets: API keys, tokens, passwords, private keys, `.env` contents, connection strings, personal credentials.
- Treat clearly-labeled placeholders (e.g. `YOUR_FORM_ID`, `<your-key-here>`) as safe — they are not real secrets.
- If a real secret is found, do NOT commit or push it. Remove it from the file (or add it to `.gitignore` if it's a whole file), tell the user what was found and where, and only continue once it's resolved.
- Confirm no `.env`, credential, or key files are staged.

## 2. Create/update README.md

- Base it on the project's `CLAUDE.md` (if present) and the actual files in the repo — don't invent features that don't exist.
- Cover: what the project is, file/folder structure, how to run it locally, any integrations (e.g. form endpoints) and their current placeholder status, and how it's deployed.
- Prefer editing the existing README over rewriting it from scratch if one already exists with useful content.

## 3. Ensure GitHub Pages deployment via GitHub Actions

- Check for `.github/workflows/*.yml` that deploys to GitHub Pages (uses `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`).
- If missing, create `.github/workflows/deploy.yml` with a standard static-site Pages deployment workflow (trigger on push to the main branch, `permissions: contents: read, pages: write, id-token: write`, checkout → configure-pages → upload-pages-artifact (path: repo root or build output) → deploy-pages).
- If one exists, only update it if the project structure requires changes (e.g. a build step, different output directory).

## 4. Commit and push

- Stage only the intended files (never `git add -A`/`git add .` blindly — review `git status` first).
- Write a concise commit message describing the change.
- Push to the current branch's remote.

## 5. Determine the GitHub Pages URL

- Get the repo owner/name from `git remote -v`.
- The default Pages URL is `https://<owner>.github.io/<repo>/` (project site) — adjust if the repo is a `<owner>.github.io` user/org site (root URL, no path) or if Pages is configured for a custom domain.
- If GitHub CLI (`gh`) is available and authenticated, this can also be confirmed after the workflow runs via `gh api repos/<owner>/<repo>/pages`.

## 6. Create/update the repo's About section

Requires `gh` CLI authenticated (`gh auth status`). If not authenticated, tell the user to run `gh auth login` interactively and pause.

Using `gh repo edit <owner>/<repo>`:
- `--description` — concise one-line project description.
- `--add-topic` — relevant tags (language/tech, project type, e.g. `html`, `css`, `javascript`, `static-site`, `github-pages`).
- `--homepage` — the GitHub Pages URL from step 5.

Verify the result with:
```
gh repo view <owner>/<repo> --json description,homepageUrl,repositoryTopics
```

## 7. Report back

Summarize what changed: files committed, workflow created/updated, About section fields set, and the live Pages URL.
