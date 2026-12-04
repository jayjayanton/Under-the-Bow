import {writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, resolve} from 'node:path';

// The generated HTML documents are published directly by GitHub Pages.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const version = '20261204-underwear-offers-2';
const catalogVersion = '20261204-premium-edit-1';
const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>';
const bag = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 7h14l1 14H4L5 7Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></svg>';
const gift = '<svg viewBox="0 0 160 160" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-width="2" d="M29 72h102v60H29zM22 55h116v19H22zM71 55h18v77"/><path stroke-width="2.4" d="M80 55C34 56 35 20 53 24c16 4 27 31 27 31Zm0 0c46 1 45-35 27-31-16 4-27 31-27 31Z"/><path stroke-width="1.4" d="m74 54-15 25m27-25 15 25"/></svg>';

const nav = page => [
  ['women', 'women.html', 'women', 'Mujer'],
  ['underwear', 'underwear.html', 'underwear', 'Ropa interior'],
  ['men', 'men.html', 'men', 'Hombre'],
  ['kids', 'kids.html', 'kids', 'Niños'],
  ['beauty', 'beauty.html', 'beauty', 'Belleza'],
  ['shop', 'shop.html', 'shopAll', 'Ver todo']
].map(([key, href, label, text]) => `<a href="${href}" data-nav="${key}" data-i18n="${label}"${page === key ? ' aria-current="page"' : ''}>${text}</a>`).join('');

function header(page) {
  return `<a class="skip-link" href="#main" data-i18n="skip">Ir al contenido</a>
  <div class="announcement"><span data-i18n="announcement">Pequeños detalles, grandes regalos.</span><span class="announcement-location">Quito, Ecuador</span></div>
  <header class="site-header">
    <div class="header-main wrap">
      <a class="brand" href="./" aria-label="Under the Bow — Inicio"><img src="assets/under-the-bow-logo.png" alt="Under the Bow — The Holiday Gift Shop" width="2172" height="724" fetchpriority="high"></a>
      <form class="header-search" action="shop.html" role="search"><label class="sr-only" for="site-search" data-i18n="searchLabel">Buscar productos</label><input id="site-search" name="q" type="search" autocomplete="off" placeholder="Busca tu próximo favorito" data-placeholder="searchPlaceholder"><button type="submit" aria-label="Buscar" data-aria="search">${icon}</button></form>
      <div class="header-utility"><a class="how-link" href="how-to-buy.html" data-i18n="how">Cómo comprar</a><button id="cart-toggle" class="cart-toggle" type="button" aria-haspopup="dialog" aria-controls="cart-dialog" aria-label="Abrir carrito" data-aria="openCart">${bag}<span data-i18n="cart">Carrito</span><span id="cart-count" aria-hidden="true">0</span></button><button class="language-toggle" id="language-toggle" type="button" aria-label="Switch to English">EN</button></div>
    </div><nav class="main-nav" aria-label="Departamentos" data-aria="departments"><div class="wrap nav-inner">${nav(page)}</div></nav>
  </header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="wrap footer-main">
    <div class="footer-brand"><a href="./">Under the Bow<span>The Holiday Gift Shop</span></a><p data-i18n="footerIntro">Moda, belleza y detalles para regalar. Una pequeña selección, elegida con intención.</p></div>
    <div><h2 data-i18n="explore">Explora</h2><a href="women.html" data-i18n="women">Mujer</a><a href="underwear.html" data-i18n="underwear">Ropa interior</a><a href="men.html" data-i18n="men">Hombre</a><a href="kids.html" data-i18n="kids">Niños</a><a href="beauty.html" data-i18n="beauty">Belleza</a><a href="shop.html" data-i18n="shopAll">Ver todo</a></div>
    <div><h2 data-i18n="yourPurchase">Tu compra</h2><a href="how-to-buy.html" data-i18n="how">Cómo comprar</a><p data-i18n="footerHelp">Consulta por uno o varios artículos en WhatsApp. Confirmamos disponibilidad, precio y entrega antes del pago.</p></div>
  </div><div class="wrap footer-bottom"><span>© <span id="year">2026</span> Under the Bow</span><span data-i18n="locationCurrency">Quito, Ecuador · Precios en USD</span><span data-i18n="limitedSelection">Selección en cantidades limitadas</span></div></footer>`;
}

