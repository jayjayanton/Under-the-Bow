# Collage brand refresh — production record

**Date:** 2026-12-03  
**Generation mode:** Built-in `image_gen` image generation and compositing edits.  
**Visual review:** All 11 collages approved for integration.  
**Cache version:** `20261203-brand-collages-1`

## Scope and presentation rules

This refresh gives each collage a prominent heading based on the brand logo visible in an original source label or tag, using the approved 2b bebe snakeskin-skirt collage as the retail-layout reference:

`assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`

The shared requirements are to preserve the existing product views, size, color and verified garment details; retain an appropriate original label, tag or waistband-detail inset; and add only the feature callouts supported by the individual prompt. The prompts below record the specific typography, colors, layout and fidelity constraints for each asset. The skirt is a presentation reference, not a source of product features for the other garments.

Only the collage assets are refreshed. The separate front, back and side assets retain their established appearance. The collage-first presentation remains in place: the collection card and initial product image use the collage, followed in the gallery by front, back and side views.

The exact prompt strings and reference paths below are copied from the saved production JSON records. Repository collage references identify the input versions at base commit `a8f701d8c45d6f9e5a11dc95ae2037bc2f7543d6`; the approved outputs replace those same paths. Original source photographs are the supplied uploads listed in the reference records. Local generated-image paths and GitHub blob SHAs are recorded as provenance, without asserting deployment status.

## Output assets

| No. | Product | Repository output path |
| --- | --- | --- |
| 1 | Merona striped polo | `assets/products/clothes/merona_striped_polo_navy_L_collage.png` |
| 2 | Kirkland Signature gingham shirt | `assets/products/clothes/kirkland_signature_gingham_shirt_navy_white_16_5_34_collage.png` |
| 3 | Club Room Estate plaid shirt | `assets/products/clothes/club_room_estate_plaid_shirt_green_16_5_32_33_collage.png` |
| 4 | Van Heusen windowpane shirt | `assets/products/clothes/van_heusen_windowpane_shirt_blue_M_collage.png` |
| 5 | Victoria’s Secret pink logo-waistband underwear | `assets/products/clothes/victorias_secret_logo_waistband_underwear_pink_M_collage.png` |
| 6 | Victoria’s Secret black lace-trim underwear | `assets/products/clothes/victorias_secret_lace_trim_underwear_black_M_collage.png` |
| 7 | Victoria’s Secret black logo-waistband underwear | `assets/products/clothes/victorias_secret_logo_waistband_underwear_black_M_collage.png` |
| 8 | Planet Gold Couture strapless top | `assets/products/clothes/planet_gold_couture_strapless_top_black_S_collage.png` |
| 9 | Victoria’s Secret navy logo-waistband underwear | `assets/products/clothes/victorias_secret_logo_waistband_underwear_navy_M_collage.png` |
| 10 | Victoria’s Secret white lace-trim underwear | `assets/products/clothes/victorias_secret_lace_trim_underwear_white_M_collage.png` |
| 11 | Victoria’s Secret heart-print underwear | `assets/products/clothes/victorias_secret_heart_print_underwear_blush_M_collage.png` |

## Source records

- `/workspace/scratch/69e2ac4f117a/tmp/brand-collages-mens-results.json`
- `/workspace/scratch/69e2ac4f117a/vs_brand_collage_refresh_styles.json`
- `/workspace/scratch/69e2ac4f117a/planet-gold-collage-brand-refresh.json`
- `/workspace/scratch/69e2ac4f117a/tmp/vs-brand-collages-review-results.json`

## Exact prompt records

### 1. Merona striped polo

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/tmp/brand-collages-mens-results.json` — array item 0; key=merona
- **Repository output:** `assets/products/clothes/merona_striped_polo_navy_L_collage.png`
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-ca95bf17-e1fe-4c50-9994-a9d1a90cb4f1.png`
- **GitHub blob SHA:** `a517c0a72b8bd6d0009d89b0c03b85d1b6e06e07`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/merona_striped_polo_navy_L_collage.png`
2. `/workspace/scratch/69e2ac4f117a/upload/IMG_3452.jpeg`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`

**Exact prompt:**

```text
Use case: compositing. Edit the existing product collage in image 1 for a real retail catalog. Image 2 is the original garment/brand-label evidence. Image 3 is the approved 2b bebe snakeskin-skirt collage STYLE reference. Redesign image 1's graphic framing to follow image 3's informative product-card hierarchy: original brand logo at the top, clear garment name, one large FRONT, smaller BACK and SIDE, original-label close-up, prominent size badge, and a restrained bottom strip of three short verified detail callouts with small simple icons. Keep this polished, spacious and readable; portrait 4:5, clean white background, thin border, subtle muted accent band. CRITICAL: faithfully reuse image 1's exact front/back/side garment depictions and label-detail content. Preserve colors, pattern scale, shirt construction, shape, buttons, lengths, folds and all verified facts. Do not redesign the garments or invent details. ONLY redesign the collage graphics and heading. The logo must be the actual distinctive wordmark/emblem from image 2, carefully isolated and cleaned, not the brand name typed in a generic font. Preserve original logo lettering, spacing and emblem; no invented emblem. The heading is a crisp brand-logo graphic, not a photograph of a fabric label. No price, inventory quantities, sales language, visible person/mannequin or other products. Keep separate views clearly captioned FRONT, BACK, SIDE and LABEL DETAIL. MERONA: reproduce the authentic all-capitals high-contrast serif MERONA® wordmark visible in image 2, including the original letterforms and small registered mark. Present it in ivory on a compact deep-navy logo panel at the top, large enough to be the unmistakable brand heading. Use matching deep-navy/ivory accents with ample white space. Exact garment title: STRIPED POLO. Size badge: SIZE L. Three verified feature captions: SHORT SLEEVES; CHEST POCKET; COTTON BLEND. The existing original label panel correctly states L and 60% COTTON / 40% POLYESTER; keep those correct and do not add fine-print care instructions. Preserve dark navy base, narrow ivory horizontal stripes, solid navy polo collar and left chest pocket.
```

