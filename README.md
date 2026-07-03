# dev-a11y — Sheri Wilson's portfolio

Built with [Astro](https://astro.build), Tailwind CSS, and React islands.

## Setup

### 1. Install dependencies

```bash
npm install
npm install @astrojs/tailwind @astrojs/react @astrojs/sitemap
npm install tailwindcss @tailwindcss/typography
npm install react react-dom
npm install -D @types/react @types/react-dom
```

### 2. Run dev server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Medium articles

Articles are fetched from `https://medium.com/feed/@sheriwilson_78666` at build
time via `src/lib/getMediumArticles.ts`. No client-side JavaScript is involved —
the feed is parsed on the server and baked into the static HTML.

To keep articles current in production, set up the daily GitHub Actions rebuild:
1. Create a Vercel deploy hook: **Vercel → Settings → Git → Deploy Hooks**
2. Add it as a repo secret named `VERCEL_DEPLOY_HOOK`

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo in the Vercel dashboard for automatic deploys on push.

## Structure

```
src/
  layouts/     BaseLayout.astro       — meta, skip link, nav, footer
  components/  Nav, Footer, ArticleCard, ...
  pages/       index, accessibility-engineering, ai-work, writing, about, contact
  lib/         getMediumArticles.ts, types.ts
  styles/      global.css
  content/     case-studies/*.mdx     — add detailed case studies here
public/
  favicon.svg
.github/
  workflows/daily-rebuild.yml
```