const breadcrumbs = (label, key) => `<nav class="breadcrumbs" aria-label="Ruta de navegación" data-aria="breadcrumbs"><a href="./" data-i18n="home">Inicio</a><span aria-hidden="true">/</span><span aria-current="page" data-i18n="${key}">${label}</span></nav>`;

const home = `<main id="main" tabindex="-1">
  <section class="hero wrap" aria-labelledby="hero-title"><div class="hero-copy"><p class="eyebrow" data-i18n="holidayEdit">La selección de Navidad</p><h1 id="hero-title"><span data-i18n="heroLineOne">Pequeños detalles.</span><em data-i18n="heroLineTwo">Grandes sonrisas.</em></h1><p class="hero-intro" data-i18n="heroIntro">Moda y belleza para sorprender a alguien especial. O para darte ese gusto.</p><div class="hero-actions"><a class="button button-primary" href="women.html" data-i18n="forHer">Para ella</a><a class="button button-outline" href="men.html" data-i18n="forHim">Para él</a></div><span class="hero-footnote" data-i18n="heroFootnote">Piezas seleccionadas · Cantidades limitadas</span></div><div class="hero-visual"><img src="assets/boutique-editorial.webp" alt="Top rojo de lentejuelas junto a un estuche negro sobre una superficie de piedra" data-alt="editorialAlt" width="1200" height="900" fetchpriority="high"></div></section>
  <section class="departments-section wrap" aria-labelledby="departments-title"><div class="section-heading"><div><p class="eyebrow" data-i18n="findSomething">Encuentra algo especial</p><h2 id="departments-title" data-i18n="shopByDepartment">A cada quien, su detalle.</h2></div><a class="text-link" href="shop.html" data-i18n="viewCollection">Ver la colección</a></div>
    <div class="department-tiles">
      <a class="department-tile women-tile" href="women.html"><div class="tile-visual"><img src="assets/products/clothes/papaya_peplum_top_coral_red_S_front.webp" alt="Top peplum Papaya rojo coral" data-alt="womenTileAlt" width="640" height="800" loading="lazy"></div><div class="tile-caption"><span class="tile-overline" data-i18n="womenTileLine">Para salir, celebrar y disfrutar</span><h3 data-i18n="forHer">Para ella</h3><span class="tile-link" data-i18n="shopWomen">Explorar mujer</span></div></a>
      <a class="department-tile beauty-tile" href="beauty.html"><div class="tile-visual"><img src="assets/products/beauty/lancome-red-trim/front.webp?v=2" alt="Estuche Lancôme negro con ribete rojo" data-alt="beautyTileAlt" width="768" height="768" loading="lazy"></div><div class="tile-caption"><span class="tile-overline" data-i18n="beautyTileLine">Favoritos para regalar</span><h3 data-i18n="beautyAndMore">Belleza y accesorios</h3><span class="tile-link" data-i18n="shopBeauty">Explorar belleza</span></div></a>
      <a class="department-tile men-tile" href="men.html"><div class="tile-visual"><img src="assets/products/clothes/merona_striped_polo_navy_L_front.png" alt="Polo Merona azul marino de rayas y manga corta" data-alt="menTileAlt" width="800" height="1000" loading="lazy"></div><div class="tile-caption"><span class="tile-overline" data-i18n="menTileLine">Camisas y polos para cada ocasión</span><h3 data-i18n="forHim">Para él</h3><span class="tile-link" data-i18n="exploreMen">Explorar hombre</span></div></a>
    </div>
  </section>
  <section class="featured-section wrap" aria-labelledby="featured-title"><div class="section-heading"><div><p class="eyebrow" data-i18n="selectedForYou">Elegidos para ti</p><h2 id="featured-title" data-i18n="featuredTitle">Detalles que hacen ilusión.</h2></div><a class="text-link" href="shop.html" data-i18n="viewAll">Ver todos</a></div><div id="featured-products" class="product-grid"></div></section>
  <section class="shopping-note wrap"><div class="shopping-note-mark" aria-hidden="true">${gift}</div><div><p class="eyebrow" data-i18n="aPersonalTouch">Una compra más personal</p><h2 data-i18n="shoppingNoteTitle">¿Encontraste tu favorito?</h2><p data-i18n="shoppingNoteText">Añade tus favoritos al carrito y consulta su disponibilidad por WhatsApp en un solo mensaje.</p></div><a class="button button-outline" href="how-to-buy.html" data-i18n="how">Cómo comprar</a></section>
</main>`;