### 2. Kirkland Signature gingham shirt

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/tmp/brand-collages-mens-results.json` — array item 1; key=kirkland
- **Repository output:** `assets/products/clothes/kirkland_signature_gingham_shirt_navy_white_16_5_34_collage.png`
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-e1cbd0d5-2380-48a9-8837-f0ce908efe92.png`
- **GitHub blob SHA:** `d27a92b38961d18a555286e50cc191d613d3fc9d`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/kirkland_signature_gingham_shirt_navy_white_16_5_34_collage.png`
2. `/workspace/scratch/69e2ac4f117a/upload/IMG_3454.jpeg`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`

**Exact prompt:**

```text
Use case: compositing. Edit the existing product collage in image 1 for a real retail catalog. Image 2 is the original garment/brand-label evidence. Image 3 is the approved 2b bebe snakeskin-skirt collage STYLE reference. Redesign image 1's graphic framing to follow image 3's informative product-card hierarchy: original brand logo at the top, clear garment name, one large FRONT, smaller BACK and SIDE, original-label close-up, prominent size badge, and a restrained bottom strip of three short verified detail callouts with small simple icons. Keep this polished, spacious and readable; portrait 4:5, clean white background, thin border, subtle muted accent band. CRITICAL: faithfully reuse image 1's exact front/back/side garment depictions and label-detail content. Preserve colors, pattern scale, shirt construction, shape, buttons, lengths, folds and all verified facts. Do not redesign the garments or invent details. ONLY redesign the collage graphics and heading. The logo must be the actual distinctive wordmark/emblem from image 2, carefully isolated and cleaned, not the brand name typed in a generic font. Preserve original logo lettering, spacing and emblem; no invented emblem. The heading is a crisp brand-logo graphic, not a photograph of a fabric label. No price, inventory quantities, sales language, visible person/mannequin or other products. Keep separate views clearly captioned FRONT, BACK, SIDE and LABEL DETAIL. KIRKLAND SIGNATURE: the original logo is bold white KIRKLAND uppercase above red handwritten cursive Signature with its long red strokes, on black. Faithfully reproduce this distinctive two-line original logo, including its script shape, as a compact crisp black logo panel centered at the top. Do NOT write KIRKLAND SIGNATURE as a generic serif title. Use deep-navy accents and tiny restrained brand-red highlights. Exact garment title: GINGHAM DRESS SHIRT. Size badge: NECK 16½″ and SLEEVE 34″, clearly separate, no added range. Three verified feature captions: LONG SLEEVES; NON-IRON; 100% COTTON. Preserve the existing label detail, original navy/white tiny gingham, pale buttons and button-down collar tips. No added pocket.
```

### 3. Club Room Estate plaid shirt

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/tmp/brand-collages-mens-results.json` — array item 2; key=club-room
- **Repository output:** `assets/products/clothes/club_room_estate_plaid_shirt_green_16_5_32_33_collage.png`
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-9e5b555a-d501-48ff-ab04-a23e21800599.png`
- **GitHub blob SHA:** `53605bf690c0dfdad47aad83c28aaccf0fce3cb5`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/club_room_estate_plaid_shirt_green_16_5_32_33_collage.png`
2. `/workspace/scratch/69e2ac4f117a/upload/IMG_3458.jpeg`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`

**Exact prompt:**

```text
Use case: compositing. Edit the existing product collage in image 1 for a real retail catalog. Image 2 is the original garment/brand-label evidence. Image 3 is the approved 2b bebe snakeskin-skirt collage STYLE reference. Redesign image 1's graphic framing to follow image 3's informative product-card hierarchy: original brand logo at the top, clear garment name, one large FRONT, smaller BACK and SIDE, original-label close-up, prominent size badge, and a restrained bottom strip of three short verified detail callouts with small simple icons. Keep this polished, spacious and readable; portrait 4:5, clean white background, thin border, subtle muted accent band. CRITICAL: faithfully reuse image 1's exact front/back/side garment depictions and label-detail content. Preserve colors, pattern scale, shirt construction, shape, buttons, lengths, folds and all verified facts. Do not redesign the garments or invent details. ONLY redesign the collage graphics and heading. The logo must be the actual distinctive wordmark/emblem from image 2, carefully isolated and cleaned, not the brand name typed in a generic font. Preserve original logo lettering, spacing and emblem; no invented emblem. The heading is a crisp brand-logo graphic, not a photograph of a fabric label. No price, inventory quantities, sales language, visible person/mannequin or other products. Keep separate views clearly captioned FRONT, BACK, SIDE and LABEL DETAIL. CLUB ROOM: faithfully reproduce the actual gold Club [small shield with diagonal bars surrounded by a laurel] Room logo from the original navy neck label in image 2. Keep the larger C and R, smaller letter sizes, spaced serif lettering, and the shield-and-laurel emblem BETWEEN the words. Isolate this authentic logo as a crisp gold-on-deep-navy panel at the top; do not use generic CLUB ROOM uppercase text. Use restrained deep-navy and muted-gold accents. Exact garment title: ESTATE DRESS SHIRT. Size badge: NECK 16½″ and SLEEVE 32/33″. Three verified feature captions: LONG SLEEVES; EASY CARE; IRISH TARTAN. Preserve the correct original-label close-ups, including orange size panel, and keep the original plaid garment views exactly. The removable Estate retail label is not permanent shirt decoration: no exterior badge. Keep a small discreet footer exactly: UNFOLDED VIEWS ARE ILLUSTRATIVE.
```

