# Beauty collage brand refresh — production record

**Date:** 2026-12-03  
**Generation mode:** Built-in `image_gen` generation and compositing or focused correction edits.  
**Cache version:** `20261203-beauty-brand-1`  
**Input base commit:** `cc3e0752c25fd12b96888067972b4fc1c3f5d342`

## Scope and current requirements

This record covers the five selected beauty PNG covers, their exact prompts, ordered input references, generated outputs and GitHub blob SHAs. It extends the brand-led detail treatment recorded in [the apparel collage production record](collage-brand-refresh-prompts.md). The approved retail-layout reference is `assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`; each prompt below lists only the inputs actually supplied to that generation.

Every selected cover uses the actual LANCÔME wordmark as a prominent heading, with category-appropriate product views, genuine label or product-detail insets, and concise supported callouts. Clothing size badges and apparel front/back/side labels are not imposed on cosmetics or cases. The first gallery image remains the collage or group cover, and existing individual views remain separately available.

Repository source references identify the input assets at the base commit above. Local generated PNG references identify intermediate stages and are traced in the histories. The new covers use the `.png` output paths below; the earlier `.webp` reference assets and individual views remain distinct. Recorded statuses and review notes describe the source manifests’ production stages and do not assert a publication status.

### Latest owner clarification takes precedence

The three cosmetic groups—the makeup set, Juicy Tubes duo and Color Design lipsticks—are **unused and have been stored for some time**. Protective plastic covers and the absence of a brush/applicator are confirmed specifically for the makeup set. The selected lip covers have **no added protective-cover condition headline**. The no-brush detail applies only to the palette set.

Remove added promotional-package assertions and validity/expiry-verification wording from customer descriptions, galleries, buying instructions and inquiry messages. Do not replace the removed wording with guarantees of freshness, safety or unexpired condition. Preserve prices, inventory quantities, verified shade/finish details and genuine photographed manufacturing-label text, including “NOT FOR INDIVIDUAL SALE” where visible. Makeup-case accessories remain sold empty.

Historical prompts are reproduced verbatim for provenance. A prompt marked **superseded** or **NOT SELECTED** is not a current product requirement. In particular, the initial makeup-set surface-mark interpretation, the initial Color Design promotional footer and the later lip protective-cover headline variants do not govern the selected final outputs.

## Selected output assets

| No. | Product | Repository output path |
| --- | --- | --- |
| 1 | Lancôme ribbed makeup case | `assets/products/beauty/lancome-case/collage.png` |
| 2 | Lancôme red-trim makeup case | `assets/products/beauty/lancome-red-trim/collage.png` |
| 3 | Lancôme two-piece makeup set | `assets/products/beauty/lancome-makeup-set/collage.png` |
| 4 | Lancôme Juicy Tubes lip gloss duo | `assets/products/beauty/lancome-juicy-tubes/collage.png` |
| 5 | Lancôme Color Design lipstick group | `assets/products/beauty/lancome-color-design/trio.png` |

All five cover `src` and `full` URLs use `?v=20261203-beauty-brand-1`. Individual product-view URLs retain their existing filenames and query versions.

## Source records

- `/workspace/scratch/69e2ac4f117a/beauty-case-collage-refresh.json`
- `/workspace/scratch/69e2ac4f117a/beauty-makeup-collage-refresh.json`
- `/workspace/scratch/69e2ac4f117a/beauty-lips-collage-refresh.json`

## Exact production records

### 1. Lancôme ribbed makeup case

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/beauty-case-collage-refresh.json` — array item 0; key=lancome-case
- **Selected repository output:** `assets/products/beauty/lancome-case/collage.png`
- **Selected generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-8d5e6d9e-86ef-45aa-a6e5-58040a3c8f0e.png`
- **Selected GitHub blob SHA:** `f9c011fc24a2d5210a23f719bcf5bed463215c60`

**Source attribution and category notes:** The case’s own interior-label reference supplies both the LANCÔME PARIS heading and its original-label inset. Preserve the empty interior, fabric rose, flat carrying handle and actual case details.

**Recorded review notes:**

```json
[
  "Portrait 4:5 with brand wordmark and restrained pale frame.",
  "Black ribbed exterior, fabric rose, glossy trim and original flat carrying handle retained.",
  "Empty red interior, gathered pocket and own LANCÔME PARIS label shown.",
  "Exterior, top and interior views; three verified callouts; sold-empty footer.",
  "No size badge, dimensions, prices, stock count, unused-condition claim or added accessories."
]
```

#### 1.1. SELECTED FINAL — generation

- **Recorded status:** visually-approved-blob-staged-not-published
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-8d5e6d9e-86ef-45aa-a6e5-58040a3c8f0e.png`
- **GitHub blob SHA:** `f9c011fc24a2d5210a23f719bcf5bed463215c60`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-case/collage.webp`
2. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-case/front.webp`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-case/top.webp`
4. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-case/interior.webp`
5. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`

**Exact prompt:**

