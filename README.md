# Vamika Digital Pvt. Ltd. — Website

Multi-page marketing site built with **Astro + Tailwind CSS**. All content and image
paths are driven by a single data file, so copy and images can be changed without
touching the page code.

## Tech
- [Astro](https://astro.build) (static output → `dist/`)
- [Tailwind CSS](https://tailwindcss.com)
- Deployed on **Cloudflare Pages**

## Project structure
```
src/
  data/data.json        ← ALL text + image paths live here (edit this)
  layouts/Layout.astro  ← shared <head>, header, footer
  components/           ← Header, Footer, Icon, PageHero, CtaBand
  pages/                ← index, about, services, projects, contact
public/
  images/               ← logo + hero/about/service/project images
  _headers              ← Cloudflare caching + security headers
  robots.txt
scripts/
  trim-logo.mjs         ← regenerates the trimmed logo from assets/logo.jpg
```

## Edit content
Open **`src/data/data.json`**:
- **Text** — hero, about, services, testimonials, CTA.
- **Contact** — fill in `phone`, `email`, `address`, `social.*`, and `formEndpoint`
  (a [Formspree](https://formspree.io) URL so the contact form emails you).
- **Projects** — each item has `name`, `category`, `summary`, `url`, `image`.
- **Images** — change any `image` path to point at a new file in `public/images/`.
  Current images are placeholders; drop in real photos/screenshots with the same
  filenames (or update the paths).

## Develop
```bash
npm install
npm run dev        # http://localhost:4321
```

## Build
```bash
npm run build      # outputs static site to ./dist
npm run preview    # preview the production build locally
```

## Deploy to Cloudflare

This is a static site served via **Workers static assets**. `wrangler.jsonc` points
Cloudflare at the built `dist/` folder, so no Worker entry-point is required.

### Option A — Git (recommended, Workers Builds)
1. Push this repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → pick this repo.
3. Build settings:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Environment variable:** `NODE_VERSION = 20`
4. Save & Deploy. Every push to the connected branch auto-deploys.

> Using a classic **Pages** project instead? Set **Build command** `npm run build`
> and **Build output directory** `dist` (Pages ignores `wrangler.jsonc`).

### Option B — Direct upload via Wrangler
```bash
npx wrangler login
npm run deploy     # builds, then: wrangler deploy (serves ./dist as static assets)
```

## Regenerate the logo
If you replace `assets/logo.jpg`, re-trim the whitespace:
```bash
node scripts/trim-logo.mjs assets/logo.jpg public/images/logo.png
```