### 4. Van Heusen windowpane shirt

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/tmp/brand-collages-mens-results.json` — array item 3; key=van-heusen
- **Repository output:** `assets/products/clothes/van_heusen_windowpane_shirt_blue_M_collage.png`
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-4e5dcc37-8e72-4c21-87e7-bd2d3a6d44cf.png`
- **GitHub blob SHA:** `4d11d902f75c8f770a4910b27c43041348ae2837`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/van_heusen_windowpane_shirt_blue_M_collage.png`
2. `/workspace/scratch/69e2ac4f117a/upload/IMG_3460.jpeg`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`

**Exact prompt:**

```text
Use case: compositing. Edit the existing product collage in image 1 for a real retail catalog. Image 2 is the original garment/brand-label evidence. Image 3 is the approved 2b bebe snakeskin-skirt collage STYLE reference. Redesign image 1's graphic framing to follow image 3's informative product-card hierarchy: original brand logo at the top, clear garment name, one large FRONT, smaller BACK and SIDE, original-label close-up, prominent size badge, and a restrained bottom strip of three short verified detail callouts with small simple icons. Keep this polished, spacious and readable; portrait 4:5, clean white background, thin border, subtle muted accent band. CRITICAL: faithfully reuse image 1's exact front/back/side garment depictions and label-detail content. Preserve colors, pattern scale, shirt construction, shape, buttons, lengths, folds and all verified facts. Do not redesign the garments or invent details. ONLY redesign the collage graphics and heading. The logo must be the actual distinctive wordmark/emblem from image 2, carefully isolated and cleaned, not the brand name typed in a generic font. Preserve original logo lettering, spacing and emblem; no invented emblem. The heading is a crisp brand-logo graphic, not a photograph of a fabric label. No price, inventory quantities, sales language, visible person/mannequin or other products. Keep separate views clearly captioned FRONT, BACK, SIDE and LABEL DETAIL. VAN HEUSEN: reproduce the exact white narrow condensed uppercase VAN HEUSEN wordmark on the black inner-neck label shown in image 2, with the distinctive narrow letterforms and tracking, correctly rotated horizontal. Present this original logo as a crisp compact black panel at the top. Do not add an invented VH symbol or generic wide serif lettering. Use slate-blue and charcoal accents. Exact garment title: WINDOWPANE DRESS SHIRT. Size badge: SIZE M, with smaller NECK 15–15½″. Three verified feature captions: LONG SLEEVES; WINDOWPANE CHECK; POINT COLLAR. Preserve the original slate-blue fine pale windowpane grid, light buttons, pale inner neck lining, relaxed shape and plain collar WITHOUT collar-tip buttons. Keep the original-label detail truthful, no unverified fabric claims. Keep a small discreet footer exactly: UNFOLDED VIEWS ARE ILLUSTRATIVE.
```

### 5. Victoria’s Secret pink logo-waistband underwear

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/vs_brand_collage_refresh_styles.json` — tasks[0]; id=vs_pink_logo
- **Repository output:** `assets/products/clothes/victorias_secret_logo_waistband_underwear_pink_M_collage.png`
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-e4f28517-f3f2-4d33-bb53-04ac2fecb1e6.png`
- **GitHub blob SHA:** `ed748f7a868a673167f0987fc34d8fdd2d4107e1`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/victorias_secret_logo_waistband_underwear_pink_M_collage.png`
2. `/workspace/scratch/69e2ac4f117a/upload/IMG_3488.jpeg`
3. `/workspace/scratch/69e2ac4f117a/upload/IMG_3489.jpeg`
4. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`

**Exact prompt:**

