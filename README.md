# Harsha Pavan Ganugula — Portfolio

A React + Vite portfolio with a live WebGL shader background, custom cursor,
magnetic buttons, 3D tilt cards, text-scramble + typewriter effects, and
scroll-triggered animations.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build
```

## Deploy

- **Vercel**: `npm i -g vercel` then `vercel` — or import the repo at vercel.com (framework: Vite).
- **Netlify**: build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: push `/dist`, or use the `gh-pages` package.

## ✏️ Editing your content

Everything lives in **one file**: `src/data.js`

- `profile` — name, role, email, phone, **GitHub & LinkedIn URLs** (update these!), hero typewriter words, about paragraphs, status.
- `stats` — the animated number counters.
- `skills` — skill categories and chips.
- `projects` — **replace the 3 placeholder projects with your real ones.**
  Each: `name`, `blurb`, `tech` (array), `live` (URL or '' to hide), `repo` (URL or ''), `accent` (hex color).
- `experience` — job history with highlighted metrics.
- `education` — degrees.

No other files need editing to change content.

## Notes
- Custom cursor, tilt, and magnetic effects are desktop-only (disabled under 760px).
- The shader background falls back gracefully if WebGL is unavailable.
- Fonts (Bricolage Grotesque, DM Sans, JetBrains Mono) load from Google Fonts in `index.html`.
