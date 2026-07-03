---
title: "Setting up an Obsidian-to-blog pipeline with GitSync"
date: 2026-06-28
tag: notes
summary: "How notes move from Obsidian on Android and Windows into this site, without a manual export step."
---

## The goal

Write once in Obsidian, publish without a separate copy-paste step. The
notes already live in a vault synced across Android and Windows — the blog
should just be another consumer of that same vault.

## The setup

GitSync handles the Android side, keeping the vault committed to a Git repo
that mirrors on Windows. Posts that are ready to publish get moved into this
site's content folder and get a bit of front matter — title, date, tag — and
that's it.

## Why Astro

Static output, content collections that map cleanly onto plain Markdown
files, and no runtime dependency once it's built. It's a good fit for a
vault-to-blog pipeline that should stay boring and low-maintenance.

## Next

Automating the "move from vault to site" step so publishing is closer to a
single command than a manual file move.