```text
Use case: compositing edit.
Create ONE finished premium square product collage by redesigning ONLY the layout, heading branding, captions, size badge and supported callouts of image 1. Image 1 is the edit target and the authoritative source for the three already-approved ghost-mannequin garment views: retain their exact silhouette, cut, seam placement, fabric texture, color, trim, proportions and viewing directions. Reuse these views, changing only their scale and position; do not design a different garment. Images 2 and 3 are actual original photographs for product truth and authentic branding/detail. Image 4 is STYLE/LAYOUT REFERENCE ONLY: the approved 2b bebe skirt collage. Do not copy its skirt, brand, size, sequins, zipper or feature claims.
Match image 4's clear branded hierarchy and detailed retail treatment, with a clean white square canvas, a very thin blush border, restrained soft-blush accents and dark charcoal type. Use the actual VICTORIA'S SECRET wordmark faithfully reproduced from the original source branding at the top: preserve its distinctive letterforms, small-cap proportions, spacing and stacked two-line brand arrangement where evidenced. It must look like the original brand logo, not a generic typed serif title. Do not add a VS monogram, wings, crest or invented emblem. One large complete FRONT view occupies the left/main area; smaller complete BACK and SIDE views occupy the right. Keep all garment edges inside the canvas with generous white margins. Include a crisp detail inset and a prominent soft-blush badge reading exactly SIZE M, with M clearly larger. Add neat small captions FRONT, BACK, SIDE and the specified detail caption. At the bottom place exactly three balanced feature callouts, using only the exact verified text specified below. Keep feature icons minimal or omit them. Preserve the clothing as three-dimensional invisible-adult-mannequin views; no body, skin, mannequin, hanger or props. Do not add prices, stock counts, fabric percentages, care instructions, barcodes, dimensions, countries, slogans, other products or watermarks. Only the visual presentation changes.
Product-specific instructions: This is the PALE PINK PLAIN-TRIM logo-waistband underwear, size M. Lock image 1's approved pale blush-pink color and front/back/side shapes. The narrow waistband has the actual repeated white VICTORIA'S SECRET lettering; preserve it and the plain stitched leg edges. The authentic paper hangtag in original image 3 supplies the source wordmark for the top logo. For the detail inset, show the REAL logo waistband from the supplied originals, matching its pale pink fabric and white lettering; caption it WAISTBAND DETAIL. Do not replace the waistband with lace and do not invent a sewn brand label. Exact bottom callouts: LOGO WAISTBAND | PLAIN TRIM | PALE PINK. No inferred material or cut name. Make the completed collage refined, consistent with the approved reference and clearly dedicated to this one pink style.
```

### 6. Victoria’s Secret black lace-trim underwear

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/vs_brand_collage_refresh_styles.json` — tasks[1]; id=vs_black_lace
- **Repository output:** `assets/products/clothes/victorias_secret_lace_trim_underwear_black_M_collage.png`
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-53b2226b-9942-4d93-9e5c-343a0f08ab3e.png`
- **GitHub blob SHA:** `a23845ffae344fe000e0f97caea3a99611e68b3e`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/victorias_secret_lace_trim_underwear_black_M_collage.png`
2. `/workspace/scratch/69e2ac4f117a/upload/IMG_3484.jpeg`
3. `/workspace/scratch/69e2ac4f117a/upload/IMG_3485.jpeg`
4. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`

**Exact prompt:**

```text
Use case: compositing edit.
Create ONE finished premium square product collage by redesigning ONLY the layout, heading branding, captions, size badge and supported callouts of image 1. Image 1 is the edit target and the authoritative source for the three already-approved ghost-mannequin garment views: retain their exact silhouette, cut, seam placement, fabric texture, color, trim, proportions and viewing directions. Reuse these views, changing only their scale and position; do not design a different garment. Images 2 and 3 are actual original photographs for product truth and authentic branding/detail. Image 4 is STYLE/LAYOUT REFERENCE ONLY: the approved 2b bebe skirt collage. Do not copy its skirt, brand, size, sequins, zipper or feature claims.
Match image 4's clear branded hierarchy and detailed retail treatment, with a clean white square canvas, a very thin blush border, restrained soft-blush accents and dark charcoal type. Use the actual VICTORIA'S SECRET wordmark faithfully reproduced from the original source branding at the top: preserve its distinctive letterforms, small-cap proportions, spacing and stacked two-line brand arrangement where evidenced. It must look like the original brand logo, not a generic typed serif title. Do not add a VS monogram, wings, crest or invented emblem. One large complete FRONT view occupies the left/main area; smaller complete BACK and SIDE views occupy the right. Keep all garment edges inside the canvas with generous white margins. Include a crisp detail inset and a prominent soft-blush badge reading exactly SIZE M, with M clearly larger. Add neat small captions FRONT, BACK, SIDE and the specified detail caption. At the bottom place exactly three balanced feature callouts, using only the exact verified text specified below. Keep feature icons minimal or omit them. Preserve the clothing as three-dimensional invisible-adult-mannequin views; no body, skin, mannequin, hanger or props. Do not add prices, stock counts, fabric percentages, care instructions, barcodes, dimensions, countries, slogans, other products or watermarks. Only the visual presentation changes.
Product-specific instructions: This is the BLACK LACE-TRIM underwear, size M, with narrow scalloped lace on the waistband and leg edges. Preserve image 1's exact approved black front/back/side shapes, coverage, seams and delicate narrow lace; do not widen the lace or turn the main fabric into lace. Use the actual stacked VICTORIA'S SECRET wordmark printed on the cream PAPER HANGTAG visible in original image 2 as the source for the top brand logo. The detail inset must retain that same authentic cream PAPER hangtag resting beside the garment's real black lace edge, as shown in the references; it is cardstock with a clean cut edge, never a sewn cloth label and never attached by invented stitching. Preserve only the genuine brand text, with no fabricated care text, size text, price, barcode or material line on the tag. Caption the inset ORIGINAL TAG. Exact bottom callouts: SCALLOPED LACE | LACE-TRIM EDGES | BLACK. Keep this lace style distinct from the plain logo-waistband black style.
```

