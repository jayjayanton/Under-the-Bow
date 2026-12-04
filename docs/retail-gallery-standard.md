# Retail product gallery standard
The public catalog now displays individual garment/product photographs first. Existing collages and supplementary reference photographs remain available under Photo details; they are not removed from the source inventory.

- Standard clothing: front, back, side when available, then one or two useful close-ups. Previously approved two-view underwear styles remain two-view, plus available detail images.
- Prioritize existing original detail/label files over crops. The committed crop definitions in `site/catalog.js` extract only inspected photo insets, without promotional headings or invented labels. Some close-ups crop an already-existing catalog product view; those are illustrative. No synthetic labels or new garment details are generated.
- For beauty, socks, bags, sets and variant products, preserve the existing product/variant photographs and their associations; provide appropriate additional existing detail photos where available.
- The original `images` array, price tiers, sizes, quantities, IDs and variant data are retained. `galleryImages` and `galleryEvidence` are derived for the storefront.
- Run `python3 -m pip install 'Pillow>=10,<13'`, `python3 scripts/build-gallery-details.py` and `node scripts/test-cart.cjs` before local deployment. GitHub Pages builds the separate WebP detail files before uploading its artifact. The generated files are not duplicated in source control.
- No useful detail is fabricated for products without a verifiable source. Crops retain their original resolution; a small source inset may be less sharp than a full original photo.
