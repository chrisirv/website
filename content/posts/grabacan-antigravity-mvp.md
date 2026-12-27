---
title: "From Idea to Live MVP with Google Antigravity: Building GrabACan"
date: 2026-12-27
draft: false
description: "Using Google Antigravity to go from a neighborhood service idea and two images to a zero-cost static MVP deployed on Hugo, GitHub, and Render."
tags: ["Antigravity", "Hugo", "Render", "CI/CD", "MVP", "AI"]
---

**Live preview:** [deft.technology/grabacan](https://deft.technology/grabacan/)

### The Idea: GrabACan

**GrabACan** is a simple, neighborly idea for the Summit Village Association in Bellaire, MI (49615): a recurring trash-can-to-curb return service provided by Tilly the Golden Retriever and her owner. After trash pickup, we bring empty cans back up from the street to the cottage within a few days during a regular dog walk.

Instead of spending weeks setting up frameworks, databases, or paid hosting just to validate the idea, I wanted to test how fast I could build a **low-to-no-cost MVP** using **Google Antigravity**.

### Going from Prompt to Working App

Starting with just a short product brief and two generated images (a circular GrabACan logo and a hero photo of Tilly), Antigravity built a lightweight, mobile-friendly single-page web app using plain HTML, CSS, and JavaScript—no build step or backend required:

- **`index.html`** — Sticky header with the Tilly badge, hero section, 3-step *How It Works* overview, fast *Grab My Can* signup form, confirmation screen, and a *Coming Soon* roadmap section (curb drop-off, round-trip service, on-demand pickup, weatherproof bin stickers, and photo confirmation).
- **`styles.css`** — Warm cream/white palette with forest green and golden-retriever amber accents tailored for quick phone signups.
- **`app.js`** — Form validation, confirmation summary flow, and browser `localStorage` state so the entire signup and *Notify Me* experience can be tested right away.
- **`images/`** — Web-safe copies of the logo and hero artwork.

### Deploying for \$0 Inside Hugo

Because the MVP is pure static files with relative paths, I didn't need a separate host or paid service. I added my existing `deft.technology` Hugo repo to the Antigravity workspace, and it copied the app straight into `static/grabacan/`.

Hugo copies everything in `static/` verbatim during the build, so pushing to `main` automatically deploys the app to **`https://deft.technology/grabacan/`** using my existing **GitHub → Render.com** pipeline.

### Iterating Safely Before Launch

Before sharing the link publicly, I asked Antigravity to review every user interaction and make sure nothing implied the service was already live. It updated the signup banner, submit button, and *Notify Me* interactions across the app to clearly label it as a **Coming Soon — Preview Only** experience, reminding visitors that entries stay locally in their browser.

When the service is ready for real customers, upgrading from `localStorage` is as simple as pointing the form to a free tier backend like **Formspree** or **Google Forms**.

### Tightening Up the CI/CD Pipeline

While working in the same workspace, Antigravity also helped clean up the site's Hugo workflow:

- Replaced a legacy Visual Studio `.gitignore` with proper Hugo rules so `public/` and `.DS_Store` are no longer tracked in Git.
- Synced `render-build.sh` to match my local Hugo version (`0.154.4`).
- Added a `render.yaml` Blueprint for the Render static site config.
- Added a `.github/workflows/build.yml` check to verify `hugo --gc --minify` on pushes and pull requests to `main`.

### Prompts used with Google Antigravity (copy-friendly):

**1. Build the GrabACan MVP**

```text
Build a simple, mobile-friendly web app called GrabACan—a recurring trash-can-to-curb return service for the Summit Village Association neighborhood (Bellaire, MI 49615), proudly provided by Tilly the Golden Retriever and her owner.

Design & Vibe:
- Warm, friendly, neighborly aesthetic (cream/white backgrounds, forest green and golden-retriever amber accents, rounded buttons, and a playful header badge for Tilly).
- Fast, single-page signup layout so cottage owners and renters can sign up from their phone in under 30 seconds.

Core Service (MVP):
- Focus on one simple, recurring service: 'Grab My Can' — after trash pickup, we bring your empty trash can back up from the street to your cottage within a few days during one of our regular dog walks.
- Simple signup form (no date picker needed) with:
  - Service window note clearly displayed: 'Recurring service — cans are brought back up within a few days after any trash pickup.'
  - Cottage address / lot number (confirming it's within the Summit Village Association dog-walking loop in 49615)
  - Where to put the can (e.g., 'next to the garage on the left')
  - Number of cans & contact info (name + phone/email)
  - Optional note for trash-day timing (e.g., 'Usual pickup day is Tuesday' or 'Leave blank if it varies')
- Friendly confirmation screen: 'You're all set — Tilly is on the case!'

'Coming Soon' / Future Services Section:
Add a small, clean preview section at the bottom labeled Coming Soon with 'Notify Me' badge cards for:
- Bring Cans Out to Curb (before trash pickup)
- Round-Trip Service (out to the street and back)
- On-Demand / Specific-Date Pickup (for one-off requests)
- GrabACan Sticker (order an official weatherproof sticker to place on your bin so Tilly spots it right away)
- Photo Confirmation (a quick snapshot once your can is tucked away)

Keep it lightweight with local state for now so I can test the signup flow right away.
```

**2. Add preview-only messaging before launch**

```text
Go over this app and make any of the Notify Me, signup, or core service user interactions clearly state that the service is not live yet (Coming Soon / Preview Only), so visitors know entries stay locally in their browser and nothing is sent or scheduled.
```

### Takeaway

You don't need to migrate off Hugo—or spin up a heavy stack—to take advantage of Antigravity. Pointing it at an existing static site lets you prototype a brand-new web app idea, test it locally, and ship it live on your own domain in a single session for **\$0**.