### 7. Victoria’s Secret black logo-waistband underwear

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/vs_brand_collage_refresh_styles.json` — tasks[2]; id=vs_black_logo
- **Repository output:** `assets/products/clothes/victorias_secret_logo_waistband_underwear_black_M_collage.png`
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-e6b3659c-fa9a-4a46-9a96-00293e3000a3.png`
- **GitHub blob SHA:** `f6c3f74f480a4aeac623fffc8ccc08aaa877999f`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/victorias_secret_logo_waistband_underwear_black_M_collage.png`
2. `/workspace/scratch/69e2ac4f117a/upload/IMG_3490.jpeg`
3. `/workspace/scratch/69e2ac4f117a/upload/IMG_3491.jpeg`
4. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`
5. `/workspace/scratch/69e2ac4f117a/upload/IMG_3484.jpeg`

**Exact prompt:**

```text
Use case: compositing edit.
Create ONE finished premium square product collage by redesigning ONLY the layout, heading branding, captions, size badge and supported callouts of image 1. Image 1 is the edit target and the authoritative source for the three already-approved ghost-mannequin garment views: retain their exact silhouette, cut, seam placement, fabric texture, color, trim, proportions and viewing directions. Reuse these views, changing only their scale and position; do not design a different garment. Images 2 and 3 are actual original photographs for product truth and authentic branding/detail. Image 4 is STYLE/LAYOUT REFERENCE ONLY: the approved 2b bebe skirt collage. Do not copy its skirt, brand, size, sequins, zipper or feature claims.
Match image 4's clear branded hierarchy and detailed retail treatment, with a clean white square canvas, a very thin blush border, restrained soft-blush accents and dark charcoal type. Use the actual VICTORIA'S SECRET wordmark faithfully reproduced from the original source branding at the top: preserve its distinctive letterforms, small-cap proportions, spacing and stacked two-line brand arrangement where evidenced. It must look like the original brand logo, not a generic typed serif title. Do not add a VS monogram, wings, crest or invented emblem. One large complete FRONT view occupies the left/main area; smaller complete BACK and SIDE views occupy the right. Keep all garment edges inside the canvas with generous white margins. Include a crisp detail inset and a prominent soft-blush badge reading exactly SIZE M, with M clearly larger. Add neat small captions FRONT, BACK, SIDE and the specified detail caption. At the bottom place exactly three balanced feature callouts, using only the exact verified text specified below. Keep feature icons minimal or omit them. Preserve the clothing as three-dimensional invisible-adult-mannequin views; no body, skin, mannequin, hanger or props. Do not add prices, stock counts, fabric percentages, care instructions, barcodes, dimensions, countries, slogans, other products or watermarks. Only the visual presentation changes.
Product-specific instructions: This is the PLAIN BLACK logo-waistband underwear, size M. Lock image 1's approved front/back/side shapes, black color, ordinary stitched leg edges, real seams and narrow elastic waistband with subtle gray VICTORIA'S SECRET lettering. There is NO LACE on this product. Additional image 5 is a BRAND-LOGO-ONLY source: its original cream paper swingtag shows the authentic stacked VICTORIA'S SECRET wordmark. Extract only that wordmark for the top heading; do not copy image 5's lace garment or add its tag to this product. For this product's detail inset use only its own authentic black logo waistband from original images 2/3 and image 1, preserving the subtle gray lettering and actual texture. Caption it WAISTBAND DETAIL. Do not invent a sewn tag or change the waistband lettering into bright white. Exact bottom callouts: LOGO WAISTBAND | PLAIN TRIM | BLACK. Keep the plain black style distinct from the lace-trim black style.
```

### 8. Planet Gold Couture strapless top

- **Mode:** built-in image_gen; single compositing edit
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/planet-gold-collage-brand-refresh.json` — root object
- **Repository output:** `assets/products/clothes/planet_gold_couture_strapless_top_black_S_collage.png`
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-677f916e-fb29-49c7-a6d8-db614839891c.png`
- **GitHub blob SHA:** `2588861c5cef5b202f69199c37312752a60fb141`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/upload/IMG_3437.jpeg`
2. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/planet_gold_couture_strapless_top_black_S_front.png`
4. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/planet_gold_couture_strapless_top_black_S_back.png`
5. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/planet_gold_couture_strapless_top_black_S_side.png`

**Exact prompt:**