function collection(page, title, description) {
  return `<main id="main" class="wrap collection-main" tabindex="-1">${breadcrumbs(title, page === 'shop' ? 'shopAll' : page)}
    <section class="collection-intro"><p class="eyebrow" data-i18n="collectionEyebrow">La colección Under the Bow</p><div><h1 data-i18n="${page}Title">${title}</h1><p data-i18n="${page}Intro">${description}</p></div></section>
    <section aria-label="Catálogo" data-aria="catalog"><div id="search-summary" class="search-summary" hidden></div><div class="catalog-toolbar"><div id="category-filters" class="category-filters" role="group" aria-label="Filtrar productos" data-aria="filterProducts"></div><div class="sort-control"><label for="sort" data-i18n="sortBy">Ordenar</label><select id="sort"><option value="featured" data-i18n="sortFeatured">Selección de la tienda</option><option value="price-asc" data-i18n="sortLow">Precio: menor a mayor</option><option value="price-desc" data-i18n="sortHigh">Precio: mayor a menor</option><option value="name" data-i18n="sortName">Nombre: A–Z</option></select></div></div><p id="product-count" class="product-count" role="status" aria-live="polite"></p><div id="product-grid" class="product-grid"></div><div id="empty-results" class="empty-results" hidden><h2 data-i18n="noResults">No encontramos esa combinación.</h2><p data-i18n="noResultsHelp">Prueba con otra marca, producto o talla.</p><button id="clear-filters" class="button button-primary" type="button" data-i18n="clearFilters">Restablecer búsqueda</button></div><p class="catalog-note" data-i18n="catalogNote">Fotografías editadas con IA a partir de los artículos originales. Revisa las vistas y los detalles en cada producto.</p></section>
    <section class="collection-crosslink"><p data-i18n="${page === 'beauty' ? 'crossWomen' : 'crossBeauty'}">${page === 'beauty' ? 'Completa el detalle con una pieza de nuestra colección de mujer.' : 'Encuentra más ideas en belleza y accesorios.'}</p><a class="text-link" href="${page === 'beauty' ? 'women' : 'beauty'}.html" data-i18n="${page === 'beauty' ? 'shopWomen' : 'shopBeauty'}">${page === 'beauty' ? 'Explorar mujer' : 'Explorar belleza'}</a></section>
  </main>`;
}

const product = `<main id="main" class="wrap product-main" tabindex="-1"><div id="product-content"><h1 data-i18n="loadingProduct">Cargando producto…</h1></div><section class="related-section" id="related-section" hidden><div class="section-heading"><h2 data-i18n="relatedTitle">También te puede gustar</h2><a class="text-link" href="shop.html" data-i18n="viewAll">Ver todos</a></div><div id="related-products" class="product-grid"></div></section></main>`;

const help = `<main id="main" class="wrap help-main" tabindex="-1">${breadcrumbs('Cómo comprar', 'how')}<section class="help-intro"><p class="eyebrow" data-i18n="aPersonalTouch">Una compra más personal</p><h1 data-i18n="how">Cómo comprar</h1><p data-i18n="helpIntro">Consulta la disponibilidad de uno o varios productos y coordina tu compra con la tienda por WhatsApp.</p></section><div class="help-steps"><section><h2 data-i18n="stepChooseTitle">Elige tus productos</h2><p data-i18n="stepChooseText">Explora las colecciones, revisa las fotos, la talla o el tono y añade al carrito los artículos que te interesen.</p></section><section><h2 data-i18n="stepCartTitle">Revisa tu carrito</h2><p data-i18n="stepCartText">Reúne varios artículos en una sola consulta, ajusta las cantidades disponibles o elimina productos. También puedes consultar por un solo artículo desde su página. En ropa interior, el carrito aplica la promoción por cada tres pares de la misma línea, aunque sean de distintas tallas.</p></section><section><h2 data-i18n="stepRequestTitle">Consulta por WhatsApp</h2><p data-i18n="stepRequestText">Al preparar una consulta o añadir productos, aparece el icono de WhatsApp en la esquina inferior derecha. Púlsalo para abrir el mensaje preparado, revísalo y toca «Enviar» en WhatsApp.</p></section><section><h2 data-i18n="stepConfirmTitle">Confirma con la tienda</h2><p data-i18n="stepConfirmText">Confirma la disponibilidad, el precio final, la entrega y la forma de pago con la tienda antes de pagar. La tienda coordina contigo el enlace de pago de PayPhone.</p></section></div><div class="help-note"><h2 data-i18n="beforeYouBuy">Antes de comprar</h2><p data-i18n="helpNote">Añadir productos al carrito o enviar una consulta no reserva artículos ni realiza un pago. La mayoría de las piezas son únicas; revisa la cantidad disponible de cada producto. Esta web no procesa pagos.</p></div><div class="hero-actions"><a class="button button-primary" href="shop.html" data-i18n="viewCollection">Ver la colección</a><button class="button button-outline" type="button" data-open-cart data-i18n="viewCart" aria-haspopup="dialog" aria-controls="cart-dialog">Ver carrito</button></div></main>`;

