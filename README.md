# Anlevain — Website

Multi-page static website for **Anlevain** (craft cookies & sweets, Cuenca, Ecuador). Pure HTML/CSS/JS — no build step, no dependencies. Ready for GitHub Pages.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — hero, favorites, how ordering works, teasers |
| `menu.html` | Full catalog (7 categories, ~40 products) — every "Pedir" button deep-links to the Clickeame ordering menu |
| `ocasiones.html` | Occasions — birthdays, gifts, weddings, corporate, teatime, World Cup, seasonal |
| `catering.html` | Minis price table, trays, WhatsApp quote CTA |
| `nosotros.html` | Story, food science, ingredients |
| `puntos-de-venta.html` | Workshop + map, partner shops around Cuenca |

## Key integration: the Clickeame menu

Customers already order through **https://m.clickeame.app/menu/anlevain**. This site never replaces that flow — it funnels into it:

- **"Pedir ahora"** button in the sticky header (every page)
- Every product card's **"Pedir"** button
- The order banner at the top of `menu.html`
- CTA bands at the bottom of every page
- Footer → "Catálogo en línea"

If the Clickeame URL ever changes, search-and-replace `https://m.clickeame.app/menu/anlevain` across the HTML files.

## Language toggle (ES/EN)

Spanish is the default and lives in the HTML. English lives in `js/i18n.js`. The toggle (header, ES/EN pill) swaps text via `data-i18n` attributes and remembers the choice in `localStorage`.

To edit copy: change Spanish directly in the HTML; change English in `js/i18n.js` under the matching key.

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `anlevain-website`).
2. Upload everything in this folder (or push with git):
   ```bash
   cd anlevain-website
   git init
   git add .
   git commit -m "Anlevain website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USER/anlevain-website.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**.
4. The site goes live at `https://YOUR_USER.github.io/anlevain-website/` within a minute or two.

### Custom domain (anlevain.com) — optional, read first

`anlevain.com` currently redirects to the Clickeame menu. **Pointing it at GitHub Pages will change that** — customers using the old link will land on this site instead (which still links them to ordering, so it's a reasonable move, but do it deliberately):

1. In repo **Settings → Pages → Custom domain**, enter `anlevain.com`.
2. At your DNS provider, point the domain to GitHub Pages (A records `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`, and a `www` CNAME to `YOUR_USER.github.io`).
3. Enable **Enforce HTTPS** once the certificate is issued.

## Maintenance notes

- **Prices/products** were pulled from the live Clickeame catalog (July 2026). When the catalog changes, update `menu.html` (and `index.html` favorites / `catering.html` table if affected).
- **Puntos de venta**: the partner-shop list in `puntos-de-venta.html` should be confirmed with Ana Belén before launch — availability changes.
- **Images** live in `assets/img/` (downloaded from Anlevain's own catalog CDN). Product photo swaps: replace the `.webp` file, keep the filename.
- The Mundial 2026 category is seasonal — remove its section in `menu.html`, the card in `catering.html`, and the occasion row in `ocasiones.html` when it ends.
