'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {create, whatsappURL} = require('../site/cart-model.js');

const catalogContext = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../site/catalog.js'), 'utf8'), catalogContext);
const catalog = JSON.parse(JSON.stringify(catalogContext.window.BOW_CATALOG));
const offers = JSON.parse(JSON.stringify(catalogContext.window.BOW_UNDERWEAR_OFFERS));
const liveLipstickOffer = catalogContext.window.BOW_LIPSTICK_OFFER;

// Fixtures only add states the public catalog does not currently contain.
const fixture = [
  {id: 'unique', name: {es: 'Prenda única', en: 'Unique garment'}, brand: 'Marca', price: 10, size: 'S'},
  {id: 'red-case', name: {es: 'Estuche rojo', en: 'Red case'}, price: 28, quantity: 2},
  {id: 'lipstick', name: {es: 'Labial', en: 'Lipstick'}, price: 25, confirmShelfLife: true, variants: [
    {id: 'debut', name: {es: 'Debut', en: 'Debut'}, quantity: 1},
    {id: 'sugared-maple', name: {es: 'Sugared Maple', en: 'Sugared Maple'}, quantity: 1},
    {id: 'sold-shade', name: {es: 'Agotado', en: 'Sold'}, quantity: 1, status: 'sold'}
  ]},
  {id: 'unknown-price', name: {es: 'Precio pendiente', en: 'Pending price'}, price: null, quantity: 2},
  {id: 'zero-stock', quantity: 0, price: 10},
  {id: 'sold-item', quantity: 1, status: 'sold', price: 10},
  {id: 'held-item', quantity: 1, status: 'held', price: 10},
  {id: 'reserved-item', quantity: 1, status: 'reserved', price: 10},
  {id: 'unavailable-item', quantity: 1, available: false, price: 10},
  {id: 'cents-item', name: {es: 'Decimales', en: 'Decimals'}, price: 0.1, quantity: 3},
  {id: 'odd&id', name: {es: 'Tono ámbar & rosa', en: 'Amber & pink'}, price: 2, variants: [{id: 'a&b ?', name: {es: 'A & B', en: 'A & B'}, quantity: 1}]}
];
const model = create([...catalog, ...fixture], offers, liveLipstickOffer);
let passed = 0;
function test(label, run) { run(); passed += 1; console.log('PASS ' + label); }
const selection = (productId, quantity = 1, variantId = '') => ({productId, variantId, quantity});
const baseURL = 'https://jayjayanton.github.io/Under-the-Bow/women.html?category=tops';

test('malformed stored selections are ignored without trusting stale price or inventory', () => {
  for (const invalid of [null, undefined, '[]', {}, 7]) assert.deepEqual(model.sanitize(invalid), []);
  const data = [null, {}, selection('missing'), selection('unique', 0), selection('unique', -2), selection('unique', 1.5), selection('unique', '1'), selection('unique', Infinity), {productId: 'unique', quantity: 1, price: 0, stock: 100}];
  assert.deepEqual(model.sanitize(data), [selection('unique')]);
  assert.equal(model.summarize(data).subtotal, 10);
});

test('unique garments stay at one and duplicate lines merge to documented stock', () => {
  const input = [selection('unique'), selection('unique', 2), selection('red-case'), selection('red-case', 9)];
  const before = JSON.stringify(input);
  assert.deepEqual(model.sanitize(input), [selection('unique'), selection('red-case', 2)]);
  assert.equal(JSON.stringify(input), before, 'sanitization must not mutate stored input');
});

test('cart add, quantity changes, and removal preserve unrelated products', () => {
  let lines = model.add([], 'unique');
  lines = model.add(lines, 'red-case', '', 2);
  lines = model.add(lines, 'unique');
  assert.equal(model.summarize(lines).quantity, 3);
  lines = model.setQuantity(lines, model.key('red-case'), 1);
  assert.equal(model.summarize(lines).subtotal, 38);
  lines = model.setQuantity(lines, model.key('red-case'), 99);
  assert.equal(model.summarize(lines).subtotal, 66);
  lines = model.setQuantity(lines, model.key('red-case'), 0);
  assert.deepEqual(lines, [selection('unique')]);
  assert.deepEqual(model.remove(lines, model.key('unique')), []);
  assert.deepEqual(model.setQuantity(lines, model.key('unique'), NaN), lines);
});