const pages = [
  ['index.html', 'home', 'Moda, belleza y regalos', 'Descubre la selección de moda, belleza y accesorios de Under the Bow en Quito. Piezas en cantidades limitadas para regalar.', home],
  ['women.html', 'women', 'Ropa de mujer', 'Explora tops, camisetas, faldas, pantalones y ropa interior de Under the Bow. Consulta fotografías, tallas y disponibilidad.', collection('women', 'Mujer', 'Piezas para vestir a tu manera. Tops, camisetas, faldas, pantalones y ropa interior en una selección de cantidades limitadas.')],
  ['underwear.html', 'underwear', 'Ropa interior', 'Ropa interior Victoria’s Secret y PINK en todas las tallas disponibles. Línea clásica: US$13 por par o 3 por US$35. Línea premium: US$15 por par o 3 por US$40.', collection('underwear', 'Ropa interior', 'Explora los modelos de Victoria’s Secret y PINK. Encuentra tu talla entre prendas lisas, de encaje y estampadas.')],
  ['men.html', 'men', 'Ropa de hombre', 'Explora las camisas de vestir y polos de Under the Bow. Consulta fotografías, tallas y disponibilidad.', collection('men', 'Hombre', 'Camisas de vestir y polos para el día a día y ocasiones especiales. Explora los detalles, las tallas y la disponibilidad de cada prenda.')],
  ['kids.html', 'kids', 'Ropa de bebés y niños', 'Bodys, pijamas enterizas y prendas para bebés y niños, con fotografías, tallas y stock disponible en Under the Bow.', collection('kids', 'Bebés y niños', 'Bodys, pijamas enterizas y prendas para los más pequeños. Consulta tallas y disponibilidad.')],
  ['beauty.html', 'beauty', 'Belleza y accesorios', 'Explora mascarillas PINK, estuches Lancôme, maquillaje y labiales. Revisa el estado, las fotos y la disponibilidad de cada artículo.', collection('beauty', 'Belleza y accesorios', 'Un toque de color, un detalle especial. Descubre mascarillas, maquillaje, labiales y estuches.')],
  ['shop.html', 'shop', 'La colección', 'Toda la colección de ropa de mujer y hombre, belleza y accesorios de Under the Bow. Busca por marca, producto o talla.', collection('shop', 'La colección', 'Todos nuestros favoritos en un solo lugar. Encuentra el detalle que estabas buscando.')],
  ['product.html', 'product', 'Detalle del producto', 'Fotografías, características y disponibilidad de cada pieza de Under the Bow.', product],
  ['how-to-buy.html', 'help', 'Cómo comprar', 'Cómo consultar disponibilidad, negociar precios y preparar tu solicitud de compra en Under the Bow.', help]
];

for (const [filename, page, title, description, content] of pages) {
  const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#711d2b"><meta name="description" content="${description}"><title>${title} | Under the Bow</title><link rel="stylesheet" href="site/storefront.css?v=${version}"><link rel="stylesheet" href="site/cart.css?v=${version}">${page === 'product' || page === 'underwear' ? `<link rel="stylesheet" href="site/underwear.css?v=${version}">` : ''}<script src="site/catalog.js?v=${catalogVersion}" defer></script><script src="site/cart-model.js?v=${version}" defer></script><script src="site/storefront.js?v=${version}" defer></script></head>
<body data-page="${page}">${header(page)}${content}<noscript><div class="wrap no-script">Activa JavaScript para ver los productos, sus fotografías y los detalles de compra. / Enable JavaScript to browse products and purchase details.</div></noscript>${footer()}</body></html>\n`;
  writeFileSync(resolve(root, filename), html);
}
console.log(`Generated ${pages.length} storefront pages.`);