```text
Use case: compositing.
Asset type: finished retail product collage, portrait 4:5, high-resolution PNG.
Primary request: refresh this existing Lancôme makeup-case collage with the approved snakeskin-skirt example's polished information hierarchy, adapted intelligently for a CASE rather than clothing. This is an edit of existing product photography, not a new case design.
Style reference is the last input image: use its crisp brand-led heading, clean white backdrop, thin pale-blush border, restrained pale accent title band, precise separate product views, original-label/detail inset and bottom strip of three short factual callouts with simple line icons. Do NOT copy its skirt, 2b mark, size badge, apparel text, zipper claims or pink gradients. Make the case photographs large, useful and uncropped. Main exterior hero across the width below the heading; clear smaller top and open-interior views below; readable compact original-label inset. A premium but honest catalog treatment with ample white space, charcoal type and very pale blush accents.
BRAND HEADING: extract/reproduce the actual distinctive LANCÔME wordmark with smaller widely tracked PARIS beneath from the photographed black sewn brand label specified below. Preserve its exact serif letterforms, proportions, spacing, and circumflex over Ô. Render a clean monochrome brand-logo graphic at TOP, not the brand name in a generic font and not a photo of the label as the heading. The separate original-label inset must remain a truthful photograph of the item's own label, with its actual wording. Never add a made-up rose emblem, insignia, tag, slogan or new label text.
PRODUCT INVARIANTS: reuse the exact referenced case appearance and photographed angles. Preserve proportions, shape, existing surface texture, seams, handle attachment, piping, zip positions and pulls, shine, color, lining and visible condition. Do not invent shoulder straps, extra handles, pockets, partitions, accessories, mirrors, locks, contents or unphotographed views. No cosmetics inside either case. Preserve original empty interior and actual gathered pocket.
Text must be minimal, readable and accurate. Neutral clean sans serif for captions and callouts; the brand heading must be the actual source wordmark. Suggested view captions: "EXTERIOR", "TOP VIEW", "INTERIOR" and "ORIGINAL LABEL". Include a discreet footer exactly "SOLD EMPTY / SE VENDE VACÍO".
Absolutely NO size badge, dimensions, unverified capacity, apparel labels, prices, stock counts, sales language, condition claims such as NEW/UNUSED, material composition or origin claims, fabricated care text, person, mannequin or watermark. Do not reconstruct unreadable fine print into invented words. Do not hide or falsely improve evidenced condition.
INPUT ROLES: image1 is the current collage/edit target. Image2 is the exact FRONT exterior photo. Image3 is the exact TOP photo showing the existing carrying handle. Image4 is this case's original INTERIOR AND BRAND-LABEL photo, and is the source for BOTH the top LANCÔME PARIS wordmark and the original-label inset. Image5 is layout style only.
THIS CASE: solid black ribbed exterior, a black fabric rose on the front attached near the glossy horizontal trim, one existing top carrying handle, black zip closure, red lining and one gathered pocket. Preserve the low rectangular shape. The front hero must faithfully retain the rose's actual appearance and left-of-center position; never replace it with a printed flower. The top handle must remain the same photographed flat strap-style handle; do not add a shoulder strap or an upright rigid handle. Original interior label reads "LANCÔME" with "PARIS" beneath; reproduce only these verified label words. Preserve small visible hardware wear rather than polishing it into a different finish.
Product title exactly: "RIBBED MAKEUP CASE".
Bottom callouts exactly: "FABRIC ROSE", "RIBBED EXTERIOR", "RED LINING & POCKET". The top view and real zip closure remain clearly visible in photographs; no fourth claim is necessary.
```

### 2. Lancôme red-trim makeup case

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/beauty-case-collage-refresh.json` — array item 1; key=lancome-red-trim
- **Selected repository output:** `assets/products/beauty/lancome-red-trim/collage.png`
- **Selected generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-ff1788f4-3bf2-4b8d-ba7e-7e55e2e2ad41.png`
- **Selected GitHub blob SHA:** `ea172d0e1dfbad2541f92965568280d8a7628fcd`

**Source attribution and category notes:** The black ribbed case’s interior-label reference supplies only the shared LANCÔME PARIS heading. The red-trim case’s own inset retains “Designed Exclusively For LANCÔME”; do not add PARIS to that label or borrow the other case’s rose, handle or texture. This case is sold empty.

**Recorded review notes:**

```json
[
  "Portrait 4:5 with shared LANCÔME PARIS heading and restrained pale frame.",
  "Black patterned exterior, red piping and original top carrying handle retained.",
  "Exactly two Eiffel Tower zipper pulls visible.",
  "Empty red interior and gathered pocket retained, including small visible interior condition detail.",
  "Own label remains Designed Exclusively For LANCÔME; no PARIS added to the item label.",
  "Exterior, top and interior views; three verified callouts; sold-empty footer.",
  "No size badge, dimensions, prices, stock count, unused-condition claim or added accessories."
]
```

#### 2.1. SELECTED FINAL — generation

- **Recorded status:** visually-approved-blob-staged-not-published
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-ff1788f4-3bf2-4b8d-ba7e-7e55e2e2ad41.png`
- **GitHub blob SHA:** `ea172d0e1dfbad2541f92965568280d8a7628fcd`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-red-trim/collage.webp`
2. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-red-trim/top.webp`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-red-trim/interior.webp`
4. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-case/interior.webp`
5. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`

