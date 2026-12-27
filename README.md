# Deft Technology (`deft.technology`)

Source repository for [deft.technology](https://deft.technology), built with **Hugo** (PaperMod theme) and deployed automatically via **GitHub** and **Render.com**.

## Local Development

```bash
# Start local preview server
hugo server

# Build production output (matches CI/Render)
hugo --gc --minify
```

Visit `http://localhost:1313` for the main site or `http://localhost:1313/grabacan/` for the GrabACan MVP preview.

## Project Structure

- `content/posts/` — Blog posts (Markdown)
- `content/fitness/` — Strava API stats page
- `data/` — JSON data updated automatically by GitHub Actions
- `static/grabacan/` — Static MVP app served at `https://deft.technology/grabacan/`
- `themes/PaperMod/` — Hugo theme (Git submodule)
- `render.yaml` & `render-build.sh` — Render.com static site config and build script (Hugo Extended `0.154.4`)

## CI/CD Pipeline

- **Build check (`.github/workflows/build.yml`):** Runs `hugo --gc --minify` on pushes and pull requests to `main`.
- **Strava sync (`.github/workflows/update_strava.yml`):** Runs every 6 hours UTC (`00:00`, `06:00`, `12:00`, `18:00` UTC) via `fetch_strava.py` and commits updated stats to `main`. Also supports manual runs via **Actions → Update Strava Data → Run workflow**.
- **Deploy (Render.com):** Automatically rebuilds and deploys from `main` using `render-build.sh`.