```text
Use case: compositing. Create ONE finished premium retail product collage for the black Planet Gold Couture strapless top, size S. Portrait 4:5 composition, approximately 1122 x 1402 pixels, opaque pure white background.

INPUT ROLES: Image 1 is the ORIGINAL PHOTOGRAPH of the authentic sewn Planet Gold Couture brand/size label; it is the authority for the genuine logo and the original-label inset. Image 2 is a STYLE REFERENCE ONLY: the 2b bebe skirt collage demonstrates a strong genuine brand heading, large front photograph, smaller back and side, label inset, size badge and three feature callouts. Do NOT transfer its skirt, snakeskin, sequins, pink color, 2b logo or wording. Images 3, 4 and 5 are the approved corrected FRONT, BACK and SIDE product photographs and are authoritative for the garment's EXACT appearance. Preserve their photographic silhouettes, neckline shapes, black knit texture, seams, proportions and lighting when composing; do not redesign or reinterpret the top.

DESIGN: A clean rich white, black and muted-gold retail composition. Thin muted-gold outer border, ample white space, restrained gold separators and soft rounded badges. A large, unmistakable genuine PLANET GOLD COUTURE brand logo at the top, taken from image 1's sewn-label wordmark: preserve its exact uppercase serif letterforms/proportions and small TM, together with the small secondary cities line "NEW YORK  TOKYO  PARIS  LOS ANGELES". Render this as a faithful cleaned reproduction of the photographed mark, not an arbitrary default serif heading. A restrained black header plaque with the source's light ivory wordmark and subdued city line is suitable. Do not invent an emblem, initials, crown or different brand identity. Below, a simple muted-gold title ribbon reading "BLACK STRAPLESS TOP".

PRODUCT LAYOUT: The FRONT from image 3 dominates the left half and lower-left area. Place the BACK from image 4 at upper right and SIDE from image 5 at lower right. Keep every complete hem/top edge visible, clean margins and no overlap covering any garment detail. Add a neatly framed photographic ORIGINAL LABEL inset using the sewn brand and hanging size/composition tag visible in image 1; retain the authentic label appearance rather than a fabricated typed certificate. Crop out the holiday tablecloth and the lower paper Macy's hangtag. Add a separate clear muted-gold "SIZE" / "S" badge near the inset. Use small tidy view badges with exact text "FRONT", "BACK", and "SIDE · ILLUSTRATIVE"; the inset caption is "ORIGINAL LABEL".

FEATURE ROW: Along the bottom, one refined strip split into three equal callouts. The ONLY feature callouts are exactly "STRAPLESS", "FRONT NOTCH", and "BACK ZIPPER". Use restrained simple outline symbols if useful; no additional product claims.

LOCKED GARMENT INVARIANTS: This is the same long black top from images 3–5, NOT a dress or cropped bustier. Preserve the elongated, gently angular, shallow front neckline with subtly pointed outer edges and the small central U-shaped FRONT notch; preserve its fitted bust and waist, slight hem flare, long length and matte black fine stretch-knit. Keep broad, natural elongated bust volume: NO circular molded cups, cup seams, boning, underwire, corset panels, straps, sleeves, extra cuts, decorative hardware or invented construction. The BACK has a discreet closed center-back zipper with a small dark upper pull and narrow closure line blending into the center seam, precisely as image 4. Do not put the notch in the back or move the zipper to the front/side. Side remains the same left-facing illustrative profile from image 5. No visible mannequin, body, skin, hanger or human.

Deliver only ONE polished finished collage with accurate readable lettering, a strong photographed-brand identity, controlled visual hierarchy and the three approved garment views. No price, stock quantity, sale badge, website mark, watermark or extra claims.
```

### 9. Victoria’s Secret navy logo-waistband underwear

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/tmp/vs-brand-collages-review-results.json` — array item 0; key=navy
- **Repository output:** `assets/products/clothes/victorias_secret_logo_waistband_underwear_navy_M_collage.png`
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-c4442353-2aac-43c0-bc67-0a7e11e3bc6b.png`
- **GitHub blob SHA:** `fd78c9fc6c55db0c28b0acb3178ffb2802b4b2d7`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/victorias_secret_logo_waistband_underwear_navy_M_collage.png`
2. `/workspace/scratch/69e2ac4f117a/upload/IMG_3484.jpeg`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`
4. `/workspace/scratch/69e2ac4f117a/upload/IMG_3475.jpeg`
5. `/workspace/scratch/69e2ac4f117a/upload/IMG_3483.jpeg`

**Exact prompt:**

```text
Use case: compositing.
Asset type: finished retail product collage, portrait 4:5.
Primary request: Refresh the graphic presentation of image 1 using the detailed layout of the approved snakeskin-skirt collage in image 3. Image 1 is the EDIT TARGET and immutable reference for this garment's fitted FRONT, BACK and SIDE views. Image 2 is the photographed Victoria's Secret paper hangtag on a DIFFERENT black garment, provided ONLY as evidence for the shared brand wordmark. It must never be presented as this item's own tag or garment. Image 3 is STYLE ONLY: do not copy its skirt, 2b logo, zipper, material claims, or text. Remaining images are this item's ORIGINAL PHOTOGRAPHS for truthful detail insets and color/construction confirmation.
Layout: portrait 4:5, clean white background with a very thin soft-blush border; charcoal type, restrained blush panels. Put a substantial authentic VICTORIA'S SECRET wordmark at the top, a short product title below, one large complete FRONT view at left, smaller complete BACK and SIDE views on right, an original-detail inset, prominent soft-blush SIZE M badge, and a slim bottom strip of three short factual callouts with tiny simple line icons. Clear breathing room and legible captions. All garment views fully inside margins with no cropping or overlaps. Do not reuse the old four-equal-panel grid.
CRITICAL BRAND: carefully isolate and reproduce the actual stacked two-line VICTORIA'S / SECRET mark from the cream paper hangtag in image 2. Preserve its distinctive serif letterforms, larger leading V and S with smaller capital proportions, exact spelling, spacing, and relative line widths. Make it a crisp charcoal logo graphic on white, not a generic-font heading, not a tag photograph, not invented initials or wings.
CRITICAL GARMENT INVARIANTS: faithfully reuse the fitted three-dimensional garment depictions from image 1; preserve exact cut, proportions, waist and leg openings, seams, real trim, texture, true color, waistband lettering, and print where applicable. Garments remain gently stretched on an invisible adult mannequin; no visible skin, body, mannequin, person, hangers or new products. Reposition and scale the existing views only; do not redesign the underwear or turn it into flat-lay.
Text common to the layout: "FRONT / FRENTE", "BACK / ESPALDA", "SIDE / LADO", and a clear badge reading "SIZE / TALLA" above a large "M". Keep brand name only in the true logo; neutral sans serif for explanatory text.
Truthfulness: use the item's own source-photo details only. Keep paper tags as paper tags, never sew them onto a garment. Preserve partial occlusion if the source tag is only partly visible. Do not infer hidden tag faces or render unreadable source print as newly legible invented text. No prices (including on insets), stock counts, materials/composition claims, origin/care claims, model names, comfort claims or sales slogans. No watermark.
This item is the NAVY LOGO-WAISTBAND brief. Preserve the very dark navy blue base from image 1, the narrow matching navy waistband with pale repeated VICTORIA'S SECRET lettering, and simple plain stitched leg trim; absolutely no lace. Exact short title: "NAVY LOGO BRIEF". Bottom callouts exactly: "LOGO WAISTBAND", "PLAIN TRIM", "NAVY BLUE". The navy source photos show NO separate sewn label or paper tag: do not invent either. The original-detail inset must instead be a faithful photographic close-up cropped from this item's own original navy waistband in image 5, labeled "ORIGINAL WAISTBAND". Keep the handwritten/printed waistband letterforms true to the original image. Do not insert image 2's black garment or paper tag into this item's detail panel.
```

