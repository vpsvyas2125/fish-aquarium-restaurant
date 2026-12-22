# Fish Aquarium Restaurant — Digital Menu

A responsive, static restaurant menu website with category filters, search, a client-side cart and WhatsApp order enquiry. No database or Google Sheets is used.

## Project Structure

```
├── index.html          # Main HTML document
├── styles.css          # All styles (custom properties, components, responsive)
├── config.js           # Single source of truth for deploy-time values
├── app.js              # Application logic (menu, cart, WhatsApp, loader)
├── vercel.json         # Vercel deployment config
├── robots.txt          # Search engine directives
├── sitemap.xml         # Sitemap for SEO
└── public/
    └── images/
        ├── logo.webp   # Restaurant logo (required)
        └── hero.webp   # Hero background photo (required - replace stock image)
```

## Run Locally

Open `index.html` directly, or run a local server from this folder:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Before Publishing — Required Replacements

**⚠️ These MUST be updated in `config.js` before deployment:**

1. **WhatsApp Number** — Replace `919398770547` with the restaurant owner's confirmed number (international format, no `+` or spaces)
2. **Phone Display** — Update `+91 93987 70547` to match the owner's number in human-readable format
3. **Google Maps URL** — Confirm the correct Google Maps pin; replace `https://maps.app.goo.gl/e9yVX2kM4XXW34u78`
4. **Full Street Address** — Replace `"Full street address to be confirmed"` with actual address
5. **Opening Hours / Closing Day** — Confirm weekly schedule; update `hours` and `closingDay` fields
6. **Hero Image** — Add actual restaurant photo at `public/images/hero.webp` (currently uses CSS variable fallback)
7. **Logo** — Ensure `public/images/logo.webp` exists and is the correct logo

**Optional but recommended:**
- Add actual latitude/longitude in `app.js` → `injectJsonLd()` → `geo` section
- Enable analytics by setting `enableAnalytics: true` in `config.js` and adding your Plausible/Umami script
- Verify all menu names, prices, categories, and dietary labels with the owner

## Menu Data

The full menu is in `app.js` in the `menu` array. Each entry:
```js
{ id: number, name: string, price: number, category: string, type: 'veg'|'nonveg'|'egg'|'other' }
```

Edit this array to update the menu. Categories: `All`, `Curries`, `Starters`, `Egg`, `Fried Rice`, `Sides`.

## Features

- **Category filter tabs** — All / Curries / Starters / Egg / Fried Rice / Sides
- **Real-time search** — Filters by dish name
- **Client-side cart** — Add/remove items, quantity controls, persistent via localStorage
- **WhatsApp order compose** — Builds formatted message, opens WhatsApp with pre-filled enquiry
- **Aquarium-themed loader** — Branded loading experience with reduced-motion support
- **Floating premium header** — Backdrop blur, scroll-aware, mobile drawer
- **JSON-LD Restaurant schema** — Structured data for SEO
- **Fully responsive** — Mobile-first, tested at 320px, 650px, 900px, 1200px+
- **Accessible** — Semantic HTML, ARIA labels, focus-visible, prefers-reduced-motion

## Deployment (Vercel)

1. Push this folder to your GitHub repo
2. Import in Vercel → Framework: "Other" → Build Command: `echo 'Static site'` → Output: `.`
3. Vercel auto-detects `vercel.json` for headers, clean URLs, caching
4. Custom domain: add `fish-aquarium-restaurant.vercel.app` or your own domain

## Cache Strategy (via vercel.json)

| Asset | Cache-Control |
|-------|---------------|
| Images (WebP) | `public, max-age=31536000, immutable` |
| styles.css | `public, max-age=31536000, immutable` |
| app.js | `public, max-age=31536000, immutable` |
| config.js | `public, max-age=3600, must-revalidate` |

## Design Philosophy (Pardhiva Standard)

This website follows the **Pardhiva "Design Uniqueness" principle**:
- Custom aquarium/navy/cyan color identity — not a reused template
- Distinctive loader, hero stamp, "order orbit", visit card
- Category pills styled as branded elements, not generic buttons
- Every visual decision tied to *Fish Aquarium* brand, not a template

## Browser Support

Modern browsers (last 2 versions): Chrome, Firefox, Safari, Edge.  
Uses: CSS custom properties, `100dvh`, `clamp()`, `backdrop-filter`, `text-wrap: balance`.

## License

Proprietary — Pardhiva / Fish Aquarium Restaurant. Not for reuse without permission.