**Exact prompt:**

```text
Use case: compositing.
Asset type: finished retail product collage, portrait 4:5, high-resolution PNG.
Primary request: refresh this existing Lancôme makeup-case collage with the approved snakeskin-skirt example's polished information hierarchy, adapted intelligently for a CASE rather than clothing. This is an edit of existing product photography, not a new case design.
Style reference is the last input image: use its crisp brand-led heading, clean white backdrop, thin pale-blush border, restrained pale accent title band, precise separate product views, original-label/detail inset and bottom strip of three short factual callouts with simple line icons. Do NOT copy its skirt, 2b mark, size badge, apparel text, zipper claims or pink gradients. Make the case photographs large, useful and uncropped. Main exterior hero across the width below the heading; clear smaller top and open-interior views below; readable compact original-label inset. A premium but honest catalog treatment with ample white space, charcoal type and very pale blush accents.
BRAND HEADING: extract/reproduce the actual distinctive LANCÔME wordmark with smaller widely tracked PARIS beneath from the photographed black sewn brand label specified below. Preserve its exact serif letterforms, proportions, spacing, and circumflex over Ô. Render a clean monochrome brand-logo graphic at TOP, not the brand name in a generic font and not a photo of the label as the heading. The separate original-label inset must remain a truthful photograph of the item's own label, with its actual wording. Never add a made-up rose emblem, insignia, tag, slogan or new label text.
PRODUCT INVARIANTS: reuse the exact referenced case appearance and photographed angles. Preserve proportions, shape, existing surface texture, seams, handle attachment, piping, zip positions and pulls, shine, color, lining and visible condition. Do not invent shoulder straps, extra handles, pockets, partitions, accessories, mirrors, locks, contents or unphotographed views. No cosmetics inside either case. Preserve original empty interior and actual gathered pocket.
Text must be minimal, readable and accurate. Neutral clean sans serif for captions and callouts; the brand heading must be the actual source wordmark. Suggested view captions: "EXTERIOR", "TOP VIEW", "INTERIOR" and "ORIGINAL LABEL". Include a discreet footer exactly "SOLD EMPTY / SE VENDE VACÍO".
Absolutely NO size badge, dimensions, unverified capacity, apparel labels, prices, stock counts, sales language, condition claims such as NEW/UNUSED, material composition or origin claims, fabricated care text, person, mannequin or watermark. Do not reconstruct unreadable fine print into invented words. Do not hide or falsely improve evidenced condition.
INPUT ROLES: image1 is this red-trim case's current collage/edit target and shows its exterior and original label. Image2 is this case's exact TOP photo. Image3 is this case's exact open INTERIOR photo. Image4 is a DIFFERENT black-rose Lancôme case's label photo supplied ONLY as evidence for the shared LANCÔME PARIS logo at the top. NEVER borrow that other case's rose, handle, ribbed fabric, interior label wording or other product details. Image5 is layout style only.
THIS CASE: black subtly patterned woven exterior with curved diamond lattice motifs; vivid red piping and red zipper; one actual black/red top carrying handle; exactly TWO original silver Eiffel Tower-shaped zipper pulls. Red interior with its actual gathered pocket. Keep the real modest rectangular shape. Use the upper-right exterior view from image1, which clearly displays both Eiffel Tower zipper pulls, as the main exterior hero. Preserve their actual attachment and geometry; do not move them onto the wrong face or add more pulls. Use image2 for the top and existing handle, image3 for the open empty interior and own-label detail.
The original-label inset must show this RED-TRIM case's real black fabric label with the verified text "Designed Exclusively For" above "LANCÔME". Do NOT add PARIS to this item's label; PARIS belongs only to the shared brand heading sourced from image4. Preserve visible texture, creases and small scuffs rather than making an unsupported unused-condition claim.
Product title exactly: "RED-TRIM MAKEUP CASE".
Bottom callouts exactly: "RED PIPING", "TWO EIFFEL ZIP PULLS", "RED LINING & POCKET". Include a small clear zipper-pull detail if helpful without crowding the layout. No fabric rose on this case.
```

### 3. Lancôme two-piece makeup set

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/beauty-makeup-collage-refresh.json` — root object
- **Selected repository output:** `assets/products/beauty/lancome-makeup-set/collage.png`
- **Selected generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-3bc0bd83-d87f-4913-b32e-981a53cf5bac.png`
- **Selected GitHub blob SHA:** `5af35a9c6af7657bbdda21449269d305315a6df2`

**Source attribution and category notes:** The black ribbed case’s label supplies the shared heading only. The set’s own original-detail inset shows the eyeshadow pans and empty applicator compartment, not a borrowed sewn label. The selected correction reflects the owner-confirmed protective covers and no brush included.

**Recorded owner clarification:** The makeup set is new with its protective plastic covers and came without a brush. Remove promotional-package wording.

**Recorded review notes:**

```json
{
  "brand": "Source-matched Lancôme Paris wordmark",
  "contents": "Four eyeshadows and separate two-pan cheek compact; mirrors and empty applicator slot",
  "condition": "New with protective covers, as owner confirmed",
  "callouts": "4 EYESHADOWS / CHEEK DUO / NO BRUSH INCLUDED",
  "promotional_wording": false
}
```

