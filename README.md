# Under the Bow

A bilingual fashion, beauty, and gift catalog in Quito, Ecuador. The public storefront uses static HTML, CSS, and JavaScript and publishes to the existing [GitHub Pages website](https://jayjayanton.github.io/Under-the-Bow/).

## Ann Taylor and Jones New York pricing

Ann Taylor has a default asking price of US$55 and a minimum listing price of US$50. Apply this to future Ann Taylor uploads. Both the plum and abstract-print sleeveless tops are listed at US$55 each. The owner set US$45 as the opening price for the black-and-white Jones New York Signature piece.

The St. John’s Bay Classic Sweater is listed at a suggested US$35. Comparable Ecuador listings include [Excellent Ecuador’s striped Donna Karan sweater](https://excellent.com.ec/producto/sueter-donna-karan-e3afehlu/) and [Mango Ecuador’s striped V-neck pullover](https://shop.mango.com/ec/es/p/mujer/jerseis-y-cardigans/rayas/sudadera-algodon-rayas/17084145/05/00). The three new listings each show size M and one available unit.

## Public storefront

| Page | Purpose |
| --- | --- |
| `index.html` | Seasonal homepage and department links |
| `women.html` | Women's clothing with category filters |
| `underwear.html` | Underwear collection with style and price-tier filters, promotions and stock counts |
| `men.html` | Men's dress shirts and polos, with separate category filters |
| `beauty.html` | Beauty products and accessories |
| `shop.html` | All products, search, and price/name sorting |
| `product.html?id=…` | Individual product details, galleries, and purchase inquiries |
| `how-to-buy.html` | The inquiry and purchase process |

Women, Men, and Beauty are separate documents, with ordinary links that work on direct visits and refreshes under the repository's GitHub Pages path. Old department and beauty-product hash links redirect to their new destinations.

- Use the [collage photography and brand standard](#collage-photography-and-brand-standard) for every catalog upload. It covers Spanish artwork, verified brand headings, optional original-label insets and category-specific views.
- `site/catalog.js` is the shared source of product facts, bilingual descriptions, prices, quantities, image views, and contact configuration. A `null` price stays unconfirmed. The men's department includes four individually browsable garments.
- `site/storefront.js` handles search, filters, sorting, Spanish/English preference, galleries, the shopping cart, and prepared WhatsApp purchase inquiries. It requires no backend or GitHub API calls.
- `site/cart-model.js` contains the cart's quantity and variant rules and the shared underwear bundle calculation. It loads before `site/storefront.js`.
- `site/storefront.css` defines the shared responsive design.
- `site/cart.css` adds the cart dialog, header shopping-bag control and bottom-right WhatsApp action. It loads after `site/storefront.css`.
- `scripts/build-pages.mjs` contains page templates and shared header/footer markup. After changing templates, run `node scripts/build-pages.mjs` and commit the generated root HTML files. Catalog and stylesheet edits do not require generation.

The Pages workflow continues to deploy static files from `main`. Product cards lead to full product pages; gallery controls support buttons, thumbnails, keyboard arrows, and horizontal touch gestures. Photographs edited with AI are disclosed in the catalog and individual product details. Product condition descriptions follow the owner’s latest clarifications.

### C9 athletic pants, Levi’s jeans and Ann Taylor top

| Listing | Label size | Identifying details | Asking price |
| --- | --- | --- | ---: |
| C9 by Champion athletic pants | M | Wide heather-purple waistband, longitudinal seams and slightly flared hems. Made in Jordan. | US$30 |
| Levi’s Demi Curve jeans | 8/29 | Classic Rise, Straight, light-wash denim, arcuate stitching on the back pockets and attached paper hangtag. | US$60 |
| Ann Taylor plum sleeveless top | M | Wide neckline, seamed front panels, plain back and attached paper hangtag. Made in Indonesia. | US$55 |

The C9 and Levi’s prices are suggested asking prices. The owner set the Ann Taylor price. Inventory assumes one garment per listing. Each gallery lists the Spanish collage, front, back and side in that order and opens on the standalone front. The photographed garments and labels establish the details above. The side profiles and modeled fit are illustrative. See the [collage artwork sources](docs/collage-spanish-sources.md).

### Knit socks, Princess graphic tee and Circo skirt

The sock listing leads with an individual side view on an invisible foot-and-calf form and includes a collage of both designs. Each selectable style has its own side view, price per pair and stock limit. The charcoal striped pair comes from `IMG_3518(1).jpeg` and the heathered mauve pair from `IMG_3523(1).jpeg`. These original photographs establish the designs and supply the knit detail insets. The owner confirmed shoe sizes 6–12 for both designs. Fiber and brand are unconfirmed.

The orange tee uses a descriptive heading and preserves the original chest graphic from `IMG_3519.jpeg`–`IMG_3522.jpeg`. Its care label confirms M and 100% cotton. The Circo skirt uses `IMG_3524.jpeg`–`IMG_3526.jpeg`. Its original label confirms L, 80% cotton and 20% polyester.

### PINK sheet masks, Maidenform bra and Jenni lounge pants

- PINK masks are sold individually at US$5. Each design has two packets available. `IMG_3506.jpeg` and `IMG_3507.jpeg` supply the two front photographs. The collage uses an independently sourced PINK wordmark. Each Unicorn Glow packet contains one 27 g mask and each Rose Water Biocellulose packet contains one 12 g mask. The gallery includes both packages in the group collage. Selecting a mask displays its own photograph and tracks its quantity separately in the cart.
- Maidenform style 7199 has a printed size of 38C / 85C. The original references are `IMG_3510(1).jpeg` through `IMG_3513(1).jpeg`. The Jenni by Jennifer Moore pants are size M and 100% polyester per the sewn label in `IMG_3516(1).jpeg`, with `IMG_3515(1).jpeg` and `IMG_3517(1).jpeg` showing front and back. Both galleries list the collage, front, back and side in order. The standalone front is the primary photo. The Maidenform gallery also includes its photographed label. The Jenni gallery ends with the side view. Each garment is one inventory unit.

### Swimwear arrivals — 3 December 2026

Three complete bikini sets are listed under Women → **Trajes de baño / Swimwear**. Each has one available set; the listed price includes its top and bottom. These products are not part of the Victoria's Secret underwear offer.

| Product ID | Brand / set | Size | Price |
| --- | --- | --- | --- |
| `old-navy-magenta-floral-bikini-set` | Old Navy magenta floral, with broad halter ties and side-tie bottoms | S | US$35 per set |
| `decree-red-brown-floral-bikini-set` | Decree red floral top and differently patterned brown floral ruffle bottoms | S | US$35 per set |
| `old-navy-brown-string-bikini-set` | Old Navy solid chocolate-brown string bikini | XS | US$30 per set |

Source files are `IMG_3439(3).jpeg`–`IMG_3443(2).jpeg` and `IMG_3445(2).jpeg`–`IMG_3447(2).jpeg`; the exact mappings are in the image production records. Preserve the Decree set's two different exterior prints. Its source label is upside down and is displayed rotated 180 degrees, with the original lettering intact. The Old Navy brown label's 100% polyester claim refers only to its lining.

Each gallery contains four separate PNGs in **collage, front, back, side** order. The individual views are AI-assisted invisible-mannequin visualizations; the side view, unseen rear details and fit remain illustrative. Native collage composition in `scripts/build-swimwear-collages.mjs` adds exact source artwork, photographed label insets, sizes and verified features. The two Old Navy headers use the authentic oval asset from Gap Inc.'s official Old Navy page; their own older script labels remain visible separately. The Decree header uses the original crest and wordmark extracted from JCPenney's [2008 annual report, page 10](https://media.corporate-ir.net/media_files/irol/70/70528/ar08/images/JC_Penney-AR2008.pdf#page=10), with its original paths, colors and proportions. Its photographed sewn label remains in the smaller **Original label** inset. The prior enlarged tag photograph was a label reference, not a standalone brand-logo asset. The corrected collage URL uses `?v=20261203-decree-original-logo-1` to refresh cached images.

See [pricing and comparator limits](docs/swimwear-arrivals-pricing.md), [collage artwork provenance](docs/swimwear-collage-artwork.json), and the three individual image records: [Old Navy floral](docs/old-navy-floral-bikini-image-prompts.json), [Decree](docs/decree-floral-bikini-image-prompts.json), [Old Navy brown](docs/old-navy-brown-bikini-image-prompts.json).

### Local backend prototype

Clothing and beauty accessories storefront. Zero-subscription-cost MVP: FastAPI + SQLite locally (PostgreSQL-ready) + vanilla HTML/CSS/JS. Multiple images per clothing or beauty accessory product, inventory dashboard, storefront, and contact inquiries. This legacy local prototype has no cart or online checkout; the public GitHub Pages storefront has the inquiry cart described below. No AI APIs or paid services required.

## Run locally
1. `python -m venv .venv` and activate it.
2. `pip install -r requirements.txt`
3. `uvicorn backend.app:app --reload`
4. Open http://127.0.0.1:8000 (storefront) or http://127.0.0.1:8000/admin (dashboard).

Data is stored in `store.db`; photos in `uploads/`. Both are ignored by git. Change `DATABASE_URL` to a PostgreSQL SQLAlchemy URL later (install psycopg). Do not expose this server publicly until authentication, authorization, file security and persistent hosting are configured. The admin dashboard is **local-development only**, with no authentication.

The local backend accepts uploaded product images. There is no runtime AI integration or external image-generation API. The public catalog uses the prepared photographs in `assets/`.

## Future
Secure authentication, cloud image storage, PostgreSQL hosting, seller accounts, pagination and deployment.

## WhatsApp inquiries and shopping cart (GitHub Pages)

Customers can ask about one product from its detail page or add several items to the cart and send one availability inquiry. The header's shopping-bag button opens the cart for reviewing quantities and removing items. The cart persists in the customer's browser across page navigation and reloads when browser storage is available. The bottom-right WhatsApp action appears after preparing an inquiry or adding items, and the bilingual **Cómo comprar / How to purchase** page explains the complete flow.

WhatsApp opens with a **prepared message** containing the selected products and quantities; the customer reviews it and taps **Send** in WhatsApp. Opening the link does not send a message automatically. No payment is collected, no card details are requested, and **adding items or sending an inquiry does not reserve inventory**.

### Quantities, variants and pricing

- Cart quantities are capped at the catalog's available stock. Unique garments allow one unit; products with multiple verified units use their own recorded limits.
- Lip products with different shades require a shade selection. Each shade is a separate cart line with its own stock limit, so a group photograph does not imply several units of the same shade.
- All underwear sizes participate. Classic styles are **US$13 each or 3 for US$35**. Premium styles are **US$15 each or 3 for US$40**. Shoppers can mix styles, colors and sizes within each price tier. The cart and WhatsApp inquiry apply each tier’s discount to complete groups of three and use the unit price for remaining pairs. Classic is the default for everyday designs, including simple prints and lace trim. For the current assortment, keep Premium to a small edit of five to ten standout designs, such as statement glitter lettering, rhinestones with lace, or all-over floral lace.
- The seller confirms availability, the final price, payment and delivery before a purchase.
- **Owner-defined pricing policy:** All shop prices are negotiable unless the listing is explicitly marked fixed-price. The only fixed-price items are the **2b bebe snakeskin/sequin mini skirt at US$45** (`bebe-snakeskin-skirt`) and the **Club Room tartan dress shirt at US$50** (`club-room-plaid-dress-shirt`). Listings and product detail pages label prices in Spanish and English; WhatsApp inquiry messages distinguish negotiable from fixed prices. Negotiation happens with the seller rather than as an automatic cart discount.

### Approved contact configuration

`BOW_PURCHASE_CONFIG.sellerWhatsApp` in `site/catalog.js` uses **`15404069434`**, the seller's approved WhatsApp contact **+1 540 406 9434** supplied on 3 December 2026. WhatsApp links require the international number as digits without a leading `+`. `BOW_PURCHASE_CONFIG.sellerEmail` remains optional. This is a click-to-chat integration; it does not read WhatsApp conversations or automatically answer customers.

### Validation

Run `node scripts/test-cart.cjs` to check the cart model's stock limits, shade variants and underwear bundle totals. After editing page templates, run `node scripts/build-pages.mjs` to regenerate the eight public root HTML pages.

### Manual order workflow
1. Customer sends the prepared WhatsApp inquiry for one or several products, including the relevant sizes or shades and quantities.
2. Seller verifies stock, condition, final price, delivery/shipping and any applicable taxes; agrees on the total with buyer.
3. Seller creates a **one-time PayPhone payment link** in their verified merchant account and sends it directly to that buyer.
4. Seller independently verifies successful payment in the merchant dashboard, **not from a screenshot or buyer message**.
5. Seller records the sale and updates the quantities or marks sold items in the catalog. Until inventory automation exists, this is a manual action; avoid sending simultaneous links for the same unique item.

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


### Two 2b bebe skirts with owner-set asking prices

- `bebe-leopard-side-zip-skirt`: size S, **US$40 (negotiable)**. The zipper is on the **SIDE seam**, not front or back.
- `bebe-abstract-print-skirt-m`: size M, **US$40 (negotiable)**.
- The separate `bebe-snakeskin-skirt` remains **US$45 (fixed, not negotiable)**.

### Original size-M underwear inventory

The owner's latest counts supersede the earlier plain-black count. All six styles below are **size M**, available at **US$13 each or any 3 pairs for US$35**, for **18 pairs total**. The three-pair offer works out to approximately **US$11.67 per pair**, saving **US$4** compared with three individual pairs. Customers may mix styles and colors, subject to each style's available stock. Front/back photographs are views of the same style and do not increase stock.

`window.BOW_UNDERWEAR_OFFERS` in `site/catalog.js` defines both bundles. The storefront uses each underwear item’s unit price to identify its offer and tracks stock by style.

| Style | Units | Original front | Original back |
| --- | ---: | --- | --- |
| Navy blue, logo waistband | 1 | `IMG_3475.jpeg` | `IMG_3483.jpeg` |
| White, lace trim | 6 | `IMG_3480.jpeg` | `IMG_3481.jpeg` |
| Pale blush, black hearts and dots | 3 | `IMG_3486.jpeg` | `IMG_3487.jpeg` |
| Pale pink, logo waistband | 2 | `IMG_3488.jpeg` | `IMG_3489.jpeg` |
| Black, lace trim | 4 | `IMG_3484.jpeg` (earlier `IMG_3472.jpeg`) | `IMG_3485.jpeg` |
| Plain black, logo waistband | 2 | `IMG_3490.jpeg` | `IMG_3491.jpeg` |

Keep the two black styles separate. The plain black logo-waistband style is corrected from four units to **two**; the black lace-trim style remains **four**. All underwear galleries follow collage, front, back, side order and live within one dedicated collection at `underwear.html`.

### Mandatory construction gate — complete garment in every rear view (4 December 2026)

**Non-negotiable: render the complete assembled garment, never an isolated back panel.** This applies to all underwear and swimwear, especially thongs and V-strings, and supersedes any earlier prompt or example that treats the rear as a detached silhouette. The invisible mannequin is an empty three-dimensional form: its absence must not erase the front fabric. From behind, show the inner/reverse surface of the front panel wherever it is visible through or beside the rear lace, central connector, leg openings or gusset, in accordance with the original rear photograph. Preserve the two distinct fabric layers, their depth and overlap, accurate outer edges, actual lace shape, center strap width and length, attachment points, seams, trim and complete waistband-to-gusset loop. Do not fill genuine open space, invent fabric, mirror exterior-only graphics or rhinestones onto the inside, or transform a thong into a brief.

**Required generation and review procedure:**

1. Inspect the original front and rear photographs together. Identify the exterior front panel, its interior/reverse surface, the rear panel, waistband, connector and gusset. Establish which layers are visible in each angle. Use the original garment and owner corrections as the authority; do not use an inaccurate earlier generated image as a structural reference.
2. Include this explicit instruction in every applicable generation/edit prompt: "Rear view of the COMPLETE assembled garment on an invisible adult mannequin. The interior surface of the front fabric remains visible behind the rear lace and on both sides of the central strap wherever the reference shows it. Preserve its full continuous outline and the exact attachment to the gusset; distinguish front and rear layers with natural depth, edge stitching and subtle shadows. Do not replace the inner front fabric with a white void. Do not show the rear as a detached piece or invent exterior embellishments on its reverse."
3. Compare the full-resolution rear image against the real rear photograph before composing the collage. Reject any render with a missing front panel, incorrect panel orientation, wrong connector, inaccurate lace extent, reversed front/back or unsupported features. A disclosure that the image is illustrative does not excuse a known structural defect.
4. Use the same accepted rear image in the Spanish branded collage and the individual rear image. Thong/V-string galleries retain the owner's approved three-image order: collage, front, back (no extra side/tag image, no embedded price). Other styles retain their applicable gallery rules. Preserve verified size and authentic brand artwork; do not invent size or fiber content.
5. Publication is blocked until a visual comparison of both the individual rear and collage passes the above construction check. Record the reference photographs, reviewer outcome and selected asset paths before committing replacement imagery. File existence, generation completion, or successful deployment alone is not visual approval.

**Construction-reference QA checklist (4 December 2026):**

| Product ID | Original front / rear reference | Specific mandatory check |
| --- | --- | --- |
| `pink-multicolor-lace-vstring-small` | `IMG_3641(1).jpeg` / `IMG_3644(2).jpeg` | Exterior front is the multicolor printed panel with small pink lace corner accents; rear is the broad triangular pink floral lace and short flat pink elastic connector to the printed gusset. Show the continuous reverse of the printed front panel behind the rear assembly, including both sides of the connector; preserve its actual printed appearance and overlap. Size S/P is still pending confirmation. |
| `pink-turquoise-rhinestone-vstring-small` | `IMG_3645(1).jpeg` / `IMG_3647(2).jpeg` | Rhinestones are on the exterior front only. The rear has one broad triangular turquoise floral lace panel with center seam, short flat elastic connector and wider gusset attachment; show the smooth turquoise interior front fabric behind it and on both sides. Size S/P. |
| `pink-peach-floral-lace-thong-small` | `IMG_3648(2).jpeg` / `IMG_3650(3).jpeg` | Preserve the wide peach/cream floral lace waistband, center rear fabric strip and actual PINK tab; show the smooth interior front panel on both sides of the center strip, joining at the gusset. Size S/P. |

**Replacement record — 4 December 2026.** The three affected catalog galleries now point to new `collage-construction-fix.jpg`, `front-construction-fix.jpg`, and `back-construction-fix.jpg` assets in their existing product directories. The replacement collages use the corresponding selected individual front and rear views. Turquoise and peach rear illustrations restore the visible interior front fabric; fit, lace details and exact proportions remain illustrative and owner review is encouraged. Multicolor uses the original rear photograph with the background isolated, explicitly labeled as a real photograph, because the generated rear alternatives distorted the connector/gusset or removed the interior front panel. This is a fidelity-first interim exception to the ghost-mannequin presentation, not a claim that its final studio reconstruction is complete. Its size remains unconfirmed. No prices, stock, or product IDs were changed.


Original reference photographs are owner-supplied verification material, not automatically customer gallery images. All three existing product galleries require this visual correction. Preserve prices, inventory, product IDs, and other listings. Do not claim these images have been replaced until the replacement files are actually published and checked.


## Default product image

For every product, including new additions, use a clean standalone product photo as the primary image on department and search cards, homepage features, related products, cart thumbnails and the opening product detail view. Lead with the complete item from the front. Socks use their side profile. A set can use a clean photograph of its pieces together. When a shopper selects a variant, show its own product photo where available. Use the actual item’s gallery and preserve its front/back orientation and photographed details.

Keep the standard garment gallery ordered **Spanish branded collage, front, back, side** in `site/catalog.js`. The front is selected on entry even though the collage is the first thumbnail. Place supplemental evidence such as original tags, close-ups and source photos in the product details outside this strip. Thongs, V-strings and the designated pink zebra lace-and-bow panty retain their approved three-image strip of collage, front and back. Socks, bags and beauty products keep the angle and variant sets documented below. On a new listing, supply the primary image as a separate product photograph with the complete item visible.

## Collage photography and brand standard

Apply this standard to new uploads and to older covers being refreshed. Use the [white 2b bebe pinstripe trousers collage](assets/products/clothes/2b_bebe_pinstripe_trousers_white_M_collage.webp) for layout and the [2b bebe snakeskin skirt collage](assets/products/clothes/bebe_skirt_snakeskin_S_collage.webp) for a skirt example. The dated production records below describe prior releases. The active cover and gallery order for each listing are in `site/catalog.js`.

- **Brand heading.** For a branded item, find the authentic standalone logo or wordmark and verify it against the photographed item. Prefer artwork from the brand, its retailer, its trademark filing or an identifiable archive. Match the correct brand, sub-brand and era where possible. Place that source artwork at the top, preserving its lettering, proportions, spacing and colors. If a faithful standalone mark cannot be sourced, use the verified brand name in plain text. For an unidentified brand, lead with the Spanish product title. Keep sewn labels, paper tags and packaging photos out of the heading.
- **Language.** Write all text added to the image in Spanish, including the title, view captions, size badge, inset captions and feature callouts. Keep the original language and lettering on logos, packaging, garment graphics and labels. The catalog descriptions and controls remain bilingual.
- **Layout.** Use a white background, a centered heading and product title, complete views with clear captions, and a bottom strip with two or three brief details verified from the owner’s photographs, readable label or explicit corrections. Give the garment a prominent size badge using the exact confirmed size, including neck/sleeve measurements where supplied. Use a verified weight, piece count or shade for beauty products when relevant.
- **Label and details.** Include a small inset of this item’s original tag or label when it helps the buyer see the size, origin or another useful detail. Place the inset to the side or below the views and keep it clear of the garment. On the BCX trousers, keep the original size-3 label and closure photo in the right column. The Jenni by Jennifer Moore gallery has exactly four images, with the small label detail inside the collage. A genuine close-up of a closure, knit, trim or other distinguishing feature may take its place. Source label and brand artwork directly, and composite these exact elements over the finished photography. Record the artwork source. [Current artwork sources](docs/collage-spanish-sources.md)
- **Garments, swimwear and underwear.** Create front, back and side views on an invisible mannequin with a natural three-dimensional shape; standard clothing and boyshorts use one branded collage and those three separate views (four gallery images). Match color, cut, closures, seams, print and silhouette. For underwear, keep price and tags out of the collage and gallery; display pricing in the catalog.
- **Thong / V-string exception.** Use exactly three gallery images: one branded Spanish collage with full front and back views, followed by individual front and back ghost-mannequin views. Follow the navy logo-waistband panty collage as the design reference: prominent verified brand logo, centered readable size, two or three garment-detail close-ups within the collage, and brief Spanish labels for cutouts, seams, lace, fabric, elastic, trim or print. Close-ups do not count as extra gallery images. Do not add a side-angle gallery image, tag photograph or price panel. Ensure the waistband and gusset form a complete loop; where the front panel is visible from the back or the rear lace extends beyond the front, preserve that overlap, not a disconnected silhouette. Preserve approved artwork. The pink zebra lace-and-bow panty follows the two-angle format as a specific exception but is not a string thong. Describe verified material appearance and construction without inventing fiber percentages or unconfirmed sizes. Disclose approximate AI-generated details.
- **Socks.** Use one sock per design on an invisible foot and lower leg, in side profile with an open rounded cuff, shaped ankle, heel and toes. Keep the shaft length, colors, knit and pattern placement faithful to the original pair. For several designs, show a standalone side profile first and keep the group collage and individual styles available in the gallery. Use the original photographs for knit insets, state that fit is illustrative and display the price per pair.
- **Accessories and beauty.** Use the views appropriate to the actual item, such as the front and reverse of a cardholder or the opened interior of a case. For a single bottle use its front photo. For multiple bottle, shade or mask variants, keep the group collage in the gallery and use a standalone product photo for the primary image. Keep the product’s original printed language and visible details.
- **Check the published image paths.** Compare the cover with the white-trousers reference at card size and full size. Check that the heading, size, captions and margins are readable, the garments are visible from waist or neckline to hem, and the first gallery entry uses the same finished cover for both `src` and `full`. Refresh the image version when replacing a cover.

The earlier brand refresh covered the six Victoria’s Secret underwear styles, the Planet Gold top, the four men’s garments and five beauty covers. Its original production records are available for [apparel](docs/collage-brand-refresh-prompts.md) and [beauty](docs/beauty-collage-brand-refresh-prompts.md).

### Covers updated to the white-trousers layout

| Listing | Photographic sources and details |
| --- | --- |
| 2b bebe leopard skirt, S | The owner's `IMG_3402`, `IMG_3403` and `IMG_3405` show both faces, the embroidered mark, size label and side zipper. |
| 2b bebe multicolor skirt, M | `IMG_3398`, `IMG_3399` and `IMG_3400` show the print, rear gathered waistband, embroidered mark and size label. |
| PINK Nation V-neck tee, L | The header uses standalone PINK artwork. The original woven tag inset comes from `IMG_3113` and the print inset from `IMG_3127`. The cover uses the three existing studio views. |
| Victoria’s Secret New York cardholder | `IMG_3396` and `IMG_3397` supply the front and reverse, printed wordmark, paper hangtag and close-ups of the clasp, slots and studs. |

Each skirt gallery opens on the standalone front. Its main strip lists the collage and three garment views, with original item and label photos available separately as details. The side view, fit and drape are illustrative.

## First men's collection

The first men's batch contains **four distinct products: one short-sleeve polo and three long-sleeve dress shirts**. Each has one unit under the shop's existing new, unique-garment inventory convention. Multiple source photographs do not add units. Men remains a separate page at `men.html`; its filters are All, Dress shirts and Polos. Shop All also offers a Men filter.

| Product ID | Garment | Exact label size | Asking price | Original photographs |
| --- | --- | --- | ---: | --- |
| `merona-striped-polo` | Merona navy/ivory striped short-sleeve polo | L | US$25 | `IMG_3451.jpeg` front, `IMG_3452.jpeg` label, `IMG_3453.jpeg` back |
| `kirkland-gingham-dress-shirt` | Kirkland Signature Non-Iron navy/white gingham shirt | Neck 16½ in; sleeve 34 in | US$35 | `IMG_3454.jpeg` label, `IMG_3455.jpeg` front, `IMG_3456.jpeg` back |
| `club-room-plaid-dress-shirt` | Club Room Estate Easy Care Irish Tartan shirt | Neck 16½ in; sleeve 32/33 in | US$50 (fixed) | `IMG_3457.jpeg` packaged front, `IMG_3458.jpeg` brand label, `IMG_3459.jpeg` packaged reverse and size |
| `van-heusen-windowpane-dress-shirt` | Van Heusen blue windowpane shirt | M; neck 15–15½ in | US$50 (negotiable) | `IMG_3460.jpeg` folded front and inner label |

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

Use the shared collage standard above for accessory and beauty group covers. A small close-up of the item’s own label or packaging may illustrate a verified detail. After the cover, include individually selectable photographs for the available angles that help the buyer inspect the item.

1. Front view of the complete item.
2. Top view.
3. Interior view when the item opens and the inside helps shoppers see its lining, pockets, compartments or capacity.

For individual beauty bottles, use the front-facing product photo. For a group of bottle variants, include the group collage and the individual front photos in the gallery. Use a standalone product photo for the primary image.

### Beauty cover refresh

These five PNG covers replace only the first gallery image's `src` and `full` URLs. Each uses `?v=20261203-beauty-brand-1`. The shared CSS/JavaScript cache version is updated separately by the page generator. The remaining individual gallery views and their existing query versions stay unchanged.

| Product | Cover asset |
| --- | --- |
| Lancôme makeup case | `assets/products/beauty/lancome-case/collage.png` |
| Lancôme red-trim makeup case | `assets/products/beauty/lancome-red-trim/collage.png` |
| Lancôme two-piece makeup set | `assets/products/beauty/lancome-makeup-set/collage.png` |
| Lancôme Juicy Tubes duo | `assets/products/beauty/lancome-juicy-tubes/collage.png` |
| Lancôme Color Design lipstick group | `assets/products/beauty/lancome-color-design/trio.png` |

Preserve the catalog's existing prices and inventory quantities. The owner's latest clarification confirms that **all three cosmetic groups—the two-piece makeup set, Juicy Tubes duo and Color Design lipsticks—are unused and have been stored for some time**. Use that condition consistently in Spanish and English. Protective plastic covers are explicitly confirmed for the two-piece makeup set; do not extend that claim to the lip products. Per the owner's request, remove promotional-package assertions and validity/shelf-life-verification wording from product descriptions, inquiry messages and purchasing guidance. The three cosmetic `confirmShelfLife` flags are false. Do not replace those removed checks with unverified freshness, safety or expiry guarantees. Makeup-case accessories keep their category-appropriate descriptions and are sold empty.

The makeup set contains a four-shade eyeshadow palette and a separate cheek duo, and **no brush or applicator is included**. This omission applies only to the palette set; do not add a no-brush claim to lip products. Keep the set's empty applicator compartment visible. Earlier descriptions of scratches on the makeup-set cases, or statements implying that its price reflects damage or the missing brush, are superseded by the owner's correction.

Do not describe these cosmetics as pieces from a promotional set or package. That unsupported provenance assertion is removed from customer copy; preserve genuine photographed label printing such as “NOT FOR INDIVIDUAL SALE” without turning it into an added marketing claim. Keep the verified shades, finishes and visible original-label details. Color Design remains one per shade, now described as new and unused; its price and quantity remain unchanged. The exact generation prompts and reference paths are recorded in [the beauty collage brand refresh prompts](docs/beauty-collage-brand-refresh-prompts.md).


## Three separate 2b bebe arrivals — 3 December 2026

These are three separate new garments, with **one unit per product** under the shop’s established inventory convention. Do not combine the two tops into a set or infer additional units from their front/back/label photographs.

| Product ID | Garment | Label size | Asking price | Original source photographs: front / label / back |
| --- | --- | --- | ---: | --- |
| `bebe-white-pinstripe-trousers` | White trousers with subtle vertical pinstripes | M | US$45 | `IMG_3433(1).jpeg` / `IMG_3434(1).jpeg` / `IMG_3435(1).jpeg` |
| `bebe-white-studded-cutout-top` | White sleeveless studded chest-cutout top | S | US$35 | `IMG_3430.jpeg` / `IMG_3431.jpeg` / `IMG_3432.jpeg` |
| `bebe-black-studded-cutout-top` | Black sleeveless studded chest-cutout top | M | US$35 | `IMG_3426.jpeg` / `IMG_3427.jpeg` / `IMG_3428.jpeg` |

The trousers’ sewn label confirms made in Vietnam; both tops’ sewn labels confirm made in USA. Preserve the trousers’ wide waistband and belt loops, short horizontal front welt openings, buttoned rear pockets, subtle pinstripes and full-length legs. The tops retain their broad horizontal chest cutouts, mixed silver studs/faceted embellishments, plain backs and exposed center-back zippers. Do not invent composition, measurements, retail MSRP, hanging tags or exact style numbers.

Each product uses exactly **four separate PNGs**, ordered **collage, front, back, side**. The collage has the actual hot-pink brush 2B/bebe heading, its own sewn-label inset, verified size badge, and three supported detail callouts. Individual views use a clean white background and invisible adult female mannequin with natural fit. Side views and displayed fit are illustrative, disclosed in the catalog.

| Garment | Asset prefix under `assets/products/clothes/` |
| --- | --- |
| White trousers M | `2b_bebe_pinstripe_trousers_white_M` |
| White top S | `2b_bebe_studded_cutout_top_white_S` |
| Black top M | `2b_bebe_studded_cutout_top_black_M` |

Append `_collage.png`, `_front.png`, `_back.png`, or `_side.png`. The helper `studioClothingImages` supplies this four-PNG order, including each collage as the collection-card cover. The Women collection now includes **Pantalones / Trousers** as a separate filter. The shared page asset version is `20261203-bebe-arrivals-1`; product image filenames are new and do not need replacement-image cache keys.

Prices use the upper end of researched Ecuador asking ranges for locally available new stock; no exact-current-SKU or completed-sale match was verified. See [the pricing record](docs/2b-bebe-new-arrivals-pricing.md) for comparators and [the complete image production prompts](docs/2b-bebe-new-arrivals-image-prompts.md) for exact prompts, ordered references, final filenames and selected image hashes. The original uploaded source photographs remain unchanged.


## Slashed-back tops and American Eagle knit arrival — 3 December 2026

Three additional separate new garments, one unit each, following the standing inventory convention:

| Product ID | Garment | Exact label size | Asking price | Original source photos: front / label / back |
| --- | --- | --- | ---: | --- |
| `bebe-red-slashed-back-top` | Coral red 2b bebe sleeveless top | L | US$25 | `IMG_3423.jpeg` / `IMG_3424.jpeg` / `IMG_3425.jpeg` |
| `bebe-white-slashed-back-top` | Ivory white 2b bebe sleeveless top | L | US$25 | `IMG_3420.jpeg` / `IMG_3421.jpeg` / `IMG_3422.jpeg` |
| `american-eagle-marled-knit-top` | Black/ivory American Eagle Outfitters sleeveless knit top | S/P (Small) | US$30 | `IMG_3418.jpeg` / `IMG_3417.jpeg` / `IMG_3419.jpeg` |

Both 2b tops have a plain deep-scoop front and a higher back neckline with three vertical cutwork sections: a broad center of horizontal slashes and two narrow interlaced side columns. Keep that cutwork on the back. Their own labels use the older thin pink stacked **2b / bebe** mark and confirm made in USA; do not substitute the brush-script 2B logo from the earlier studded tops.

The American Eagle top has a relaxed shape, round neck, broad shoulder straps, black/ivory marled yarn, a textured open-knit front and a more closely knitted back with textured lower-edge detail. Its own navy label reads **AMERICAN EAGLE OUTFITTERS**, **S/P**, made in China. Preserve that original wordmark; do not invent an eagle icon, fibers, measurements or hardware.

Each garment has four separate PNGs: **collage, front, back, side**. The collage uses the actual own-label wordmark as its heading, an own-label inset, exact size and verified detail callouts. Individual views use clean white backgrounds and natural, relaxed invisible-mannequin presentation. Inferred side shape and displayed fit remain disclosed as illustrative.

| Product | Asset prefix under `assets/products/clothes/` |
| --- | --- |
| Red 2b top | `2b_bebe_slashed_back_top_red_L` |
| White 2b top | `2b_bebe_slashed_back_top_white_L` |
| American Eagle top | `american_eagle_marled_knit_top_black_ivory_S` |

Append `_collage.png`, `_front.png`, `_back.png` or `_side.png`. All three use `studioClothingImages` and the existing Tops filter. Latest shared page asset version: `20261203-knit-arrivals-1`. Catalog total after this addition: **27 products, including 18 women’s products**.

The [pricing record](docs/slashed-and-knit-arrivals-pricing.md) separates exact garment facts from approximate market comparisons. Full built-in image-generation prompts and ordered source references are recorded in [the red top record](docs/red-slashed-top-image-prompts.json), [the white top record](docs/white-slashed-top-image-prompts.json), and [the American Eagle record](docs/american-eagle-knit-image-prompts.json).

## American Eagle graphic tops and Southpole arrival — 3 December 2026

Three more separate garments, each new with one available unit under the standing clothing convention:

| Product ID | Garment | Verified size | Asking price | Original source photos: front / label / back |
| --- | --- | --- | ---: | --- |
| `american-eagle-favorite-t-long-sleeve` | American Eagle Favorite T, light heather gray with a pink/coral outlined graphic | S/P/CH (Small) | US$30 | `IMG_3414.jpeg` / `IMG_3415.jpeg` / `IMG_3416.jpeg` |
| `american-eagle-striped-racerback-tank` | American Eagle coral/light-gray striped racerback tank | S/P (Small), consistent with owner-confirmed S | US$25 | `IMG_3410.jpeg` / `IMG_3412.jpeg` (clear label) / `IMG_3413.jpeg` |
| `southpole-red-lace-up-top` | Southpole red sleeveless long top with gold graphics and front lacing | L | US$30 | `IMG_3406.jpeg` / `IMG_3407.jpeg` / `IMG_3409.jpeg` |

The Favorite T has long raglan sleeves, darker gray ribbed neckline/cuffs and three front graphic lines exactly **AMER / ICAN / EAGLE**. Keep the unusual word split. Its back is plain; faint lettering visible through the original flat-laid fabric is not a rear print. Its own label is printed inside the neckline and identifies Favorite T, American Eagle Outfitters, S/P/CH and made in China. Do not turn that printed label into a sewn tag.

The racerback has a scoop front, a narrow racerback bridge, a center-back seam, mottled coral/light-gray fabric, broad color bands and **four narrow coral stripes** across the lower body, separated by three pale gaps. Its original brand label is a narrow cream sewn strip. The newly supplied clear label photograph **`IMG_3412.jpeg`** reads **AMERICAN EAGLE OUTFITTERS**, **S/P** and **MADE IN VIETNAM / FABRIQUE AU VIETNAM**. Use the label-exact **S/P (Small)** size and **made in Vietnam**; this is consistent with the owner's earlier confirmation of S. This clear source supersedes the uncertainty from the earlier blurred `IMG_3411(1).jpeg` label photograph. Preserve the original sewn wordmark and lower size/origin tag in any label reproduction; do not substitute invented text. Historical prompts retain their original references and are not evidence that the clear label was available earlier. Fiber composition remains unverified.

The owner confirms **Southpole** for the red long top. Its own cream label has the gold script logo, size L and made in China. Preserve the deep front V with red lacing through **three pairs of gold-tone eyelets**, the gold brand script, animal-print accents, dark-red ornamental motifs and lower-side ruching. The back is plain with a center seam. RN 82628 is a registration number on the source label, not an exact style identifier.

Every garment has four separate PNGs in **collage, front, back, side** order. Collages use each garment's original branding at the top, its own label detail, a verified size badge and supported feature callouts. Individual views use a white background and invisible adult female mannequin with natural proportions. The existing photo note discloses AI editing, illustrative side views and displayed fit.

| Garment | Asset prefix under `assets/products/clothes/` |
| --- | --- |
| Favorite T | `american_eagle_favorite_t_gray_S` |
| Striped racerback | `american_eagle_striped_racerback_coral_gray_S` |
| Southpole top | `southpole_lace_up_top_red_L` |

Append `_collage.png`, `_front.png`, `_back.png` or `_side.png`. Favorite T appears under T-shirts; the racerback and Southpole garments appear under Tops. Current shared page asset version: `20261203-authentic-branding-1`. Catalog total after this batch: **30 products, including 21 women's products**. Each new garment's cart quantity is capped at one.

### Brand-artwork correction

The owner's follow-up rejected the approximate American Eagle headers and the distorted Southpole chest lettering. The three American Eagle collages now use the unchanged official current AMERICAN EAGLE wordmark from AEO Inc.; the Southpole collage uses the unchanged official Southpole website header asset. These heading assets are separate from the older logos on the garments themselves. All four label insets are direct crops of the owner's actual photographs, including the newly supplied clear racerback label. The Southpole collage additionally includes a direct original chest-print photo detail. The Southpole front and side were corrected with imagegen from the original artwork; they remain illustrative edited catalog views, not pixel-identical reproductions of the source photograph.

Seven corrected gallery files use `?v=20261203-authentic-branding-1`: the three American Eagle collages, the racerback front, and the Southpole collage/front/side. Gallery order, prices, quantities and cart behavior are preserved. `scripts/refresh-authentic-branding.mjs` composes the verified artwork and actual label crops. Source URLs, image hashes and correction scope are recorded in `docs/authentic-brand-artwork-correction.json`; original crop coordinates are in `assets/products/source-details/label-crops.json`.

The [pricing record](docs/graphic-top-arrivals-pricing.md) documents the selected upper-end Ecuador asking prices, category comparisons and limitations; no original MSRP or exact-SKU sold value is claimed. Exact built-in image-generation prompts, ordered references, corrections and final selected assets are recorded for [Favorite T](docs/american-eagle-favorite-t-image-prompts.json), [the racerback](docs/american-eagle-racerback-image-prompts.json) and [Southpole](docs/southpole-lace-up-image-prompts.json). Original uploaded photographs remain unchanged.

## Product photography rule — all tote bags (December 2026)

All **customer-visible tote bag photographs** must be isolated on a seamless white background. The primary gallery image is **one individual bag**, shown upright, gently filled out to reveal its natural three-dimensional form, with complete handles and a soft neutral contact shadow. Preserve the real logo orientation, typography, graphics, material finish, seams, straps, color, hardware and distinct construction. In particular the iridescent PINK tote has **horizontal** PINK lettering. Never show the user's bedroom, bedding, floor, containers or personal surroundings in any published gallery image, collage, product thumbnail or enlarged gallery URL.

A clean back, side, interior or label image may be added only after the room/background has been removed and the photographed details are accurate. When no clean additional image exists, the product gallery should contain only the approved white-background studio image; never substitute an old room-background photo or fabricate unsupported inner construction. Studio reconstructions must be disclosed as illustrative. Keep original source photos available for internal verification, not as gallery entries.

Aéropostale tote bags (the sage/yellow/gray color-variant item, cream Athletic Dept. tote and navy AÉRO 87 tote) are all listed at **US$25 per bag**. All variants keep their separately verified one-unit stock quantities. The gallery source for the December 3 revision is `assets/products/bags/studio-v2/`.

## December 3: size-S underwear additions and men's photography QA

New small-size Victoria’s Secret/PINK underwear are three distinct single-unit listings: navy logo boyshort (`S/P`), purple floral-lace panty (`S/P`), and pale lilac PINK “selfie love” scalloped panty (`S/P/CH`). These styles follow the collection’s current Classic and Premium bundle prices. Their gallery uses actual photographed garment cutouts on white, photographed original labels and no invented rear view for the navy garment.

**Open quality defect – men's listing photography:** The Croft & Barrow 36×32 trousers, Covington M quarter-zip, Tricots de Raphaël M sweater, Dockers S/C sweater and TUNNEL homme XL fleece vest were listed from flat-lay source photos instead of the agreed studio ghost-mannequin **collage → front → back → side** sequence. **They are not photo-QA-complete.** Do not describe them as compliant until all supported garment views are recreated with the actual silhouette, stitching, closure, labels and construction, an authentic original brand heading, a Spanish collage, and a customer-facing disclosure that inferred profile/fit are illustrative. Retain source photographs as verification assets; do not invent back closures or other unseen construction. Photo compliance and repository publication are separate states, and a successful GitHub Pages deployment does not imply photo compliance.

## Underwear gallery schema — December 3, 2026

Underwear product pages open on the standalone front. The standard thumbnail strip begins with the branded Spanish collage and then shows separate front, back and side images on white. Use the documented three-image exceptions above for the applicable styles. Preserve exact real garment cuts, lace, waistband stitching, colors and original product text; do not fabricate brand details. When a back view was not provided, label any reconstruction **ilustrativa**. Preserve confirmed per-style stock and apply the bundle for each garment’s price tier.

## December 3 correction — visible apparel product galleries

The December 3 correction replaces the eight recently imported clothing galleries (three S/P underwear products and five men’s garments) with **exactly four** client-facing images: (1) Spanish branded collage, (2) front, (3) back, (4) side, all with white backgrounds. No fifth tag photograph appears in the gallery. The source garment photographs remain preserved in their original repository directories for product-quality verification; the new gallery set lives in `assets/products/ghost-dec03/<id>/`. The navy Victoria’s Secret garment is **boyshorts**, not briefs. The purple lingerie has a broad floral-lace band, and the Dockers sweater has a plain gray back. When photographs did not document the back or side, those renderings are **illustrative** and must not be represented as exact photographic evidence. These are source-derived illustrations, not claims that the original garment was physically mounted on a model. All prices, stock counts and category assignments remain unchanged.

## December 3 — selected studio-view revision

The latest eight selected studio image sets replace the earlier `ghost-dec03` customer galleries, using `assets/products/ghost-studio-dec03/<product-id>/{collage,front,back,side}.webp`. The gallery order is exactly collage, front, back, lateral; the cover incorporates Spanish product information and a cropped real photographed garment detail, without a fifth tag thumbnail. The source-approved studio renders are illustrative, not photographs of a physical garment on a mannequin. Known discrepancy: the selected purple Victoria’s Secret rendering places the lace at the leg edges; the actual garment has a wide lace waistband. This is explicitly disclosed in the collage and item photo note. The latest selected renders are used as requested; the known mismatch is not a verified garment construction. The existing stock, prices, sizes and departments remain unchanged. The Covington knit description is corrected to vertical ribbing and Tricots brand name to St Raphaël. Earlier men’s dress shirts and unrelated products are not changed.


## Owner-approved lilac/white PINK brief correction — 4 December 2026

The item with stable product ID `pink-lilac-white-striped-boyshort-small` is a regular women's brief, not a boxer short. The owner approved the revised ghost-mannequin front, rear and side from `IMG_3632(1).jpeg`, `IMG_3633(1).jpeg` and `IMG_3634(1).jpeg`. Preserve the existing approved `collage-details.webp`; the three individual gallery views now reference the exact approved PNGs (`front-brief-corrected.png`, `back-brief-corrected.png`, `side-brief-corrected.png`). The solid lilac front with small gold dog emblem, curved leg openings, broad horizontal lilac/cream rear stripes and full rear coverage remain distinct. Update the bilingual name and description to brief rather than boyshort; retain the stable product ID, original label size S/P, US$13 price, one-unit stock and AI visualization disclosure. Side and fit remain illustrative. This does not resolve the three separately tracked thong rear-panel corrections.


## Peach floral lace thong — waistband and label correction (4 December 2026)

The owner's rear reference `IMG_3650(4).jpeg` and storefront screenshot `IMG_3757.png` establish two additional construction details: the floral lace waistband continues across the center back without a thick vertical knit strip covering it; the small cream PINK tab has vertically oriented lettering. The rear knit connector begins below the lace and overlays the visible interior front panel. The selected illustrative rear was compared against the reference and the logo orientation corrected. The updated collage uses that same rear and its vertical label detail, preserving the existing front, verified S/P size, price and stock. The new assets are `back-lace-vertical-v2.jpg` and `collage-lace-vertical-v2.jpg` in the peach product directory; the front asset remains unchanged. AI-rendered texture and fit remain illustrative.


## December 4 — first three of six additional PINK garments

These three source-checked garment-only gallery sets contain four separate images (Spanish branded collage, front, back, side) and actual photographed detail insets. Each has one unit under the standing inventory convention and participates in its price tier’s bundle. AI-rendered shape, fit, exact pattern placement and side profiles remain illustrative.

| Product ID | Size | Original front / label / rear |
| --- | --- | --- |
| `pink-green-gimme-more-boyshort-xs` | XS/TP | IMG_3652.jpeg / IMG_3653.jpeg / IMG_3651.jpeg |
| `pink-orange-heather-lace-back-small` | S/P | IMG_3663.jpeg / IMG_3664.jpeg / IMG_3665.jpeg |
| `pink-black-white-tiedye-hipster-small` | S/P/CH | IMG_3657.jpeg / IMG_3658.jpeg / IMG_3659.jpeg |

Assets: `assets/products/underwear-dec04-new/<product-id>/{collage,front,back,side}.jpg`. The pink/lilac Do You Girl, black floral lace-trim and terracotta hipster are held out of the live catalog until their complete gallery sets pass visual construction QA; rejected visible-mannequin composites must not be published. The original reference photographs remain the source of truth.


## December 4 — owner-selected multicolor V-string rear view

For `pink-multicolor-lace-vstring-small`, the owner selected the new studio illustration and explicitly requested replacing the individual back image. The unmodified selected PNG is `assets/products/underwear-dec04-review/pink-multicolor-lace-vstring-small/back-owner-approved-v3.png`. Both the thumbnail and enlarged image now use this asset. The existing front and collage are intentionally unchanged (the collage still contains the earlier rear depiction). The customer-facing photo note identifies the new rear as an illustration, not an actual photograph. Size S/P remains pending confirmation; price and stock are unchanged.


## December 4 — terracotta hipster and multicolor cover correction

Added `pink-terracotta-hipster-small` (S/P/CH, one unit, US$13) from IMG_3660(1).jpeg / IMG_3661(1).jpeg / IMG_3662(1).jpeg. The gallery contains exactly four images: Spanish PINK collage and front, rear and side garment-only studio views. The logo heading is reused from the previously sourced PINK artwork in the multicolor cover, and the three detail insets are exact crops of the owner’s garment photographs. The AI-generated side, fit and studio-lit color remain illustrative; no tag or price is included in the artwork. The black lace and pink “do you girl” styles are not published pending faithful render QA. The multicolor V-string cover now replaces only the old rear panel and its caption with the visually matching owner-selected image already stored as `back-owner-approved-v3.png`, preserving the original front, heading, size verification and detail insets; its new cover is `collage-owner-rear-v4.svg`. The previous README statement about the old rear being retained is superseded.


## December 4 — final three PINK garments

The remaining terracotta hipster, black floral lace-trim and dusty pink Do You Girl styles are in the catalog: size S, US$13 each, one unit per style. Each gallery has exactly four images, including a Spanish branded collage, front, rear and side ghost-mannequin views, plus original photographed detail insets inside the collage. No tag photograph or price panel is included. The existing verified PINK artwork is reused. AI-generated fit, shade, coverage, construction and rear tab orientation remain illustrative. The current all-size offers are documented under Quantities, variants and pricing. The multicolor thong collage embeds the exact owner-uploaded WebP image 10; the approved individual rear remains unchanged.