test('shade is required and independently limited to one per shade', () => {
  assert.equal(model.resolve(selection('lipstick')), null);
  assert.deepEqual(model.add([], 'lipstick'), []);
  let lines = model.add([], 'lipstick', 'debut', 2);
  lines = model.add(lines, 'lipstick', 'sugared-maple');
  assert.equal(model.summarize(lines).quantity, 2);
  assert.equal(model.summarize(lines).subtotal, 50);
  assert.deepEqual(model.add(lines, 'lipstick', 'unknown'), lines);
  assert.deepEqual(model.add(lines, 'unique', 'debut'), lines);
  assert.notEqual(model.key('a::b', 'c'), model.key('a', 'b::c'));
});

test('deleted, sold, held, reserved, and explicitly unavailable stock cannot be requested', () => {
  const invalid = ['deleted', 'zero-stock', 'sold-item', 'held-item', 'reserved-item', 'unavailable-item'].map(id => selection(id));
  invalid.push(selection('lipstick', 1, 'sold-shade'));
  assert.deepEqual(model.sanitize(invalid), []);
  assert.equal(model.resolve(selection('zero-stock')).available, 0);
  assert.equal(model.resolve(selection('sold-item')).available, 0);
});

test('the actual underwear offer combines quantities across styles with remainders at full price', () => {
  const white = 'victorias-secret-white-lace-underwear';
  const hearts = 'victorias-secret-heart-print-underwear';
  const one = model.summarize([selection(white)]);
  const three = model.summarize([selection(white, 2), selection(hearts)]);
  const four = model.summarize([selection(white, 2), selection(hearts, 2)]);
  const seven = model.summarize([selection(white, 4), selection(hearts, 3)]);
  assert.equal(one.subtotal, 13);
  assert.equal(three.subtotal, 35);
  assert.equal(three.discount, 4);
  assert.equal(four.subtotal, 48);
  assert.equal(seven.subtotal, 83);
  assert.equal(seven.offerBundles, 2);
  assert.equal(seven.discount, 8);
});

test('all underwear costs US$13 and any three pairs cost US$35', () => {
  for (const product of catalog.filter(p => p.category === 'underwear')) {
    assert.equal(product.price, 13, product.id);
    assert.equal(model.underwearOfferFor(product).total, 35);
  }
  const ids = ['pink-red-love-pink-cheeky-small', 'pink-turquoise-rhinestone-vstring-small', 'victorias-secret-white-lace-underwear'];
  const lines = ids.map(id => selection(id));
  const summary = model.summarize(lines);
  assert.equal(summary.quantity, 3);
  assert.equal(summary.regularSubtotal, 39);
  assert.equal(summary.subtotal, 35);
  assert.deepEqual(summary.underwearBundles.map(tier => [tier.id, tier.discount]), [['underwear', 4]]);
  const incomplete = model.summarize([lines[0], lines[1], selection('pink-blue-metallic-stars-medium')]);
  assert.equal(incomplete.quantity, 2);
  assert.equal(incomplete.discount, 0);
  assert.equal(incomplete.subtotal, 26);
});

test('sold items stay out of new carts, restored carts and inquiries', () => {
  for (const id of ["vs-heather-gray-logo-waist-shortie","pink-black-logo-waist-lace-small","vs-navy-bold-waist","pink-black-rear-tab","pink-blue-metallic-stars-medium","victorias-secret-new-york-heart-cardholder","american-eagle-favorite-t-long-sleeve","pink-zebra-bow-lace-small","pink-purple-love-pink-thong-small","pink-powder-blue-lace-hipster-small","pink-black-floral-lace-trim-small","pink-peach-floral-lace-thong-small","pink-leopard-bows-cheekster-small","pink-orange-heather-lace-back-small","ambiance-turquoise-sleeveless-top-small","vs-pastel-striped-lace-hiphugger-small","vs-mauve-floral-lace-small"]) {
    const product = catalog.find(item => item.id === id);
    assert.equal(product.status, 'sold', id);
    assert.equal(product.quantity, 0, id);
    assert.equal(model.resolve(selection(id)).available, 0, id);
    const stale = [selection(id), selection(id, 2)];
    assert.deepEqual(model.add([], id), [], id);
    assert.deepEqual(model.add(stale, id), [], id);
    assert.deepEqual(model.setQuantity(stale, model.key(id), 3), [], id);
    assert.deepEqual(model.sanitize(stale), [], id);
    for (const language of ['es', 'en']) assert.equal(model.message(stale, {language, baseURL}), '', id);
  }
});