#### 3.1. SUPERSEDED — initial generation

- **Recorded status:** superseded-after-owner-clarification
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-3a4ff8ad-af19-49a1-9da5-bd5cd412bcef.png`
- **GitHub blob SHA:** `769080540a75f74e336daa2e01e07bdcb622dfcd`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-makeup-set/collage.webp`
2. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-makeup-set/front.webp`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-makeup-set/original.webp`
4. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-case/interior.webp`
5. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`

**Exact prompt:**

```text
Use case: compositing. Create one finished portrait 4:5 retail catalog collage for the EXACT two-piece Lancôme makeup set shown in images 1, 2 and 3. Image 1 is the approved open-set view and EDIT TARGET, image 2 supplies the closed cases, image 3 is the original photograph proving the four eyeshadow pans and EMPTY applicator compartment. Image 4 supplies the original LANCÔME PARIS wordmark ONLY, from another same-brand item; never include its red case, cloth or label as if it were part of this makeup set. Image 5 is the user's approved snakeskin-skirt collage for graphic structure ONLY; do not copy its brand, product, size badge or clothing callouts.

The user wants the ORIGINAL BRAND LOGO prominently at the TOP, not a generic typed product brand name. Faithfully reproduce the actual LANCÔME wordmark and small spaced PARIS beneath from the black sewn label in image 4, with its exact distinctive serif letterforms, letter widths, spacing and circumflex over Ô. Render this precise logo cleanly in black on white. Do not invent a monogram, seal or extra emblem. Preserve the small original Lancôme rose marks on the cosmetics' lids and cheek pan as they appear in images 1 and 2.

Layout: clean white background, thin restrained soft-blush border, generous margins, elegant catalog hierarchy like image 5 adapted to makeup. Logo at top, then short title '2-PIECE MAKEUP SET' on a soft-blush title band. Main large hero: the two open compacts side by side, with both mirrored lids fully visible. These are two distinct compacts, NOT one six-pan palette. Below, show a smaller clearly captioned closed-case pair from image 2 at left, and a circular photographic close-up from image 3 at right showing the true empty applicator compartment with part of the actual eyeshadow pans. Add a modest badge reading '2 PIECES / PIEZAS'. Captions: 'OPEN SET / SET ABIERTO', 'CLOSED CASES / ESTUCHES', and 'ORIGINAL DETAIL / DETALLE ORIGINAL'. Bottom strip with exactly three concise verified callouts and small simple line icons: '4 EYESHADOWS', 'CHEEK DUO', 'NO APPLICATOR'. Keep text crisp, correctly spelled and comfortably readable.

Critical product invariants: Reuse the same product appearance and proportions. Eyeshadow compact has FOUR circular pans in a 2 by 2 grid: light taupe upper left, warm medium brown upper right, dark shimmery brown lower left, shimmery coral lower right; tall EMPTY molded black applicator slot at right. Do not insert brushes, sponges, applicators or any object into that slot. Cheek compact has TWO rectangular pans: larger coral/peach left and narrower warm bronzy shade right, with the existing embossed rose in the left pan. Each has its own mirror. Black glossy curved-square cases with modest existing surface marks and original small rose logo near the lower right of the closed lid. Preserve visible wear honestly; do not restore them to a falsely pristine or factory-sealed condition. Keep all products entirely within frame and realistic, with soft studio shadows and accurate photographed colors. No hands, models, swatches, extra makeup, invented packaging, ribbons or flowers.

Do not invent shade names, volume, weight, ingredients, care text, manufacture or expiration dates, SKU/barcode, certification, original retail price, sale price, stock, or condition guarantees. Do not include a size S/M badge. No claims of freshness or safety. The detailed label element here is the actual product-detail close-up, because an original product label is not supplied. No watermark. Return only the completed collage.
```

#### 3.2. SELECTED FINAL — correction

- **Recorded status:** visually-reviewed-final-blob-staged
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-3bc0bd83-d87f-4913-b32e-981a53cf5bac.png`
- **GitHub blob SHA:** `5af35a9c6af7657bbdda21449269d305315a6df2`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/generated_images/exec-3a4ff8ad-af19-49a1-9da5-bd5cd412bcef.png`
2. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-makeup-set/front.webp`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-makeup-set/original.webp`

**Exact prompt:**

