# Under the Bow

A bilingual fashion, beauty, and gift catalog in Quito, Ecuador. The public storefront uses static HTML, CSS, and JavaScript and publishes to the existing [GitHub Pages website](https://jayjayanton.github.io/Under-the-Bow/).

## Public storefront

| Page | Purpose |
| --- | --- |
| `index.html` | Seasonal homepage and department links |
| `women.html` | Women's clothing with category filters |
| `underwear.html` | Six individually browsable underwear styles, with style filters and stock counts |
| `men.html` | Men's dress shirts and polos, with separate category filters |
| `beauty.html` | Beauty products and accessories |
| `shop.html` | All products, search, and price/name sorting |
| `product.html?id=…` | Individual product details, galleries, and purchase inquiries |
| `how-to-buy.html` | The inquiry and purchase process |

Women, Men, and Beauty are separate documents, with ordinary links that work on direct visits and refreshes under the repository's GitHub Pages path. Old department and beauty-product hash links redirect to their new destinations.

- `site/catalog.js` is the shared source of product facts, bilingual descriptions, prices, quantities, image views, and contact configuration. A `null` price stays unconfirmed. The men's department includes four individually browsable garments.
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

The four catalog images use `assets/products/clothes/planet_gold_couture_strapless_top_black_S_{collage,front,back,side}.png`, in **collage, front, back, side** gallery order. The collage's `src` and `full` URLs use `?v=20261203-brand-collages-1`; the separate front, back and side URLs retain `?v=20261203-shape-zip-1`. These query versions refresh corrected photographs without changing their base filenames. Include the original-label reference within the collage; it is not a fifth gallery image. Disclose the AI reconstruction from original photographs and owner clarifications, the estimated side view, and the illustrative shape and fit.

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

## Collage photography and brand standard

Apply this standing rule to **all new product collages**. Use `assets/products/clothes/bebe_skirt_snakeskin_S_collage.png` as the approved reference for the level of detail and presentation: the actual brand mark, a clear size badge, complete garment views, the original label, and concise feature callouts on a clean white background.

- Place the **original brand logo or wordmark from the item's actual label** at the top. Preserve its distinctive letterforms, proportions, spacing and colors; a generic-font rendering of the brand name does not satisfy this requirement. Do not invent an insignia, monogram or decorative brand element.
- Add a clear size badge using the photographed label or the owner's confirmed size. Preserve exact neck/sleeve designations where provided; do not substitute a guessed size or measurement.
- Show complete, unclipped views of the same item with consistent scale, lighting and margins. Keep the separate front, back and side images available in the gallery; the collage does not replace those files or change their order.
- Include a readable close-up of the item's **original label** where the supplied references show it. Preserve whether it is a paper hangtag, printed label or sewn label. If its own label is absent or unreadable, use a genuine waistband, trim or other product-detail inset instead. A clear logo on another item may establish the shared brand mark, but must not be presented as this item's label. Do not fabricate an absent label, unreadable text, care instructions, materials or manufacturing details.
- Include **two or three short, verified feature callouts** supported by the original photographs, readable label or the owner's explicit corrections. Highlight real details such as trim, closure, pattern or verified fabric composition; do not add unverified garment features.
- Keep the existing category-specific photography requirements for **beauty products and socks**. This branding and detail rule does not impose apparel views on those categories. Retain any required disclosure that unseen views or fit are illustrative.

The current refresh covers eleven collages: the six Victoria's Secret underwear styles, the Planet Gold top, and the four men's garments. Only their collage URLs use `?v=20261203-brand-collages-1`; every separate front, back and side URL stays unchanged. The five earlier approved women's collage designs remain unchanged as established references. Product facts, prices, stock and collage-first display order are unaffected by a collage refresh.

## First men's collection

The first men's batch contains **four distinct products: one short-sleeve polo and three long-sleeve dress shirts**. Each has one unit under the shop's existing new, unique-garment inventory convention. Multiple source photographs do not add units. Men remains a separate page at `men.html`; its filters are All, Dress shirts and Polos. Shop All also offers a Men filter.

| Product ID | Garment | Exact label size | Asking price | Original photographs |
| --- | --- | --- | ---: | --- |
| `merona-striped-polo` | Merona navy/ivory striped short-sleeve polo | L | US$25 | `IMG_3451.jpeg` front, `IMG_3452.jpeg` label, `IMG_3453.jpeg` back |
| `kirkland-gingham-dress-shirt` | Kirkland Signature Non-Iron navy/white gingham shirt | Neck 16½ in; sleeve 34 in | US$35 | `IMG_3454.jpeg` label, `IMG_3455.jpeg` front, `IMG_3456.jpeg` back |
| `club-room-plaid-dress-shirt` | Club Room Estate Easy Care Irish Tartan shirt | Neck 16½ in; sleeve 32/33 in | US$35 | `IMG_3457.jpeg` packaged front, `IMG_3458.jpeg` brand label, `IMG_3459.jpeg` packaged reverse and size |
| `van-heusen-windowpane-dress-shirt` | Van Heusen blue windowpane shirt | M; neck 15–15½ in | US$35 | `IMG_3460.jpeg` folded front and inner label |

### Verified garment details

Merona: 60% cotton / 40% polyester, made in Indonesia, horizontal pale stripes on very dark navy, a solid navy polo collar, short placket, and a stripe-matched wearer-left chest pocket. Kirkland: label reads Non-Iron and 100% extra-long-staple cotton, made in China; small gingham checks and a button-down collar. Keep its sleeve length at **34**, not 34/35. Club Room: the packaging confirms Easy Care, The Estate Dress Shirt, Irish Tartan, the stated size, and an original US$45 MSRP; this old ticket is not the current selling price. Van Heusen: plain pointed collar and light buttons; no collar-tip buttons are evidenced. Do not assign unverified material compositions to Club Room or Van Heusen, or claim a pocket for the three dress shirts based on these photographs.

### Photography and separate outputs

Each garment has **four separate PNGs** under `assets/products/clothes/`, in **collage, front, back, side** order. Every collage contains only views and label detail of that same garment. Use a clean white background and an invisible adult male mannequin with natural, comfortable proportions. Preserve the actual pattern scale, colors, collars, sleeves, buttons, and evidenced construction. The men's homepage department tile uses the separate Merona front view; product cards and galleries use their collages first.

| Garment | Asset prefix |
| --- | --- |
| Merona | `merona_striped_polo_navy_L` |
| Kirkland | `kirkland_signature_gingham_shirt_navy_white_16_5_34` |
| Club Room | `club_room_estate_plaid_shirt_green_16_5_32_33` |
| Van Heusen | `van_heusen_windowpane_shirt_blue_M` |

Append `_collage.png`, `_front.png`, `_back.png`, or `_side.png` to each prefix. Merona and Kirkland have original full front/back references; their side views and displayed fit are illustrative. Club Room and Van Heusen are photographed folded or packaged, so all unfolded views and hidden construction are conservative visualizations. The catalog discloses those limits. The Club Room removable Estate retail label must not become a permanent exterior badge. The complete generation prompts are recorded in `docs/mens-shirt-image-prompts.md`.

### Pricing basis — 3 December 2026

The prices are upper-end **asking-price recommendations for locally available new stock in Ecuador**, not verified exact-SKU sale values. No exact current SKU or completed Ecuador sale was verified. Practical asking ranges are Merona US$20–25, Kirkland US$30–35, Club Room US$28–35, and Van Heusen US$28–35.

- [De Prati men's polos](https://www.deprati.com.ec/polos/c/0224): indexed H&O polos at US$29.99 and Stefano striped polos at US$33.99–36.98. These are Ecuador category comparators, with different brands/designs. The price-bearing index was about four weeks old; direct retrieval did not expose checkout prices.
- [De Prati long-sleeve shirts](https://www.deprati.com.ec/camisas-manga-larga/c/02150101): indexed Expressions shirts at US$31.99 sale / US$39.99 previous, and Springfield shirts at US$40 sale / US$49.99 previous. The index was five days old. These support local category positioning for Kirkland; they are not an exact brand, fabric or model match.
- [Macy's Club Room regular-fit plaid dress shirt](https://www.macys.com/shop/product/club-room-mens-regular-fit-plaid-pattern-dress-shirt?ID=27281969): retrieved at US$24.99 promotional / US$60 regular. A newer easy-care stretch-cotton design, not this Estate shirt. The owner's photographed US$45 ticket is an original MSRP, not current market evidence.
- [Tiendamia Ecuador Van Heusen regular-fit checked shirt](https://tiendamia.com.ec/p/amz/b07dphnbl8/van-heusen-camisa-de-vestir-para-hombre-ajuste-regular-cuello): retrieved at US$37.21 promotional / US$41.46 previous. This is a different new Flex Collar model/size imported from the US. A final delivered checkout total was not verified.

## Accessory and beauty product photography

Lead accessory and beauty product galleries with a collage. For branded items, include a readable close-up of the product’s own label. After the collage, provide individually selectable photos in this order:

1. Front view of the complete item.
2. Top view.
3. Interior view when the item opens and the inside helps shoppers see its lining, pockets, compartments or capacity.

For individual beauty bottles, use the front-facing product photo. For a group of bottle variants, lead with a group collage and include a separate front photo of each variant.
