---
title: "From Manual Hugo Edits to Natural Language Updates with Antigravity"
date: 2026-12-27
draft: false
description: "How I moved from hand-editing Markdown, TOML, and Git commands to managing my Hugo site, CI/CD pipeline, and new ideas in plain English with Google Antigravity."
tags: ["Antigravity", "Hugo", "GitHub", "Render", "CI/CD", "AI"]
---

### How I Used to Update the Site

Running a static site with **Hugo**, **GitHub**, and **Render.com** is great for keeping costs at \$0, but every small change still meant switching between multiple tools and remembering boilerplate:

- Hand-editing Markdown front matter and config files like `hugo.toml`.
- Checking why Git wanted to track generated files like `public/` or `.DS_Store`.
- Forgetting how `render-build.sh` or `.github/workflows/` fit together after stepping away for a few months.
- Running `hugo server`, building, staging, committing, and pushing manually.

It works, but the friction adds up—especially when you just want to test a quick idea or publish a post.

### Moving to Natural Language with Google Antigravity

By opening my existing website folder directly in **Google Antigravity**, I didn't have to migrate off Hugo or change hosts. Instead, I kept the exact same stack and gained a natural-language interface over the entire repo.

Now a typical update looks like describing what I want in plain English:

- **Content & Formatting:** *"Create a new post discussing..."* or *"Add the live URL and copy-friendly prompts in the same format as my other posts."*
- **CI/CD & Maintenance:** *"Tighten up my `.gitignore`, Render Blueprint, and GitHub Actions build check."*
- **Debugging & Checks:** *"Are my posts limited by pagination?"* or *"Why does this link look garbled without a trailing slash?"*
- **Rapid Prototyping:** Dropping an entire static web app MVP ([deft.technology/grabacan](https://deft.technology/grabacan/)) into `static/grabacan/` without leaving the workspace.

### What Stays the Same (And Better)

The underlying workflow is still clean, portable, and version-controlled:

1. **You still own everything** — standard Markdown, HTML/CSS/JS, and Git.
2. **Safety checks built in** — local `hugo --gc --minify` builds and GitHub Actions PR checks verify changes before Render deploys them.
3. **Zero extra cost** — still hosted free on Render and GitHub.

### Prompts used with Google Antigravity (copy-friendly):

```text
Can you add the ability to use Antigravity with my current website (Hugo), with a CI/CD pipeline using render.com, github.com, and version control?
```

```text
Can you create a new post discussing using Antigravity for a website idea? Add the live URL and provide useful prompts in the format I used for my other posts.
```

```text
Are my posts in Hugo limited? If so, can you update the site so all are available?
```

### Takeaway

You don't need to rebuild your site on a new platform to take advantage of AI-assisted development. Keeping Hugo + GitHub + Render and layering Antigravity on top turns routine site maintenance, content publishing, and CI/CD tweaks into a quick conversation.