```text
Use case: precise-object-edit. Make a narrow factual correction to the finished retail collage in image 1. Image 1 is the edit target and its layout, original LANCÔME PARIS logo at top, title, open compacts, colors, genuine empty-applicator detail inset, border, counts and product proportions must remain unchanged. Images 2 and 3 are the previously supplied actual product-reference views, not additional products.

The owner has now explicitly clarified: this two-piece makeup set is NEW and has its protective plastic covers; it unfortunately came WITHOUT A BRUSH. It should not be described as used or as part of a promotional package. Do not claim factory-sealed, unopened, sterilized, fresh, or any particular expiry.

Make only these corrections:
1. Add a tidy, restrained and readable short line below the existing '2-PIECE MAKEUP SET' title: 'NEW WITH PROTECTIVE COVERS'. It must fit with clear spacing and no overlap.
2. Replace the bottom-right callout 'NO APPLICATOR' with 'NO BRUSH INCLUDED', retaining the simple crossed-applicator icon. The compartment remains completely empty, as evidenced in image 3. Do not add a brush, sponge or applicator anywhere.
3. The small lower-left closed-case pair in image 1 exaggerates crisscross scratches. Bring those two closed-case surfaces back to the more subtle source appearance of image 2 so they read as new cases with protective plastic covers, not heavily scratched used cases. Preserve the gloss, small rose emblems and authentic shape. Keep any protective plastic subtle and consistent with the source reflections; do not invent sealed retail packaging, wrappers around the open products, new plastic containers, or additional accessories. Do not alter the actual original-detail inset.
4. No 'promotional set/package' wording anywhere.

Everything else remains fixed: two separate compacts, four circular eyeshadow pans arranged 2x2 plus an empty slot on the right of the eyeshadow case; a separate cheek compact with two rectangular pans; complete mirrors; original shade colors; bottom callouts '4 EYESHADOWS' and 'CHEEK DUO'; badge '2 PIECES / PIEZAS'; all bilingual view captions. White portrait 4:5 image with the existing blush edge. No prices, stock, invented product measurements, shade names, ingredient or shelf-life claims. Return the corrected collage only.
```

### 4. Lancôme Juicy Tubes lip gloss duo

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/beauty-lips-collage-refresh.json` — images[0]; id=lancome-juicy-tubes
- **Selected repository output:** `assets/products/beauty/lancome-juicy-tubes/collage.png`
- **Selected generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-2a7b5321-3eb6-4c1d-b6ac-93319c20c51d.png`
- **Selected GitHub blob SHA:** `760d601d2a31b86bf2663a27d96bdf44df34c250`

**Source attribution and category notes:** The gloss packaging supplies the brand wordmark; the two rear-label photographs belong to the Bolole and Hallucination tubes. The selected correction preserves the original shade-name crop geometry and leaves the accurate 15 mL EACH statement in the footer. The later protective-cover headline variant is not selected.

**Recorded review notes:**

```json
{
  "status": "Approved by root; selected final after latest owner clarification",
  "brand": "LANCÔME PARIS wordmark at top; circumflex preserved",
  "format": "Portrait 4:5, clean white, restrained blush border and three short callouts",
  "products": "Exactly two closed tubes: Bolole shimmery red and Hallucination shimmery peach nude; real package lettering and 15 mL each preserved",
  "label_fidelity": "Final insets show original top/crimp/alignment-mark/shade-name areas. Mislocated volume print from the initial generated insets was removed; accurate 15 mL EACH stays in footer",
  "callouts": [
    "TWO SHADES",
    "15 mL EACH",
    "SHIMMER FINISH"
  ],
  "notes": "No swatches, opened packaging, price, stock, expiry or new/unused assertions",
  "local_png_matches_github_blob": true,
  "final_selection": "Use this previously approved version without the NEW WITH PROTECTIVE COVERS headline. Latest owner clarification concerns unused/stored catalog copy and removal of promotional wording; later headline edit is not selected."
}
```

#### 4.1. SUPERSEDED — initial generation

- **Recorded status:** superseded: volume text relocated inside label inset
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-d9983dd8-5f37-4880-8b62-ffda3be84737.png`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-juicy-tubes/collage.webp`
2. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-juicy-tubes/bolole-label.webp`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-juicy-tubes/hallucination-label.webp`
4. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/clothes/bebe_skirt_snakeskin_S_collage.png`

**Exact prompt:**

```text
Create ONE finished luxury retail product-information collage, portrait 4:5, opaque pure-white background, fine restrained pale blush border, clean spacious typography and subtle blush accents, high resolution PNG. This is an edit/recomposition of the actual Lancôme lip gloss duo in reference 1, with truthful product details from original photos 2 and 3. Reference 4 is LAYOUT HIERARCHY INSPIRATION ONLY: prominent authentic brand, clear product display, original-label close-ups, restrained feature strip. Do not copy its skirt, brand, apparel view labels, size badge, or clothing features.

TOP BRAND: Place the authentic LANCÔME PARIS wordmark prominently at the very top, matching the real high-contrast serif LANCÔME lettering visible on the packages in reference 1. Spell LANCÔME exactly with the circumflex on Ô, small correctly spaced PARIS underneath. Reproduce the brand's actual elegant wordmark proportions rather than a generic typed brand heading. Black/dark charcoal logo; no invented seal, crest or claim. Below it, a modest title "JUICY TUBES" and subtitle "LIP GLOSS DUO".

MAIN PRODUCT DISPLAY: Preserve precisely the TWO closed squeezable tubes in reference 1. Left is Bolole, transparent shimmery red gloss; right is Hallucination, transparent shimmery peach nude gloss. Preserve the reference's real tube shapes, crimped tops, proportions, clear off-white bottom screw caps, gold Lancôme lettering, small actual rose insignia and JUICY TUBES lettering, liquid colors and natural shimmer. Use the existing photographed front view, softly lit and centered, not newly invented angles. Keep two dominant, fully visible upright tubes with generous margins and fine natural grounding shadows, occupying most of the central area. Exact count TWO full tubes. Do not add spare packages, boxes, opened caps, applicators, lips, swatches, droplets, or imagined lipstick bullets. Caption them simply "BOLOLE" and "HALLUCINATION" in precise readable small uppercase beneath each.

