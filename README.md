# Phantom X LLC: phantomxllc.com

Static website for Phantom X, a premium seafood import & distribution company. It needs no build step and is hosted free on **GitHub Pages**.

## What's inside
| File | Purpose |
|---|---|
| `index.html` | Page structure (hero, story, products, sourcing map, contact) |
| `js/data.js` | **Edit this:** products, import origins and HQ location |
| `js/main.js` | Animated sea and boat, product filters, map, quote form |
| `css/styles.css` | Design tokens (navy and gold), responsive layout |
| `assets/` | Favicon, map land shapes, self-hosted Leaflet |
| `CNAME` | Points GitHub Pages at `phantomxllc.com` |

## Editing content
- **Products / countries:** edit `js/data.js`. To use a real photo instead of the line-art icon, add the image to `assets/products/` and set `image: "assets/products/shrimp.webp"`.
- **Email, phone, address:** search `index.html` for `ar.phantomx@gmail.com`, `+1 (760) 556-8044` and `San Diego, California`. The form emails `ar.phantomx@gmail.com`; that address is also set in `js/main.js`.
- **Stats** (12 countries, 40+ products…): the `data-count` values in `index.html`.

## Deploy on GitHub Pages
1. Create a new repository on GitHub (for example `phantomx-website`) and push this folder to it.
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)`.
3. Under **Custom domain**, enter `phantomxllc.com`, then tick **Enforce HTTPS** once it's available.

## Point the domain (at your domain registrar / Wix Domains)
Remove the old Wix DNS records, then add:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `<your-github-username>.github.io` |

DNS changes can take up to 24–48 h. If the domain was bought through Wix, you can manage DNS in Wix → Domains even without Premium, or transfer the domain to another registrar.

## Interactive features
- **Night / day switch** (sun/moon button in the menu). Each visitor's choice is remembered.
- **Opening section:** tap the boat to reel in a random product.
- **The deep sea** (`js/deep.js`): below the opening section the page is open water that darkens with depth. The fishing line follows the visitor down with a depth gauge, and one creature per product swims in the background. Tap a fish to hook it and show that product. Everything comes from `js/data.js`, so new products automatically get a swimming creature.
- All motion switches off for visitors who have "reduce motion" turned on in their device settings.

## Design notes
- The design system came from the **ui-ux-pro-max** skill (installed in `.claude/skills/`). It uses a scroll-story layout, glass panels, Cormorant + Montserrat type, and deep-ocean navy with a brass-gold accent.
- 21st.dev-style effects are rebuilt in plain JS/CSS: spotlight cards, a shimmer button, a marquee and animated route lines.
- Meets WCAG AA contrast and has 44px touch targets, visible focus rings and keyboard navigation. Respects `prefers-reduced-motion`.
