# IRFAN://LOG

A personal blog built with [Astro](https://astro.build), styled after a
DCS/HMI status panel — monospace readouts, amber/green/cyan indicator tags
for post categories (engineering / calisthenics / notes), and a log-style
post list.

## Local development

```bash
npm install
npm run dev
```

Visit `http://localhost:4321`.

## Writing a post

Add a new Markdown file to `src/content/blog/`:

```markdown
---
title: "Your title"
date: 2026-07-03
tag: engineering   # engineering | calisthenics | notes
summary: "One sentence for the log list."
---

Your content here.
```

## Deploying to GitHub Pages

1. Create a repo named `<your-username>.github.io` (or any name — see step 3).
2. Push this project to it:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In `astro.config.mjs`:
   - Set `site` to `https://<your-username>.github.io`.
   - If your repo is named `<your-username>.github.io`, keep `base: '/'`.
   - If your repo has a different name, set `base: '/<repo-name>'`.
4. In the repo settings on GitHub: **Settings → Pages → Source → GitHub Actions**.
5. Push to `main` — the included workflow (`.github/workflows/deploy.yml`)
   builds and deploys automatically. Your site will be live at the `site`
   URL within a minute or two.

## Structure

```
src/
  content/blog/        # your posts, as Markdown
  layouts/              # BaseLayout (shell) + BlogPost (post wrapper)
  pages/                 # index, /blog/, /blog/[slug], /about
  styles/global.css     # design tokens + all styling
```