ORIGINAL LABEL DETAIL: Below the main products, include two small photographic rear-label inset panels, one directly sourced from reference 2 (BOLOLE) and one directly sourced from reference 3 (HALLUCINATION), preserving their actual black printed shade names and genuine 0.5 FL. OZ. (15mL) marking, original texture and imperfect printing. Treat them as real photo crops, not pristine invented labels: crop out hands/countertop wherever possible while keeping the real tube rear. Do not invent or reconstruct unreadable microprint, fake barcodes, composition, expiry dates or manufacturing details. A restrained shared caption can read "ORIGINAL SHADE LABELS".

BOTTOM CALLOUT STRIP: exactly three concise supported callouts, evenly spaced: "TWO SHADES", "15 mL EACH", "SHIMMER FINISH". Thin separators and muted blush fill are acceptable; no decorative icons that imply unsupported product benefits.

Overall composition should feel polished, consistent and informative like an upscale department-store beauty card. Keep all text clear and properly aligned. No apparel sizes, FRONT/BACK/SIDE tags, stock counts, prices, purchase offers, new/unused claims, safety or shelf-life claims, expiry statements, invented material/ingredient claims or additional branding. Preserve source product identity and do not cosmetically change the packaging. Output one portrait 4:5 image.
```

#### 4.2. SELECTED FINAL — correction

- **Recorded status:** SELECTED FINAL: approved no-condition-headline version; prior fidelity/promotional-footer corrections retained
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-2a7b5321-3eb6-4c1d-b6ac-93319c20c51d.png`
- **GitHub blob SHA:** `760d601d2a31b86bf2663a27d96bdf44df34c250`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/generated_images/exec-d9983dd8-5f37-4880-8b62-ffda3be84737.png`
2. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-juicy-tubes/bolole-label.webp`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-juicy-tubes/hallucination-label.webp`

**Exact prompt:**

```text
Make a very narrow fidelity edit to reference 1, the finished Lancôme Juicy Tubes beauty collage. Keep the full portrait canvas, border, top authentic LANCÔME PARIS logo, all titles, BOTH main closed gloss tubes and their exact shapes/colors/packaging, both large shade captions, the "ORIGINAL SHADE LABELS" section caption, and the complete accurate bottom footer "TWO SHADES | 15 mL EACH | SHIMMER FINISH" visually unchanged.

ONLY CORRECT THE TWO SMALL REAR-LABEL PHOTO INSETS near the bottom. The current inset mistakenly relocates the volume print "0.5 FL. OZ. (15mL)" directly below each shade name. In the real original photos (references 2 and 3), that volume print is much farther down the tube and is OUTSIDE a crop of the top and shade-name area. Replace those two inset contents with faithful photographic crops from references 2 and 3 of ONLY the upper tube: the actual cream/translucent crimp, actual black alignment mark, real tube texture and color, and the original dot-matrix BOLOLE on the left and HALLUCINATION on the right. Keep each inset rectangular in the current location/size, cropped close to the top and shade name, with NO volume text included within these insets. Do not relocate any other package printing into the crops. Do not fabricate or enhance unreadable crimp batch codes. Preserve each original photo's actual wear, imperfect printing and tone, without fingers or countertop. Keep the original label crops natural; do not add decorative text or recreated labels. The accurate 15 mL EACH statement remains ONLY in the bottom feature footer. No other changes.
```

#### 4.3. NOT SELECTED — later variant; do not publish

- **Recorded status:** NOT SELECTED: protective-cover headline variant superseded by latest owner clarification; retain as production history only, do not publish
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-e43d7bdc-4f64-4ac4-b2d7-1c50272ea346.png`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/generated_images/exec-2a7b5321-3eb6-4c1d-b6ac-93319c20c51d.png`

**Exact prompt:**

```text
Make ONE narrow owner-requested caption edit to the finished Lancôme beauty collage in reference 1. Keep the clean white portrait 4:5 canvas, fine blush border, authentic LANCÔME PARIS top wordmark with correct circumflex, title, subtitle, product images, original-label detail panels, colors and footer layout faithful to the existing image.

ADD the exact clearly readable line:
NEW WITH PROTECTIVE COVERS
Place it as one centered line immediately beneath the existing product heading/subtitle and above the main product group. Use restrained elegant dark charcoal uppercase type that matches this polished collage, with comfortable letter spacing and no decorative badge. Make it readable at catalogue display size. Use the nearby white space; if needed, minimally redistribute only vertical spacing to avoid touching the product images or crowding other text. Keep all existing elements fully visible and preserve their shapes/proportions.

Preserve exactly two closed Juicy Tubes with the red Bolole on the left and peach nude Hallucination on the right, their shapes, colors, gold package printing, the corrected original upper rear-label insets with no relocated volume text, both shade names, and the unchanged footer TWO SHADES | 15 mL EACH | SHIMMER FINISH.