### 10. Victoria’s Secret white lace-trim underwear

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/tmp/vs-brand-collages-review-results.json` — array item 1; key=white
- **Repository output:** `assets/products/clothes/victorias_secret_lace_trim_underwear_white_M_collage.png`
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-08007cab-894b-4337-a95d-9f4494cb7976.png`
- **GitHub blob SHA:** `55a2b9ca4fcd32703c9bf80580af4e79b93f609b`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/victorias_secret_lace_trim_underwear_white_M_collage.png`
2. `/workspace/scratch/69e2ac4f117a/upload/IMG_3484.jpeg`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`
4. `/workspace/scratch/69e2ac4f117a/upload/IMG_3480.jpeg`
5. `/workspace/scratch/69e2ac4f117a/upload/IMG_3481.jpeg`

**Exact prompt:**

```text
Use case: compositing.
Asset type: finished retail product collage, portrait 4:5.
Primary request: Refresh the graphic presentation of image 1 using the detailed layout of the approved snakeskin-skirt collage in image 3. Image 1 is the EDIT TARGET and immutable reference for this garment's fitted FRONT, BACK and SIDE views. Image 2 is the photographed Victoria's Secret paper hangtag on a DIFFERENT black garment, provided ONLY as evidence for the shared brand wordmark. It must never be presented as this item's own tag or garment. Image 3 is STYLE ONLY: do not copy its skirt, 2b logo, zipper, material claims, or text. Remaining images are this item's ORIGINAL PHOTOGRAPHS for truthful detail insets and color/construction confirmation.
Layout: portrait 4:5, clean white background with a very thin soft-blush border; charcoal type, restrained blush panels. Put a substantial authentic VICTORIA'S SECRET wordmark at the top, a short product title below, one large complete FRONT view at left, smaller complete BACK and SIDE views on right, an original-detail inset, prominent soft-blush SIZE M badge, and a slim bottom strip of three short factual callouts with tiny simple line icons. Clear breathing room and legible captions. All garment views fully inside margins with no cropping or overlaps. Do not reuse the old four-equal-panel grid.
CRITICAL BRAND: carefully isolate and reproduce the actual stacked two-line VICTORIA'S / SECRET mark from the cream paper hangtag in image 2. Preserve its distinctive serif letterforms, larger leading V and S with smaller capital proportions, exact spelling, spacing, and relative line widths. Make it a crisp charcoal logo graphic on white, not a generic-font heading, not a tag photograph, not invented initials or wings.
CRITICAL GARMENT INVARIANTS: faithfully reuse the fitted three-dimensional garment depictions from image 1; preserve exact cut, proportions, waist and leg openings, seams, real trim, texture, true color, waistband lettering, and print where applicable. Garments remain gently stretched on an invisible adult mannequin; no visible skin, body, mannequin, person, hangers or new products. Reposition and scale the existing views only; do not redesign the underwear or turn it into flat-lay.
Text common to the layout: "FRONT / FRENTE", "BACK / ESPALDA", "SIDE / LADO", and a clear badge reading "SIZE / TALLA" above a large "M". Keep brand name only in the true logo; neutral sans serif for explanatory text.
Truthfulness: use the item's own source-photo details only. Keep paper tags as paper tags, never sew them onto a garment. Preserve partial occlusion if the source tag is only partly visible. Do not infer hidden tag faces or render unreadable source print as newly legible invented text. No prices (including on insets), stock counts, materials/composition claims, origin/care claims, model names, comfort claims or sales slogans. No watermark.
This item is the WHITE LACE-TRIM brief. Preserve the soft warm white/ivory fabric in image 1, original modest brief shape, and NARROW scalloped lace along both waistband and leg openings. No printed logo waistband, no wide lace panel, no bow. Exact short title: "WHITE LACE-TRIM BRIEF". Bottom callouts exactly: "LACE WAISTBAND", "SCALLOPED EDGES", "WARM WHITE". Detail area should faithfully show its actual narrow lace texture, plus a small authentic paper-tag excerpt from image 4 (the visible REVERSE barcode side only), labeled "ORIGINAL TAG & TRIM". Keep that tag as the actual photographed paper, partly obscured as in the source, not a fabricated sewn label and not a newly invented front face. Crop out all price amounts. Do not invent readable size/material/SKU text from blur. If the tag is too small to read, preserve that limitation while keeping the lace clear. Do not insert the black garment/tag from image 2 as if it belonged to this white brief.
```

