# Independent Alternatives to BBC Digital Services

A fast, zero-tracker, local-first static directory of free, independent, public-service, and open-access alternatives to BBC websites, live streams, radio, and regional UK coverage.

## Files

- `index.html` — Semantic HTML5 document, inline SVG favicon, and Open Graph metadata.
- `styles.css` — Hand-coded, high-contrast CSS with dark mode, mobile layout, and print styles.
- `data.js` — Curated dataset (`window.BBC_ALTERNATIVES`) covering 17 BBC services across the UK.
- `app.js` — Vanilla JS search, category/tag filtering, sorting, URL query sync (`?q=...&cat=...`), OPML RSS export, and data-load error fallback.
- `404.html`, `403.html`, `500.html` — Self-contained HTTP error pages matching the directory design (safe at any nested URL path).
- `robots.txt` — Search crawler rules.
- `vercel.json` & `.vercelignore` — Vercel config enabling clean URLs without `.html`, security headers, and excluding maintenance scripts from deployment.
- `check-links.js` — Standalone Node.js link checker for verifying all `url` and `rss` entries in `data.js`.

## Running Locally

Open `index.html` directly in any web browser (`file://`), or serve the folder statically:

```sh
python -m http.server 8000
```

## Verifying Data & Outbound Links

Run the Node.js syntax check and link checker before deploying:

```sh
node --check data.js
node --check app.js
node check-links.js
```

## Adding or Updating Entries

Edit `data.js`. Each object in `window.BBC_ALTERNATIVES` has:

- `id`: URL anchor slug (used for `#id` permalinks)
- `bbcService`: Name of the BBC product
- `bbcNote`: Short neutral description of the BBC product
- `category`: One of `Weather`, `News`, `Audio`, `Education`, `Food`, `Video`, `Sport`, `UK Nations`, `Children`
- `whyBetter`: Editorial rationale explaining why the independent alternatives are stronger
- `alternatives`: Array of free alternatives (`name`, `url`, `domain`, optional `rss`, `summary`, `tags`)

## Deploying Online

Because there is no build step, upload all web assets (`index.html`, `styles.css`, `data.js`, `app.js`, `404.html`, `403.html`, `500.html`, `robots.txt`) directly to any static host:

- **Vercel:** Import the repository (Framework Preset: **Other**, Build Command: empty, Output Directory: `.`) or run `npx vercel --prod`. `vercel.json` strips `.html` automatically and serves `404.html` on missing routes.
- **GitHub Pages:** Push to a repository and enable Pages from the root branch (`404.html` is used automatically).
- **Cloudflare Pages:** Connect the repository (or drag-and-drop the folder) with an empty build command and `/` output directory.
- **Neocities / Netlify Drop:** Upload the web files directly (`check-links.js` and `README.md` are only for maintenance).