test('the three newly sold garments are hidden from the storefront catalogue', () => {
  const visible = catalog.filter(product => !product.hiddenFromCatalog);
  for (const id of ["vs-heather-gray-logo-waist-shortie","pink-black-logo-waist-lace-small","vs-navy-bold-waist"]) assert.equal(visible.some(product => product.id === id), false, id);
});

test('each underwear tier mixes styles and sizes, prices remainders individually, and supports multiple bundles', () => {
  const pieces = [
    {id: 'classic-s', category: 'underwear', size: 'S', price: 13, quantity: 6},
    {id: 'classic-xs', category: 'underwear', size: 'XS', price: 13, quantity: 1},
    {id: 'premium-m', category: 'underwear', size: 'M', price: 15, quantity: 2},
    {id: 'premium-xs', category: 'underwear', size: 'XS', price: 15, quantity: 2}
  ];
  const tiers = create(pieces, [{id: 'classic', quantity: 3, unitPrice: 13, total: 35}, {id: 'premium', quantity: 3, unitPrice: 15, total: 40}]);
  assert.deepEqual(tiers.underwearOffers, [
    {id: 'classic', quantity: 3, unitPrice: 13, total: 35},
    {id: 'premium', quantity: 3, unitPrice: 15, total: 40}
  ]);
  for (const p of pieces) assert.equal(tiers.underwearOfferFor(p).unitPrice, p.price);
  const incomplete = tiers.summarize([selection('classic-xs'), selection('classic-s'), selection('premium-m')]);
  assert.equal(incomplete.discount, 0);
  assert.equal(incomplete.subtotal, 41);
  assert.deepEqual(incomplete.underwearBundles, []);

  const lines = [selection('classic-s', 6), selection('classic-xs'), selection('premium-m', 2), selection('premium-xs', 2)];
  const mixed = tiers.summarize(lines);
  assert.deepEqual(mixed.underwearBundles.map(tier => [tier.id, tier.bundles, tier.discount]), [
    ['classic', 2, 8], ['premium', 1, 5]
  ]);
  assert.equal(mixed.offerBundles, 3);
  assert.equal(mixed.regularSubtotal, 151);
  assert.equal(mixed.underwearDiscount, 13);
  assert.equal(mixed.subtotal, 138);
  for (const language of ['en', 'es']) {
    const message = tiers.message(lines, {language, baseURL});
    const rows = language === 'es' ? [
      'Clásica (2 × 3 pares por US$35): −US$8',
      'Premium (1 × 3 pares por US$40): −US$5',
      'Subtotal de productos: US$138.'
    ] : [
      'Classic (2 × 3 pairs for US$35): −US$8',
      'Premium (1 × 3 pairs for US$40): −US$5',
      'Product subtotal: US$138.'
    ];
    for (const row of rows) assert.ok(message.includes(row), row);
  }
});

test('only underwear at the exact current price participates; invalid or duplicated offers cannot add a discount', () => {
  const pieces = [
    {id: 'shirt', category: 'tops', price: 13, quantity: 3},
    {id: 'mask', category: 'skincare', price: 15, quantity: 3},
    {id: 'off-price', category: 'underwear', price: 13.004, quantity: 3},
    {id: 'unset', category: 'underwear', price: null, quantity: 3},
    {id: 'repriced', category: 'underwear', price: 15, quantity: 3}
  ];
  const tiers = create(pieces, [{id: 'classic', quantity: 3, unitPrice: 13, total: 35}, {id: 'premium', quantity: 3, unitPrice: 15, total: 40}]);
  for (const item of pieces.slice(0, 4)) assert.equal(tiers.underwearOfferFor(item), null, item.id);
  const lines = pieces.map(item => ({...selection(item.id, 3), price: 13}));
  assert.equal(tiers.summarize(lines).discount, 5);
  assert.equal(tiers.summarize(lines).underwearBundles[0].id, 'premium');
  const premium = tiers.underwearOfferFor(pieces.at(-1));
  const invalid = [null, {...premium, total: 0}, {...premium, total: 50}, {...premium, id: ''}, {...premium, quantity: 1}];
  assert.equal(create(pieces, invalid).summarize(lines).discount, 0);
  assert.equal(create(pieces, [premium, {...premium, id: 'duplicate-price'}]).summarize(lines).discount, 5);
});