This condition caption is confirmed by the owner: the products are new with protective plastic covers. The caption alone conveys that condition. Do NOT fabricate shrink-wrap, seals, cellophane, extra packaging, protective covers, boxes or accessories in the imagery. Do NOT add any statement about brushes or applicators to these lip products. Do not open the packaging, invent lipstick bullets, add swatches, add price/stock/expiry/shelf-life claims, or otherwise change the product presentation. No other wording changes. Output one finished portrait 4:5 image with the added exact caption.
```

### 5. Lancôme Color Design lipstick group

- **Mode:** built-in image_gen
- **Source JSON:** `/workspace/scratch/69e2ac4f117a/beauty-lips-collage-refresh.json` — images[1]; id=lancome-color-design
- **Selected repository output:** `assets/products/beauty/lancome-color-design/trio.png`
- **Selected generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-4a9b63dd-ed92-48eb-897a-f76fd56c37f3.png`
- **Selected GitHub blob SHA:** `7cd80f5d7a7131f283916f23f375f07cd4871216`

**Source attribution and category notes:** The Juicy Tubes packaging is a shared-brand wordmark reference only. The worn circular base-label insets belong to the Color Design collection’s Debut, Sugared Maple and Visionary shades. The selected correction removes the added promotional footer while preserving genuine photographed label printing. The later protective-cover headline variant is not selected.

**Recorded review notes:**

```json
{
  "status": "Approved by root; selected final after latest owner clarification",
  "brand": "LANCÔME PARIS wordmark at top; circumflex preserved",
  "format": "Portrait 4:5, clean white, restrained blush border and three short callouts",
  "products": "Exactly three closed black Color Design cases with real rose cap marks; no invented lipstick bullets or shade swatches",
  "label_fidelity": "Original worn base-label details document Debut, Sugared Maple and Visionary, all Sheen. Real NOT FOR INDIVIDUAL SALE label print retained",
  "callouts": [
    "THREE SHADES",
    "SHEEN FINISH",
    "THREE CLOSED CASES"
  ],
  "notes": "Final marketing footer removes the initial PROMOTIONAL SET assertion as requested. No price, stock, expiry or new/unused assertions",
  "local_png_matches_github_blob": true,
  "final_selection": "Use this previously approved version without the NEW WITH PROTECTIVE COVERS headline. Latest owner clarification concerns unused/stored catalog copy and removal of promotional wording; later headline edit is not selected."
}
```

#### 5.1. SUPERSEDED — initial generation

- **Recorded status:** superseded: promotional marketing callout removed after owner correction
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-2a557418-857f-45a5-bd75-eefb8c342f17.png`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-color-design/trio.webp`
2. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-color-design/debut-label.webp`
3. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-color-design/sugared-maple-label.webp`
4. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-color-design/visionary-label.webp`
5. `/workspace/scratch/69e2ac4f117a/under-the-bow/assets/products/beauty/lancome-juicy-tubes/collage.webp`

**Exact prompt:**

```text
Create ONE finished luxury retail beauty product-information collage, portrait 4:5, opaque pure-white background, fine restrained pale blush border with dark charcoal type, elegant spacious layout and a pale blush detail strip, high resolution PNG. Edit/recompose the exact THREE CLOSED Lancôme Color Design lipstick cases in reference 1. References 2, 3 and 4 are the actual worn circular base labels for Debut, Sugared Maple and Visionary. Reference 5 is ONLY a source for the real LANCÔME brand wordmark letterforms on its packaging; do not include any gloss tubes, gloss color, gloss product name or gloss detail in this Color Design collage.

TOP BRAND: Prominent authentic LANCÔME PARIS wordmark at top, accurately matching the real high-contrast serif LANCÔME package lettering visible in reference 5. LANCÔME must have the correct circumflex over Ô and authentic elegant spacing/proportions; small correctly spaced PARIS beneath. Use the true brand wordmark rather than a generic typed brand heading. No invented emblems or seals. A restrained title below: "COLOR DESIGN"; smaller subtitle "LIPSTICK COLLECTION".

MAIN PRODUCT DISPLAY: Exactly THREE full black lipstick cases, all CLOSED, preserving the shapes, proportions, glossy black finish, highlights, slightly oblique front view and subtle actual rose insignia on their tops from reference 1. Recompose the existing group on white with soft natural grounding shadows, fully visible with generous margins. Cases should occupy most of the central area. Do not open caps or show lipstick bullets. Actual lipstick colors and bullet shapes are NOT visible in the source; do not invent them, do not add color swatches, exposed product, lips, applicators, boxes or spare tubes. Preserve the faithful original black packaging, with no added lettering on the cases.

