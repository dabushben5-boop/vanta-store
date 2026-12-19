# VANTA

Static streetwear storefront. Plain HTML, CSS and JavaScript. No build step, no paid services.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy free
- **GitHub Pages:** push this folder to a repo, then Settings > Pages > deploy from the `main` branch, root folder.
- **Netlify Drop / Cloudflare Pages:** drag the folder in. No settings needed.

## Edit products
Open `js/app.js`. Everything editable sits between `EDIT HERE` and `END EDIT`:
- `CONFIG`: currency, shipping, order email, optional Formspree URL.
- `PRODUCTS`: names, prices (₪), colors, sizes, descriptions.
- `SRC_HOODIE`: supplier data. Shown only on the owner page `index.html#sourcing`. **Delete that page and the supplier data before sharing the repo publicly.**

## Add real product photos
1. Put image files you have permission to use in `images/` (for example `images/hoodie-black-1.jpg`).
2. In `js/app.js`, add `images` to the product, keyed by color name:
   `images: { Black: ["images/hoodie-black-1.jpg", "images/hoodie-black-2.jpg"] }`
3. Remove `soon:true` and fill in `sizes` once the supplier confirms them.

Until a product has photos, its card shows text only. No images are drawn or generated.

## Orders and payments
No payment system is connected. The cart form saves the order in the visitor's browser and opens an email to `CONFIG.orderEmail`. Change that address before launch.

## Status
- Hoodies link to an Alibaba wholesale listing. Sizes, colors, shipping to Israel and VANTA logo customization are not yet confirmed with the supplier, so both hoodies are marked "Coming soon".
- T-shirt and pants have no supplier yet.