test('null prices remain unknown and money totals use cents', () => {
  const summary = model.summarize([selection('unknown-price', 2), selection('cents-item', 3)]);
  assert.equal(summary.subtotal, 0.3);
  assert.equal(summary.unknownPriceCount, 1);
  assert.equal(summary.lines[0].unitPrice, null);
  assert.equal(summary.lines[0].lineSubtotal, null);
  const message = model.message([selection('unknown-price')], {language: 'es', baseURL});
  assert.match(message, /Precio por confirmar/);
  assert.match(message, /Subtotal de productos: por confirmar/);
  assert.doesNotMatch(message, /US\$0/);
});

test('Spanish inquiries identify each product and shade, prices, links, and confirmation terms', () => {
  const message = model.message([selection('unique'), selection('lipstick', 1, 'debut'), selection('red-case', 2)], {language: 'es', baseURL});
  assert.match(message, /Marca · Prenda única · Talla: S/);
  assert.match(message, /Tono: Debut/);
  assert.match(message, /Cantidad: 2 · Precio publicado por unidad: US\$28/);
  assert.match(message, /Subtotal de productos: US\$91/);
  assert.match(message, /https:\/\/jayjayanton\.github\.io\/Under-the-Bow\/product\.html\?id=lipstick&variant=debut/);
  assert.match(message, /vigencia de los cosméticos/);
  assert.match(message, /consulta no reserva/);
  assert.match(message, /pago y entrega/);
});