AUTHENTIC LABEL DETAILS: Below the three closed cases, create a well-aligned row of THREE photographic circular base-label insets from references 2, 3 and 4. Crop only the actual circular black base labels, excluding fingers and background. Preserve the original surface wear, faded ink, lettering and genuine 'NOT FOR INDIVIDUAL SALE' print where visible; these are real imperfect label crops, not brand-new redrawn labels. Do not fabricate unreadable ring microtext, barcodes, ingredients or dates. Keep the actual shade spellings clearly represented: DEBUT, SUGARED MAPLE, VISIONARY; every label says Sheen. Beneath the corresponding detail circles, use clean exact captions "DEBUT", "SUGARED MAPLE", "VISIONARY"; a small shared section label may read "ORIGINAL SHADE LABELS". The three case positions need not claim an individually verified shade-to-case match; the insets document the three offered shades as a collection.

BOTTOM CALLOUT STRIP: exactly three concise supported callouts, evenly spaced: "THREE SHADES", "SHEEN FINISH", "PROMOTIONAL SET". Use simple thin separators and subtle blush accents. Do not imply unopened or unused product condition or invent a retail box.

The aesthetic should be a polished premium department-store beauty card: authentic logo, generous white space, dominant real product group, useful genuine label details and a restrained feature footer. No apparel front/back/side labels or size badge. No price, stock, sale terms, new/unused claims, expiry, shelf-life, ingredient, safety or product-benefit claims. Do not replace label wear with invented pristine text. Output one portrait 4:5 image.
```

#### 5.2. SELECTED FINAL — correction

- **Recorded status:** SELECTED FINAL: approved no-condition-headline version; prior fidelity/promotional-footer corrections retained
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-4a9b63dd-ed92-48eb-897a-f76fd56c37f3.png`
- **GitHub blob SHA:** `7cd80f5d7a7131f283916f23f375f07cd4871216`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/generated_images/exec-2a557418-857f-45a5-bd75-eefb8c342f17.png`

**Exact prompt:**

```text
Make ONE narrow text-only edit to the existing finished Lancôme Color Design collage in reference 1. Preserve the entire portrait image, authentic LANCÔME PARIS logo, COLOR DESIGN title, LIPSTICK COLLECTION subtitle, three CLOSED glossy black cases, real rose cap marks, shadows, all three original worn circular shade-label insets, the DEBUT / SUGARED MAPLE / VISIONARY captions, original bottom-label print, border, spacing, palette, and footer layout exactly as they are.

Change ONLY the rightmost footer callout, currently "PROMOTIONAL SET", to the exact factual text "THREE CLOSED CASES", matching the same dark type and pale blush footer style. Keep the left callout "THREE SHADES" and middle callout "SHEEN FINISH" unchanged. Adjust only the right callout's font size if needed for comfortable margins. Remove the promotional marketing assertion completely, but retain the actual photographed 'NOT FOR INDIVIDUAL SALE' wording printed on the authentic circular base labels. The actual label printing must not be erased or rewritten.

No other edits. Do not open any lipstick case, invent lipstick bullets or shades, add swatches, invent accessories, or add new/unused, price, stock, expiry, shelf-life or promotional claims. Output one clean portrait 4:5 image with the same composition.
```

#### 5.3. NOT SELECTED — later variant; do not publish

- **Recorded status:** NOT SELECTED: protective-cover headline variant superseded by latest owner clarification; retain as production history only, do not publish
- **Generated output:** `/workspace/scratch/69e2ac4f117a/generated_images/exec-5fa980cf-495d-42cd-a6a5-06417272f564.png`

**Reference paths, in supplied image order:**

1. `/workspace/scratch/69e2ac4f117a/generated_images/exec-4a9b63dd-ed92-48eb-897a-f76fd56c37f3.png`

**Exact prompt:**

```text
Make ONE narrow owner-requested caption edit to the finished Lancôme beauty collage in reference 1. Keep the clean white portrait 4:5 canvas, fine blush border, authentic LANCÔME PARIS top wordmark with correct circumflex, title, subtitle, product images, original-label detail panels, colors and footer layout faithful to the existing image.

ADD the exact clearly readable line:
NEW WITH PROTECTIVE COVERS
Place it as one centered line immediately beneath the existing product heading/subtitle and above the main product group. Use restrained elegant dark charcoal uppercase type that matches this polished collage, with comfortable letter spacing and no decorative badge. Make it readable at catalogue display size. Use the nearby white space; if needed, minimally redistribute only vertical spacing to avoid touching the product images or crowding other text. Keep all existing elements fully visible and preserve their shapes/proportions.

Preserve exactly three CLOSED black Color Design cases with their real rose cap marks, the original worn circular base-label insets and true printed wording, the shade captions DEBUT / SUGARED MAPLE / VISIONARY, and the unchanged factual footer THREE SHADES | SHEEN FINISH | THREE CLOSED CASES. Do not reintroduce any promotional marketing statement; keep the actual original NOT FOR INDIVIDUAL SALE text visible within the photographed labels.

This condition caption is confirmed by the owner: the products are new with protective plastic covers. The caption alone conveys that condition. Do NOT fabricate shrink-wrap, seals, cellophane, extra packaging, protective covers, boxes or accessories in the imagery. Do NOT add any statement about brushes or applicators to these lip products. Do not open the packaging, invent lipstick bullets, add swatches, add price/stock/expiry/shelf-life claims, or otherwise change the product presentation. No other wording changes. Output one finished portrait 4:5 image with the added exact caption.
```