### 11. Victoria’s Secret heart-print underwear

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/tmp/vs-brand-collages-review-results.json` — array item 2; key=hearts
- **Repository output:** `assets/products/clothes/victorias_secret_heart_print_underwear_blush_M_collage.png`
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-58d77fc8-531b-4a19-bdef-68ea0d2c1962.png`
- **GitHub blob SHA:** `70a36f3bbf070b4e902ad834a19a978fd4bfb7e1`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/victorias_secret_heart_print_underwear_blush_M_collage.png`
2. `/workspace/scratch/69e2ac4f117a/upload/IMG_3484.jpeg`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`
4. `/workspace/scratch/69e2ac4f117a/upload/IMG_3486.jpeg`
5. `/workspace/scratch/69e2ac4f117a/upload/IMG_3487.jpeg`

**Exact prompt:**

```text
Use case: compositing.
Asset type: finished retail product collage, portrait 4:5.
Primary request: Refresh the graphic presentation of image 1 using the detailed layout of the approved snakeskin-skirt collage in image 3. Image 1 is the EDIT TARGET and immutable reference for this garment's fitted FRONT, BACK and SIDE views. Image 2 is the photographed Victoria's Secret paper hangtag on a DIFFERENT black garment, provided ONLY as evidence for the shared brand wordmark. It must never be presented as this item's own tag or garment. Image 3 is STYLE ONLY: do not copy its skirt, 2b logo, zipper, material claims, or text. Remaining images are this item's ORIGINAL PHOTOGRAPHS for truthful detail insets and color/construction confirmation.
Layout: portrait 4:5, clean white background with a very thin soft-blush border; charcoal type, restrained blush panels. Put a substantial authentic VICTORIA'S SECRET wordmark at the top, a short product title below, one large complete FRONT view at left, smaller complete BACK and SIDE views on right, an original-detail inset, prominent soft-blush SIZE M badge, and a slim bottom strip of three short factual callouts with tiny simple line icons. Clear breathing room and legible captions. All garment views fully inside margins with no cropping or overlaps. Do not reuse the old four-equal-panel grid.
CRITICAL BRAND: carefully isolate and reproduce the actual stacked two-line VICTORIA'S / SECRET mark from the cream paper hangtag in image 2. Preserve its distinctive serif letterforms, larger leading V and S with smaller capital proportions, exact spelling, spacing, and relative line widths. Make it a crisp charcoal logo graphic on white, not a generic-font heading, not a tag photograph, not invented initials or wings.
CRITICAL GARMENT INVARIANTS: faithfully reuse the fitted three-dimensional garment depictions from image 1; preserve exact cut, proportions, waist and leg openings, seams, real trim, texture, true color, waistband lettering, and print where applicable. Garments remain gently stretched on an invisible adult mannequin; no visible skin, body, mannequin, person, hangers or new products. Reposition and scale the existing views only; do not redesign the underwear or turn it into flat-lay.
Text common to the layout: "FRONT / FRENTE", "BACK / ESPALDA", "SIDE / LADO", and a clear badge reading "SIZE / TALLA" above a large "M". Keep brand name only in the true logo; neutral sans serif for explanatory text.
Truthfulness: use the item's own source-photo details only. Keep paper tags as paper tags, never sew them onto a garment. Preserve partial occlusion if the source tag is only partly visible. Do not infer hidden tag faces or render unreadable source print as newly legible invented text. No prices (including on insets), stock counts, materials/composition claims, origin/care claims, model names, comfort claims or sales slogans. No watermark.
This item is the PALE BLUSH HEARTS-AND-DOTS brief. Preserve image 1's pale blush/cream color, exact small BLACK hearts alternating with small BLACK dots at the original density, the narrow matching plain logo waistband, and simple plain stitched leg trim. Absolutely no lace, red hearts, oversized hearts, glitter, bows or added pattern. Exact short title: "HEARTS & DOTS BRIEF". Bottom callouts exactly: "LOGO WAISTBAND", "HEARTS & DOTS", "PLAIN TRIM". The source photo in image 5 shows only a partially hidden paper hangtag at the waistband. The original-detail inset must faithfully crop this item's own logo waistband, print and that partly hidden paper tag as actually photographed; label it "ORIGINAL WAISTBAND & TAG". Keep the partial tag partial and printed on paper; do not invent a complete label, hidden text, size, care text or barcode. Use image 5 for the sharp factual details; image 4 is blurred, so do not derive new detail from it. Do not insert image 2's black garment or paper tag as this item's original-label panel.
```