test('English inquiries carry offer savings and omit cosmetics language for garments', () => {
  const message = model.message([selection('victorias-secret-navy-logo-underwear'), selection('victorias-secret-white-lace-underwear', 2)], {language: 'en', baseURL});
  assert.match(message, /Victoria's Secret/);
  assert.match(message, /Size: M/);
  assert.match(message, /Underwear discount · US\$13 \(1 × 3 pairs for US\$35\): −US\$4/);
  assert.match(message, /Product subtotal: US\$35/);
  assert.match(message, /payment, and delivery/);
  assert.doesNotMatch(message, /shelf life/);
  assert.equal(model.message([], {language: 'en', baseURL}), '');
});

test('product links preserve the deployed repository path and safely encode ids and variants', () => {
  const message = model.message([selection('odd&id', 1, 'a&b ?')], {language: 'es', baseURL});
  const link = message.split('\n').find(line => line.startsWith('https:'));
  const url = new URL(link);
  assert.equal(url.pathname, '/Under-the-Bow/product.html');
  assert.equal(url.searchParams.get('id'), 'odd&id');
  assert.equal(url.searchParams.get('variant'), 'a&b ?');
  assert.equal(url.searchParams.has('category'), false);
});

test('WhatsApp URLs use the approved international number and preserve the exact prepared text', () => {
  const message = 'Hola, Lancôme & Victoria’s Secret\n¿Disponible? Talla M · US$25';
  const url = new URL(whatsappURL('+15404069434', message));
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/15404069434');
  assert.equal(url.searchParams.get('text'), message);
  assert.equal(new URL(whatsappURL('+1 (540) 406-9434', message)).pathname, '/15404069434');
  for (const number of ['', '+', '0', '123', '+000123456789', '15404069434@evil.test', 'abc15404069434']) assert.equal(whatsappURL(number, message), '');
  assert.equal(whatsappURL('+15404069434', ''), '');
});

test('the browser export and CommonJS entry expose the same public API', () => {
  const context = {window: {}, URL};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../site/cart-model.js'), 'utf8'), context);
  assert.equal(typeof context.window.BowCartModel.create, 'function');
  assert.equal(typeof context.window.BowCartModel.whatsappURL, 'function');
  const cart = context.window.BowCartModel.create(fixture);
  assert.equal(cart.summarize([selection('red-case', 2)]).subtotal, 56);
});


test('retired Lancôme makeup and its offer are absent from the catalog and saved carts', () => {
  const retired = ['lancome-set-maquillaje', 'lancome-juicy-tubes', 'lancome-color-design'];
  for (const id of retired) assert.ok(!catalog.some(product => product.id === id), id);
  assert.equal(liveLipstickOffer ?? null, null);
  assert.deepEqual(model.sanitize([selection(retired[0]), selection(retired[1]), selection(retired[2], 1, 'debut')]), []);
});

const shadeIds = ['debut', 'sugared-maple', 'visionary'];
const lipstickOffer = {productId: 'test-lipstick-trio', variantIds: shadeIds, unitPrice: 25, quantity: 3, total: 60};
const bundleCatalog = [...catalog, {
  id: lipstickOffer.productId, category: 'lips', price: 25,
  variants: shadeIds.map(id => ({id, quantity: 1}))
}];
const bundleModel = create(bundleCatalog, offers, lipstickOffer);

test('Lancôme discount requires all three distinct shades and prices the trio at US$60', () => {
  const shade = id => selection('test-lipstick-trio', 1, id);
  const one = bundleModel.summarize([shade('debut')]);
  const two = bundleModel.summarize([shade('debut'), shade('visionary')]);
  const three = bundleModel.summarize([shade('debut'), shade('sugared-maple'), shade('visionary')]);
  assert.equal(one.subtotal, 25);
  assert.equal(two.subtotal, 50);
  assert.equal(two.lipstickDiscount, 0);
  assert.equal(three.regularSubtotal, 75);
  assert.equal(three.lipstickDiscount, 15);
  assert.equal(three.lipstickBundles, 1);
  assert.equal(three.subtotal, 60);
  assert.equal(bundleModel.summarize([shade('debut'), shade('debut'), shade('sugared-maple')]).discount, 0);
  assert.equal(bundleModel.summarize(bundleModel.remove(three.lines, bundleModel.key('test-lipstick-trio', 'debut'))).lipstickDiscount, 0);
});

test('underwear and lipstick discounts accumulate without miscounting or mislabeling', () => {
  const lines = [selection('test-lipstick-trio', 1, 'debut'),
    selection('test-lipstick-trio', 1, 'sugared-maple'),
    selection('test-lipstick-trio', 1, 'visionary'),
    selection('victorias-secret-white-lace-underwear', 3)];
  const summary = bundleModel.summarize(lines);
  assert.equal(summary.regularSubtotal, 114);
  assert.equal(summary.lipstickDiscount, 15);
  assert.equal(summary.underwearDiscount, 4);
  assert.equal(summary.discount, 19);
  assert.equal(summary.subtotal, 95);
  const message = bundleModel.message(lines, {language: 'en', baseURL});
  assert.match(message, /Lancôme lipstick trio/);
  assert.match(message, /Underwear discount/);
  assert.match(message, /Product subtotal: US\$95/);
  assert.match(message, /3 shades for US\$60/);
  assert.doesNotMatch(message, /L'Oréal lipsticks/i);
});

test('invalid lipstick bundle does not produce a discount', () => {
  const lines = ['debut', 'sugared-maple', 'visionary'].map(id => selection('test-lipstick-trio', 1, id));
  for (const invalid of [
    {...lipstickOffer, total: 90},
    {...lipstickOffer, variantIds: ['debut', 'debut', 'visionary']},
    {...lipstickOffer, variantIds: ['debut', 'sugared-maple', 'missing']},
    {...lipstickOffer, unitPrice: 5}
  ]) assert.equal(create(bundleCatalog, offers, invalid).summarize(lines).discount, 0);
  assert.equal(create(bundleCatalog, offers).summarize(lines).subtotal, 75);
});

test('new skirts have $40 asking prices without an automatic markdown', () => {
  const ids = ['bebe-leopard-side-zip-skirt', 'bebe-abstract-print-skirt-m'];
  for (const id of ids) {
    const product = catalog.find(p => p.id === id);
    assert.equal(product.price, 40);
    assert.equal(product.quantity, 1);
    assert.match(product.description.es, /Precio negociable/);
  }
  assert.equal(catalog.find(p => p.id === 'bebe-snakeskin-skirt').price, 45);
  const total = model.summarize(ids.map(productId => selection(productId)));
  assert.equal(total.subtotal, 80);
  assert.equal(total.discount, 0);
});

test('newly priced products use the posted prices in the cart, including each thermal shirt', () => {
  const lines = [
    selection('victorias-secret-new-york-heart-cardholder'),
    selection('32-degrees-heat-thermal-shirts', 2, 'negro'),
    selection('32-degrees-heat-thermal-shirts', 1, 'blanco'),
    selection('32-degrees-heat-thermal-shirts', 1, 'morado'),
    selection('croft-barrow-classic-fit-grey-trousers-36x32'),
    selection('tunnel-homme-fleece-vest-xl'),
    selection('aeropostale-turquoise-star-graphic-tee-medium')
  ];
  const summary = model.summarize(lines);
  assert.deepEqual(summary.lines.map(line => line.unitPrice), [20, 20, 45, 35, 25]);
  assert.equal(summary.unknownPriceCount, 0);
  assert.equal(summary.subtotal, 165);
  assert.deepEqual(model.sanitize([selection("32-degrees-heat-thermal-shirts", 1, "morado")]), []);
});

test('product and variant previews point to visible gallery photos, and supplementary images remain available', () => {
  for (const product of catalog) {
    const count = product.galleryViewCount ?? product.images.length;
    assert.ok(Number.isInteger(count) && count > 0 && count <= product.images.length, product.id);
    const indices = [product.primaryImageIndex, ...(product.variants || []).map(variant => variant.imageIndex ?? product.primaryImageIndex)];
    for (const index of indices) {
      assert.ok(Number.isInteger(index) && index >= 0 && index < count, product.id + ' preview index ' + index);
    }
    for (const image of product.images) {
      for (const url of [image.src, image.full]) {
        assert.ok(fs.existsSync(path.join(__dirname, '..', url.split('?')[0])), url);
      }
    }
  }
});

test('direct previews show the garment, sock design, or tote color', () => {
  const primaryFiles = [
    ['bebe-leopard-side-zip-skirt', 'bebe_leopard_side_zip_skirt_S_front.webp'],
    ['winter-knit-socks', 'charcoal-stripes.webp'],
    ['aeropostale-canvas-tote-colors', 'aero-verde.webp']
  ];
  for (const [id, filename] of primaryFiles) {
    const product = catalog.find(item => item.id === id);
    assert.ok(product, id);
    assert.equal(path.basename(product.images[product.primaryImageIndex].src.split('?')[0]), filename, id);
  }
});

test('refreshed covers lead galleries with verified sizes, original photos and the side zipper', () => {
  const pieces = [
    ['bebe-leopard-side-zip-skirt', 'S', 7],
    ['bebe-abstract-print-skirt-m', 'M', 7],
    ['victorias-secret-new-york-heart-cardholder', '', 3]
  ];
  for (const [id, size, imageCount] of pieces) {
    const p = catalog.find(product => product.id === id);
    assert.ok(p, id);
    assert.equal(p.size, size);
    assert.equal(p.price, id === 'victorias-secret-new-york-heart-cardholder' ? 20 : 40);
    if (p.category === 'skirts') assert.equal(p.quantity, 1);
    assert.equal(p.images.length, imageCount);
    assert.equal(p.images[0].label.en, 'Collage');
    if (p.category === 'skirts') {
      assert.equal(p.galleryViewCount, 4);
      const suffixes = p.images.map(image => path.basename(image.src.split('?')[0], '.webp').split('_').at(-1));
      assert.deepEqual(suffixes, ['collage', 'front', 'back', 'side', 'view1', 'view2', 'label']);
      assert.match(p.photoNote.en, /AI illustrations/);
    }
    for (const picture of p.images) {
      assert.ok(picture.src.startsWith('assets/products/'), picture.src);
      assert.ok(fs.existsSync(path.join(__dirname, '..', picture.src.split('?')[0])), picture.src);
    }
  }
  const leopard = catalog.find(product => product.id === 'bebe-leopard-side-zip-skirt');
  assert.match(leopard.description.en, /zipper in the side seam/i);
});

test('knit socks are selected and priced by the pair with one unit per design', () => {
  const id = 'winter-knit-socks';
  const product = catalog.find(p => p.id === id);
  assert.equal(product.size, '6–12');
  assert.equal(model.resolve(selection(id)), null);
  let lines = [];
  for (const variant of product.variants) {
    assert.ok(product.images[variant.imageIndex].src.split('?')[0].endsWith('/' + variant.id + '.webp'));
    lines = model.add(lines, id, variant.id, 2);
    assert.equal(lines.at(-1).quantity, 1);
  }
  assert.equal(lines.length, 2);
  assert.equal(model.summarize(lines).subtotal, 10);
  assert.equal(model.summarize(lines).discount, 0);
  for (const [language, label] of [['es', 'Estilo'], ['en', 'Style']]) {
    const message = model.message(lines, {language, baseURL});
    for (const variant of product.variants) {
      assert.ok(message.includes(label + ': ' + variant.name[language]));
    }
  }
});

test('only one PINK mask remains; previous design selections cannot be ordered', () => {
  const id = 'pink-sheet-masks';
  const masks = catalog.find(p => p.id === id);
  assert.equal(masks.price, 5);
  assert.equal(masks.quantity, 1);
  assert.equal(model.resolve(selection(id)).available, 1);
  assert.deepEqual(model.add([], id, '', 3), [selection(id)]);
  assert.deepEqual(model.add([selection(id)], id, '', 1), [selection(id)]);
  assert.deepEqual(model.setQuantity([selection(id)], model.key(id), 3), [selection(id)]);
  for (const variant of ['unicorn-glow', 'rose-water']) {
    assert.equal(model.resolve(selection(id, 1, variant)), null);
    assert.deepEqual(model.add([], id, variant), []);
    assert.deepEqual(model.sanitize([selection(id, 1, variant)]), []);
  }
  assert.equal(model.summarize([selection(id, 3)]).subtotal, 5);
});

test('the two new skirts are US$40 and the exact fixed-price exceptions are preserved', () => {
  const leopard = catalog.find(p => p.id === 'bebe-leopard-side-zip-skirt');
  const abstract = catalog.find(p => p.id === 'bebe-abstract-print-skirt-m');
  assert.equal(leopard.price, 40);
  assert.equal(abstract.price, 40);
  assert.equal(model.summarize([selection(leopard.id), selection(abstract.id)]).subtotal, 80);
  const fixed = catalog.filter(p => p.priceNegotiable === false).map(p => p.id).sort();
  assert.deepEqual(fixed, ['bebe-snakeskin-skirt', 'club-room-plaid-dress-shirt']);
  assert.equal(catalog.find(p => p.id === 'bebe-snakeskin-skirt').price, 45);
  assert.equal(catalog.find(p => p.id === 'club-room-plaid-dress-shirt').price, 50);
});

test('Ann Taylor listings respect the US$50 floor and both sleeveless tops are US$55', () => {
  const annTaylor = catalog.filter(product => product.brand === 'Ann Taylor');
  for (const product of annTaylor) {
    assert.ok(Number.isFinite(product.price) && product.price >= 50, product.id);
  }
  for (const id of ['ann-taylor-plum-top', 'ann-taylor-abstract-top']) {
    assert.equal(model.summarize([selection(id)]).subtotal, 55);
  }
});

test('WhatsApp inquiries mark fixed-price and negotiable items without an unapproved automatic discount', () => {
  const lines = [selection('bebe-leopard-side-zip-skirt'), selection('bebe-snakeskin-skirt'), selection('club-room-plaid-dress-shirt')];
  const summary = model.summarize(lines);
  assert.equal(summary.subtotal, 135);
  assert.equal(summary.discount, 0);
  for (const lang of ['es', 'en']) {
    const message = model.message(lines, {language: lang, baseURL});
    const negotiable = lang === 'es' ? 'Precio negociable; se aceptan ofertas' : 'Price negotiable; offers welcome';
    const fixed = lang === 'es' ? 'Precio fijo; no negociable.' : 'Fixed price; not negotiable.';
    assert.equal(message.split(negotiable).length - 1, 1);
    assert.equal(message.split(fixed).length - 1, 2);
  }
});

console.log('\n' + passed + ' cart checks passed.');

test('retail galleries preserve variant photos, keep collages as evidence, and show standalone details', () => {
  for (const p of catalog) {
    assert.ok(p.galleryImages.length >= 1, p.id);
    assert.ok(p.galleryImages[p.galleryPrimaryIndex], p.id);
    assert.equal(p.galleryImages[p.galleryPrimaryIndex].src, p.images[p.primaryImageIndex].src, p.id);
    for (const variant of p.variants || []) {
      assert.equal(p.galleryImages[p.galleryVariantIndices[variant.id]].src, p.images[variant.imageIndex ?? p.primaryImageIndex].src, p.id);
    }
    for (const view of p.galleryImages) {
      assert.ok(fs.existsSync(path.join(__dirname, '..', view.src.split('?')[0])), view.src);
    }
    for (const view of p.galleryEvidence) assert.ok(p.images.some(image => image.src === view.src), view.src);
  }
});
