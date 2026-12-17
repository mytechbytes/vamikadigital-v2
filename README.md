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

## Deploy to Cloudflare Pages

### Option A — Git (recommended)
1. Push this repo to GitHub/GitLab.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION = 20`
4. Save & Deploy. Every push auto-deploys.

### Option B — Direct upload via Wrangler
```bash
npx wrangler login
npm run deploy     # builds and runs: wrangler pages deploy dist --project-name=vamika-digital
```

## Regenerate the logo
If you replace `assets/logo.jpg`, re-trim the whitespace:
```bash
node scripts/trim-logo.mjs assets/logo.jpg public/images/logo.png
```
