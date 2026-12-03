# Under the Bow

A bilingual fashion, beauty, and gift catalog in Quito, Ecuador. The public storefront uses static HTML, CSS, and JavaScript and publishes to the existing [GitHub Pages website](https://jayjayanton.github.io/Under-the-Bow/).

## Public storefront

| Page | Purpose |
| --- | --- |
| `index.html` | Seasonal homepage and department links |
| `women.html` | Women's clothing with category filters |
| `underwear.html` | Six individually browsable underwear styles, with style filters and stock counts |
| `men.html` | Men's department; coming soon until real inventory is added |
| `beauty.html` | Beauty products and accessories |
| `shop.html` | All products, search, and price/name sorting |
| `product.html?id=…` | Individual product details, galleries, and purchase inquiries |
| `how-to-buy.html` | The inquiry and purchase process |

Women, Men, and Beauty are separate documents, with ordinary links that work on direct visits and refreshes under the repository's GitHub Pages path. Old department and beauty-product hash links redirect to their new destinations.

- `site/catalog.js` is the shared source of product facts, bilingual descriptions, prices, quantities, image views, and contact configuration. A `null` price stays unconfirmed. No men's products are currently published.
- `site/storefront.js` handles search, filters, sorting, Spanish/English preference, galleries, and copyable purchase requests. It requires no backend or GitHub API calls.
- `site/storefront.css` defines the shared responsive design.
- `scripts/build-pages.mjs` contains page templates and shared header/footer markup. After changing templates, run `node scripts/build-pages.mjs` and commit the generated root HTML files. Catalog and stylesheet edits do not require generation.

The Pages workflow continues to deploy static files from `main`. Product cards lead to full product pages; gallery controls support buttons, thumbnails, keyboard arrows, and horizontal touch gestures. Photographs edited with AI are disclosed in the catalog and individual product details. Existing product condition and cosmetic shelf-life notes are retained.

### Local backend prototype

Clothing and beauty accessories storefront. Zero-subscription-cost MVP: FastAPI + SQLite locally (PostgreSQL-ready) + vanilla HTML/CSS/JS. Multiple images per clothing or beauty accessory product, inventory dashboard, storefront, and contact inquiries. No cart or online checkout. No AI APIs or paid services required.

## Run locally
1. `python -m venv .venv` and activate it.
2. `pip install -r requirements.txt`
3. `uvicorn backend.app:app --reload`
4. Open http://127.0.0.1:8000 (storefront) or http://127.0.0.1:8000/admin (dashboard).

Data is stored in `store.db`; photos in `uploads/`. Both are ignored by git. Change `DATABASE_URL` to a PostgreSQL SQLAlchemy URL later (install psycopg). Do not expose this server publicly until authentication, authorization, file security and persistent hosting are configured. The admin dashboard is **local-development only**, with no authentication.

The local backend accepts uploaded product images. There is no runtime AI integration or external image-generation API. The public catalog uses the prepared photographs in `assets/`.

## Future
Secure authentication, cloud image storage, PostgreSQL hosting, seller accounts, pagination and deployment.

## One-off garment purchase requests (GitHub Pages)
The public catalog now includes **Solicitar compra / Request to buy** on each garment. It opens a bilingual request containing the garment name, brand, size and color. Buyers can copy the request; no payment is collected, no card details are requested, and **clicking the button does not reserve inventory**.

### Enable contact delivery
In `site/catalog.js`, set `BOW_PURCHASE_CONFIG.sellerWhatsApp` to an approved business WhatsApp number in international format (Ecuador example: `5939XXXXXXXX`, no +) **or** set `BOW_PURCHASE_CONFIG.sellerEmail` to the seller's public business email. Leave blank until the seller approves publishing contact information. The contact buttons appear only after configuration; until then customers can copy the request. Do not commit private contact details.

### Manual order workflow
1. Customer requests a garment, providing the item and size to the seller via configured contact channel.
2. Seller verifies stock, condition, final price, delivery/shipping and any applicable taxes; agrees on the total with buyer.
3. Seller creates a **one-time PayPhone payment link** in their verified merchant account and sends it directly to that buyer.
4. Seller independently verifies successful payment in the merchant dashboard, **not from a screenshot or buyer message**.
5. Seller records the sale and removes or marks the garment sold in the catalog. Until inventory automation exists, this is a manual action; avoid sending simultaneous links for the same unique item.

### Future automation (not yet implemented)
A secure backend can track item statuses `available → held → sold`, hold expiration, authenticated admin updates, and verified provider payment callbacks/webhooks. Never embed payment API secrets or trust client-side payment confirmations on GitHub Pages. No PayPhone integration or automatic sold-out updates are currently active.

## Planet Gold Couture strapless top

`planet-gold-strapless-top` is a plain black strapless **top**, size **S**, new with its original tag. Stock is **one unique garment**, following the clothing inventory convention. The owner's latest clarification confirms a **small center-front neckline notch**, an **elongated, gently angular neckline with slightly pointed outer edges**, a **fitted bust and waist**, and a **center-back zipper**. The bust and upper neckline should appear longer and less circular, with slight widening toward the hem. Preserve this shape and the confirmed rear closure in the generated views. Do not invent cup seams, boning, precise zipper or garment lengths, or other unverified construction details.

The original label identifies **Planet Gold Couture**, **70% polyester / 25% rayon / 5% spandex**, **made in Cambodia**, and style **8W138**. Source photographs are:

| Photograph | Reference |
| --- | --- |
| `IMG_3436.jpeg` | Blurred full-garment reference; use the owner's corrections for feature placement |
| `IMG_3437.jpeg` | Original tag and verified garment information |
| `IMG_3438.jpeg` / `IMG_3438(1).jpeg` | Rear/inside reference; the owner confirms that the visible center neckline notch belongs to the front |

The four catalog images use `assets/products/clothes/planet_gold_couture_strapless_top_black_S_{collage,front,back,side}.png`, in **collage, front, back, side** gallery order. Their `src` and `full` URLs include `?v=20261203-shape-zip-1` so corrected photographs replace cached versions without changing the base filenames. Include the original-label reference within the collage; it is not a fifth gallery image. Disclose the AI reconstruction from original photographs and owner clarifications, the estimated side view, and the illustrative shape and fit.

The suggested asking price is **US$25**, at the upper end of the intended local positioning for this piece. The [Mango Ecuador textured strapless top at US$27.99](https://shop.mango.com/ec/es/p/teen/chica/tops/top-palabra-de-honor-textura/37067929/99/00) is a local retail comparator only. It is not the same garment or SKU, and an exact online match for the Planet Gold Couture style has not been verified. The comparison does not establish this item's original retail price.

## Underwear photography standard

Present underwear fitted and gently stretched on an **invisible adult mannequin**, with a clear three-dimensional shape. This supersedes flat-laid product treatment. Use a clean white background, with no visible body, skin, or mannequin.

- Create **four separate image outputs** for each style: collage, front, back, and side. Keep them consistent in shape, scale, lighting, and orientation.
- Preserve the photographed garment's actual color, fabric texture, cut, seams, trim, and real waistband lettering. Do not invent labels, material claims, or size-based measurements.
- Supplied front and back photographs may support a conservative ghost-mannequin shape and side visualization. Keep inferred structure consistent with the references, and retain the catalog's AI-edited image disclosure.
- **Every underwear item in the current batch is size M.** Use an adult size-M fit without assigning arbitrary dimensions. Do not apply that size to future batches without confirmation.
- Track each style's stock independently from its photographs. Multiple views do not represent multiple units, and a new style must not inherit another style's quantity.

### Current underwear inventory

The owner's latest counts supersede the earlier plain-black count. All six styles below are **size M**, available at **US$13 each or any 3 pairs for US$36**, for **18 pairs total**. The three-pair offer works out to **US$12 per pair**, saving **US$3** compared with three individual pairs. Customers may mix styles and colors, subject to each style's available stock. Front/back photographs are views of the same style and do not increase stock.

`window.BOW_UNDERWEAR_OFFER` in `site/catalog.js` holds the shared offer configuration: `{quantity: 3, total: 36, unitPrice: 13, size: 'M'}`. The offer applies to catalog products in the `underwear` category with size `M` and an individual price of `13`. Stock remains tracked per style; the offer does not create separate inventory or reserve pairs.

| Style | Units | Original front | Original back |
| --- | ---: | --- | --- |
| Navy blue, logo waistband | 1 | `IMG_3475.jpeg` | `IMG_3483.jpeg` |
| White, lace trim | 6 | `IMG_3480.jpeg` | `IMG_3481.jpeg` |
| Pale blush, black hearts and dots | 3 | `IMG_3486.jpeg` | `IMG_3487.jpeg` |
| Pale pink, logo waistband | 2 | `IMG_3488.jpeg` | `IMG_3489.jpeg` |
| Black, lace trim | 4 | `IMG_3484.jpeg` (earlier `IMG_3472.jpeg`) | `IMG_3485.jpeg` |
| Plain black, logo waistband | 2 | `IMG_3490.jpeg` | `IMG_3491.jpeg` |

Keep the two black styles separate. The plain black logo-waistband style is corrected from four units to **two**; the black lace-trim style remains **four**. All underwear galleries follow collage, front, back, side order and live within one dedicated collection at `underwear.html`.

## Default product image

For every product with a collage, put the collage first in `site/catalog.js`. Use that same first image for collection cards, homepage featured products, related products, and the initial product gallery view. Clothing galleries follow **collage, front, back, side** order. Beauty sets lead with their collage or group view, followed by the existing individual views. Products without a collage keep their existing first image.

## Accessory and beauty product photography

Lead accessory and beauty product galleries with a collage. For branded items, include a readable close-up of the product’s own label. After the collage, provide individually selectable photos in this order:

1. Front view of the complete item.
2. Top view.
3. Interior view when the item opens and the inside helps shoppers see its lining, pockets, compartments or capacity.

For individual beauty bottles, use the front-facing product photo. For a group of bottle variants, lead with a group collage and include a separate front photo of each variant.
