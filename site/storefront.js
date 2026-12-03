(function () {
  'use strict';

  const catalog = window.BOW_CATALOG || [];
  const purchaseConfig = window.BOW_PURCHASE_CONFIG || {};
  const underwearOffer = window.BOW_UNDERWEAR_OFFER;
  const page = document.body.dataset.page;
  const params = new URLSearchParams(window.location.search);
  const $ = selector => document.querySelector(selector);
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[character]));
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let language = 'es';
  try { if (localStorage.getItem('store-language') === 'en') language = 'en'; } catch (_) {}

  const copy = {
    es: {
      skip: 'Ir al contenido', announcement: 'Pequeños detalles, grandes regalos.', searchLabel: 'Buscar productos', searchPlaceholder: 'Busca tu próximo favorito', search: 'Buscar', departments: 'Departamentos', home: 'Inicio', women: 'Mujer', men: 'Hombre', beauty: 'Belleza', shopAll: 'Ver todo', how: 'Cómo comprar',
      footerIntro: 'Moda, belleza y detalles para regalar. Una pequeña selección, elegida con intención.', explore: 'Explora', yourPurchase: 'Tu compra', footerHelp: 'Consulta por la pieza que te gusta. Confirmamos precio y disponibilidad antes del pago.', locationCurrency: 'Quito, Ecuador · Precios en USD', limitedSelection: 'Selección en cantidades limitadas',
      holidayEdit: 'La selección de Navidad', heroLineOne: 'Pequeños detalles.', heroLineTwo: 'Grandes sonrisas.', heroIntro: 'Moda y belleza para sorprender a alguien especial. O para darte ese gusto.', forHer: 'Para ella', forHim: 'Para él', heroFootnote: 'Piezas seleccionadas · Cantidades limitadas', editorialAlt: 'Top rojo de lentejuelas junto a un estuche negro sobre una superficie de piedra',
      findSomething: 'Encuentra algo especial', shopByDepartment: 'A cada quien, su detalle.', viewCollection: 'Ver la colección', womenTileAlt: 'Top peplum Papaya rojo coral', beautyTileAlt: 'Estuche Lancôme negro con ribete rojo', womenTileLine: 'Para salir, celebrar y disfrutar', shopWomen: 'Explorar mujer', beautyTileLine: 'Favoritos para regalar', beautyAndMore: 'Belleza y accesorios', shopBeauty: 'Explorar belleza', comingSoon: 'Próximamente', menTileLine: 'Una nueva selección en camino', exploreMen: 'Explorar hombre',
      selectedForYou: 'Elegidos para ti', featuredTitle: 'Detalles que hacen ilusión.', viewAll: 'Ver todos', aPersonalTouch: 'Una compra más personal', shoppingNoteTitle: '¿Encontraste tu favorito?', shoppingNoteText: 'Explora los detalles y las fotos, prepara tu solicitud y confirma tu compra con la tienda.',
      breadcrumbs: 'Ruta de navegación', collectionEyebrow: 'La colección Under the Bow', womenTitle: 'Mujer', womenIntro: 'Piezas para vestir a tu manera. Tops, camisetas, faldas y ropa interior en una selección de cantidades limitadas.', beautyTitle: 'Belleza y accesorios', beautyIntro: 'Un toque de color, un detalle especial. Descubre maquillaje, labiales y estuches Lancôme.', shopTitle: 'La colección', shopIntro: 'Todos nuestros favoritos en un solo lugar. Encuentra el detalle que estabas buscando.',
      catalog: 'Catálogo', filterProducts: 'Filtrar productos', sortBy: 'Ordenar', sortFeatured: 'Selección de la tienda', sortLow: 'Precio: menor a mayor', sortHigh: 'Precio: mayor a menor', sortName: 'Nombre: A–Z', noResults: 'No encontramos esa combinación.', noResultsHelp: 'Prueba con otra marca, producto o talla.', clearFilters: 'Restablecer búsqueda', catalogNote: 'Fotografías editadas con IA a partir de los artículos originales. Revisa las vistas y los detalles en cada producto.', crossWomen: 'Completa el detalle con una pieza de nuestra colección de mujer.', crossBeauty: 'Encuentra más ideas en belleza y accesorios.',
      menTitle: 'Algo especial\npara él.', menIntro: 'Estamos preparando nuestra primera selección de ropa de hombre. Vuelve pronto para descubrirla.', menAvailability: 'Todavía no hay productos publicados en esta colección.', browseAvailable: 'Explorar la colección disponible', meanwhile: 'Mientras tanto, descubre…', womenShort: 'Ropa y detalles para ella', beautyShort: 'Maquillaje, labiales y estuches',
      loadingProduct: 'Cargando producto…', relatedTitle: 'También te puede gustar', helpIntro: 'Una pequeña selección de piezas, con atención a cada detalle.', stepChooseTitle: 'Encuentra tu pieza', stepChooseText: 'Explora las colecciones, revisa las fotografías y consulta la talla, el estado y el precio de cada artículo.', stepRequestTitle: 'Prepara tu solicitud', stepRequestText: 'En la página del producto, elige «Solicitar compra» o «Consultar disponibilidad». Puedes copiar el mensaje para compartirlo con la persona de la tienda que te dio este catálogo.', stepConfirmTitle: 'Confirma con la tienda', stepConfirmText: 'Confirma disponibilidad, precio final y entrega antes de pagar. Para los cosméticos, consulta también la vigencia. La tienda coordina contigo el enlace de pago de PayPhone.', beforeYouBuy: 'Antes de comprar', helpNote: 'Preparar o copiar una solicitud no envía un pedido ni reserva una pieza. La mayoría de los artículos tienen una sola unidad; revisa la cantidad indicada en cada producto. Esta web no procesa pagos.',
      all: 'Todas', tshirts: 'Camisetas', tops: 'Tops', skirts: 'Faldas', underwear: 'Ropa interior', cases: 'Estuches', makeup: 'Maquillaje', lips: 'Labiales y brillos', size: 'Talla', color: 'Color', pricePending: 'Precio por confirmar', photos: 'fotos', result: 'producto', results: 'productos', resultsFor: 'Resultados para', clearSearch: 'Quitar búsqueda',
      request: 'Solicitar compra', availability: 'Consultar disponibilidad', requestNote: 'Confirma precio, disponibilidad y entrega con la tienda. La solicitud no reserva el artículo.', photoDetails: 'Acerca de estas fotografías', previous: 'Foto anterior', next: 'Foto siguiente', enlarge: 'Ampliar foto', gallery: 'Galería del producto', viewPhoto: 'Ver foto', notFound: 'No encontramos esta pieza.', notFoundHelp: 'Puedes seguir explorando la colección disponible.',
      close: 'Cerrar', requestMessage: 'Tu mensaje', copyRequest: 'Copiar solicitud', copied: 'Solicitud copiada. Compártela con la tienda para continuar.', copyFallback: 'Selecciona y copia el mensaje para compartirlo con la tienda.', dialogNote: 'Copia el mensaje y compártelo con la persona de la tienda que te dio este catálogo. Preparar esta solicitud no envía un pedido ni realiza un pago.', whatsapp: 'Enviar por WhatsApp', email: 'Enviar por correo',
      titleHome: 'Moda, belleza y regalos', titleWomen: 'Ropa de mujer', titleMen: 'Ropa de hombre · Próximamente', titleBeauty: 'Belleza y accesorios', titleShop: 'La colección', titleHelp: 'Cómo comprar', titleProduct: 'Detalle del producto',
      titleUnderwear: 'Ropa interior', underwearTitle: 'Ropa interior', underwearIntro: 'Victoria’s Secret, talla M. Elige entre lisos, encaje y corazones; descubre cada estilo desde todos sus ángulos.', plain: 'Lisos', lace: 'Encaje', print: 'Estampados', style: 'estilo', styles: 'estilos', pairAvailable: 'par disponible', pairsAvailable: 'pares disponibles',
      comboEyebrow: 'Combina tus favoritos', comboRequest: 'Tu combo de ropa interior', comboPair: 'Par', comboStyle: 'Elige un estilo', comboSelectionHelp: 'Puedes repetir un estilo hasta su cantidad disponible.', comboAvailability: 'Disponibilidad y entrega por confirmar. La solicitud no reserva las prendas.'
    },
    en: {
      skip: 'Skip to content', announcement: 'Little details. Lovely gifts.', searchLabel: 'Search products', searchPlaceholder: 'Find your next favorite', search: 'Search', departments: 'Departments', home: 'Home', women: 'Women', men: 'Men', beauty: 'Beauty', shopAll: 'Shop all', how: 'How to buy',
      footerIntro: 'Fashion, beauty, and thoughtful gifts. A small selection, chosen with care.', explore: 'Explore', yourPurchase: 'Your purchase', footerHelp: 'Ask about the piece you love. We confirm price and availability before payment.', locationCurrency: 'Quito, Ecuador · Prices in USD', limitedSelection: 'A selection in limited quantities',
      holidayEdit: 'The holiday edit', heroLineOne: 'Little details.', heroLineTwo: 'Lovely surprises.', heroIntro: 'Fashion and beauty for someone special. Including you.', forHer: 'For her', forHim: 'For him', heroFootnote: 'Carefully selected · Limited quantities', editorialAlt: 'Red sequin top beside a black makeup case on a stone surface',
      findSomething: 'Find something special', shopByDepartment: 'A little something for everyone.', viewCollection: 'Shop the collection', womenTileAlt: 'Coral-red Papaya peplum top', beautyTileAlt: 'Black Lancôme makeup case with red trim', womenTileLine: 'For going out and celebrating', shopWomen: 'Shop women', beautyTileLine: 'Favorites worth giving', beautyAndMore: 'Beauty & accessories', shopBeauty: 'Shop beauty', comingSoon: 'Coming soon', menTileLine: 'A new selection is on its way', exploreMen: 'Explore men',
      selectedForYou: 'Selected for you', featuredTitle: 'Small things. Big smiles.', viewAll: 'View all', aPersonalTouch: 'A more personal purchase', shoppingNoteTitle: 'Found your favorite?', shoppingNoteText: 'Explore the details and photographs, prepare your inquiry, and confirm your purchase with the shop.',
      breadcrumbs: 'Breadcrumb', collectionEyebrow: 'The Under the Bow collection', womenTitle: 'Women', womenIntro: 'Pieces to make your own. Discover tops, T-shirts, skirts, and underwear in a limited selection.', beautyTitle: 'Beauty & accessories', beautyIntro: 'A little color. A thoughtful detail. Explore Lancôme makeup, lip color, and cases.', shopTitle: 'The collection', shopIntro: 'All our favorites in one place. Find the little detail you have been looking for.',
      catalog: 'Catalog', filterProducts: 'Filter products', sortBy: 'Sort by', sortFeatured: 'Our selection', sortLow: 'Price: low to high', sortHigh: 'Price: high to low', sortName: 'Name: A–Z', noResults: 'No pieces match this combination.', noResultsHelp: 'Try another brand, product, or size.', clearFilters: 'Reset search', catalogNote: 'Catalog photographs are edited with AI from the original items. Explore every view and detail on the product pages.', crossWomen: 'Complete your gift with a piece from our women’s collection.', crossBeauty: 'Find more gift ideas in beauty and accessories.',
      menTitle: 'Something special\nfor him.', menIntro: 'We are preparing our first selection of menswear. Come back soon to discover it.', menAvailability: 'No products have been listed in this collection yet.', browseAvailable: 'Browse the available collection', meanwhile: 'In the meantime, discover…', womenShort: 'Clothing and little details for her', beautyShort: 'Makeup, lip color, and cases',
      loadingProduct: 'Loading product…', relatedTitle: 'You may also like', helpIntro: 'A small selection of pieces, with attention to every detail.', stepChooseTitle: 'Find your piece', stepChooseText: 'Explore the collections, browse the photographs, and check the size, condition, and price of each item.', stepRequestTitle: 'Prepare your inquiry', stepRequestText: 'On the product page, choose “Request to buy” or “Ask about availability.” Copy the message to share it with the person at the shop who gave you this catalog.', stepConfirmTitle: 'Confirm with the shop', stepConfirmText: 'Confirm availability, the final price, and delivery before paying. For cosmetics, also confirm the product’s shelf life. The shop arranges a PayPhone payment link with you.', beforeYouBuy: 'Before you buy', helpNote: 'Preparing or copying an inquiry does not send an order or reserve a piece. Most items have a single unit; check the quantity shown on each product. This website does not process payments.',
      all: 'All', tshirts: 'T-shirts', tops: 'Tops', skirts: 'Skirts', underwear: 'Underwear', cases: 'Cases', makeup: 'Makeup', lips: 'Lip color & gloss', size: 'Size', color: 'Color', pricePending: 'Price to be confirmed', photos: 'photos', result: 'product', results: 'products', resultsFor: 'Results for', clearSearch: 'Clear search',
      request: 'Request to buy', availability: 'Ask about availability', requestNote: 'Confirm price, availability, and delivery with the shop. An inquiry does not reserve the item.', photoDetails: 'About these photographs', previous: 'Previous photo', next: 'Next photo', enlarge: 'Enlarge photo', gallery: 'Product gallery', viewPhoto: 'View photo', notFound: 'We could not find this piece.', notFoundHelp: 'You can keep exploring the available collection.',
      close: 'Close', requestMessage: 'Your message', copyRequest: 'Copy inquiry', copied: 'Inquiry copied. Share it with the shop to continue.', copyFallback: 'Select and copy the message to share it with the shop.', dialogNote: 'Copy the message and share it with the person at the shop who gave you this catalog. Preparing this inquiry does not send an order or make a payment.', whatsapp: 'Send via WhatsApp', email: 'Send by email',
      titleHome: 'Fashion, beauty & gifts', titleWomen: 'Women’s clothing', titleMen: 'Menswear · Coming soon', titleBeauty: 'Beauty & accessories', titleShop: 'The collection', titleHelp: 'How to buy', titleProduct: 'Product details',
      titleUnderwear: 'Underwear', underwearTitle: 'Underwear', underwearIntro: 'Victoria’s Secret, size M. Choose from plain styles, lace trims, and hearts; explore every style from every angle.', plain: 'Plain', lace: 'Lace trim', print: 'Prints', style: 'style', styles: 'styles', pairAvailable: 'pair available', pairsAvailable: 'pairs available',
      comboEyebrow: 'Mix your favorites', comboRequest: 'Your underwear combo', comboPair: 'Pair', comboStyle: 'Choose a style', comboSelectionHelp: 'You can repeat a style up to the quantity available.', comboAvailability: 'Availability and delivery must be confirmed. An inquiry does not reserve the items.'
    }
  };
  const t = key => copy[language][key] || key;
  const local = value => typeof value === 'object' ? (value?.[language] || value?.es || '') : (value || '');
  const productURL = product => 'product.html?id=' + encodeURIComponent(product.id);
  const photoIcon = '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true"><rect x="4" y="2" width="12" height="12" rx="1"/><path d="M12 17H2V6"/><path d="m5 11 3-4 3 3 2-2 2 3"/></svg>';
  const chevron = direction => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${direction < 0 ? 'm14 5-7 7 7 7' : 'm10 5 7 7-7 7'}"/></svg>`;
  const closeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';

  const money = amount => 'US$' + Number(amount).toLocaleString('en-US', {maximumFractionDigits: 2});
  const validOffer = Boolean(underwearOffer && Number.isInteger(underwearOffer.quantity) && underwearOffer.quantity > 1 &&
    Number.isFinite(underwearOffer.total) && underwearOffer.total > 0 && Number.isFinite(underwearOffer.unitPrice) &&
    underwearOffer.unitPrice > 0 && underwearOffer.total < underwearOffer.quantity * underwearOffer.unitPrice && underwearOffer.size === 'M');
  const offerEligible = product => validOffer && product.category === 'underwear' && product.size === underwearOffer.size &&
    product.price === underwearOffer.unitPrice && Number.isInteger(product.quantity) && product.quantity > 0;
  const offerProducts = () => catalog.filter(offerEligible);
  const offerAvailable = () => validOffer && offerProducts().reduce((total, product) => total + product.quantity, 0) >= underwearOffer.quantity;
  const offerSaving = () => underwearOffer.quantity * underwearOffer.unitPrice - underwearOffer.total;
  const offerTitle = () => language === 'es' ? `${underwearOffer.quantity} pares por ${money(underwearOffer.total)}` : `${underwearOffer.quantity} pairs for ${money(underwearOffer.total)}`;
  const offerAction = () => language === 'es' ? `Elige ${underwearOffer.quantity} pares` : `Choose ${underwearOffer.quantity} pairs`;
  const offerDescription = () => language === 'es'
    ? `Combina estilos y colores en talla ${underwearOffer.size}. ${money(underwearOffer.total / underwearOffer.quantity)} por par; ahorras ${money(offerSaving())}.`
    : `Mix styles and colors in size ${underwearOffer.size}. ${money(underwearOffer.total / underwearOffer.quantity)} per pair; save ${money(offerSaving())}.`;
  const offerPanelMarkup = id => `<div class="offer-copy"><p class="eyebrow">${t('comboEyebrow')}</p><h2 id="${id}">${escape(offerTitle())}</h2><p>${escape(offerDescription())}</p></div><button class="button button-outline" type="button" data-choose-combo>${escape(offerAction())}</button>`;

  function renderUnderwearOffer() {
    if (page !== 'underwear') return;
    let panel = $('#underwear-offer');
    if (!offerAvailable()) {panel?.remove(); return;}
    if (!panel) {
      panel = document.createElement('section');
      panel.id = 'underwear-offer'; panel.className = 'underwear-offer';
      panel.setAttribute('aria-labelledby', 'underwear-offer-title');
      $('.collection-intro')?.insertAdjacentElement('afterend', panel);
    }
    panel.innerHTML = offerPanelMarkup('underwear-offer-title');
    panel.querySelector('[data-choose-combo]').addEventListener('click', () => openComboRequest());
  }

  // Old shared URLs continue to lead to the corresponding standalone document.
  if (page === 'home' && window.location.hash) {
    const hash = window.location.hash.slice(1);
    const routes = {'womens-clothing': 'women.html', 'mens-clothing': 'men.html', beauty: 'beauty.html', collection: 'shop.html', 'purchase-guide': 'how-to-buy.html'};
    const product = catalog.find(item => item.id === hash);
    const destination = routes[hash] || (product && productURL(product));
    if (destination) { window.location.replace(destination); return; }
  }

  function priceMarkup(product) {
    if (product.price == null) return escape(t('pricePending'));
    const unit = local(product.priceUnit);
    return `US$${Number(product.price).toLocaleString('en-US', {maximumFractionDigits: 2})}${unit ? ` <span class="price-unit">${escape(unit)}</span>` : ''}`;
  }

  function productCard(product) {
    const name = local(product.name);
    const previewImage = product.category === 'underwear'
      ? product.images.find(image => image.label.en === 'Front') || product.images[0]
      : product.images[0];
    const metadata = [product.size ? t('size') + ' ' + product.size : '', local(product.color)].filter(Boolean).join(' · ');
    return `<article class="product-card" data-product-id="${escape(product.id)}"><a class="product-image" href="${productURL(product)}" aria-label="${escape(name)}"><img src="${escape(previewImage.src)}" alt="${escape(name)}" loading="lazy" decoding="async" width="640" height="800"><span class="image-count" aria-label="${product.images.length} ${t('photos')}">${photoIcon}${product.images.length}</span></a><div class="product-info"><p class="product-brand">${escape(product.brand)}</p><h3><a href="${productURL(product)}">${escape(name)}</a></h3>${metadata ? `<p class="product-meta">${escape(metadata)}</p>` : ''}<p class="product-price${product.price == null ? ' is-pending' : ''}">${priceMarkup(product)}</p>${offerEligible(product) && offerAvailable() ? `<a class="product-offer" href="underwear.html">${language === 'es' ? 'O ' : 'Or '}${escape(offerTitle())}</a>` : ''}<p class="product-stock">${escape(local(product.stock))}</p></div></article>`;
  }

  let category = params.get('category') || 'all';
  let sort = ['featured', 'price-asc', 'price-desc', 'name'].includes(params.get('sort')) ? params.get('sort') : 'featured';
  let query = params.get('q') || '';
  const categoryKeys = page === 'underwear' ? ['all', 'plain', 'lace', 'print'] : page === 'women' ? ['all', 'tshirts', 'tops', 'skirts', 'underwear'] : page === 'beauty' ? ['all', 'cases', 'makeup', 'lips'] : ['all', 'women', 'beauty'];
  if (!categoryKeys.includes(category)) category = 'all';

  function syncListingURL() {
    const url = new URL(window.location.href);
    ['q', 'category', 'sort'].forEach(key => url.searchParams.delete(key));
    if (query.trim()) url.searchParams.set('q', query.trim());
    if (category !== 'all') url.searchParams.set('category', category);
    if (sort !== 'featured') url.searchParams.set('sort', sort);
    window.history.replaceState(null, '', url);
  }

  function resetListing() {
    category = 'all'; query = ''; sort = 'featured';
    $('#site-search').value = '';
    syncListingURL();
    renderListing();
    $('#site-search').focus();
  }

  function matchesSearch(product) {
    const searchable = normalize([product.brand, product.name.es, product.name.en, product.size, product.color.es, product.color.en, product.description.es, product.description.en, product.category, copy.es[product.category], copy.en[product.category], product.underwearStyle, copy.es[product.underwearStyle], copy.en[product.underwearStyle]].join(' '));
    const tokens = searchable.split(/[^a-z0-9]+/).filter(Boolean);
    return normalize(query.trim()).split(/\s+/).filter(Boolean).every(term => term.length <= 2 ? tokens.includes(term) : searchable.includes(term));
  }

  function renderListing() {
    if (!$('#product-grid')) return;
    const filters = $('#category-filters');
    filters.innerHTML = categoryKeys.map(key => `<button type="button" data-category="${key}" aria-pressed="${key === category}">${escape(t(key))}</button>`).join('');
    filters.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
      category = button.dataset.category;
      syncListingURL(); renderListing();
      $(`#category-filters [data-category="${category}"]`).focus({preventScroll: true});
    }));
    let products = catalog.filter(product =>
      (page === 'shop' || (page === 'underwear' ? product.category === 'underwear' : product.department === page)) &&
      (category === 'all' || (page === 'underwear' ? product.underwearStyle === category : product.category === category || product.department === category)) &&
      matchesSearch(product));
    if (sort.startsWith('price')) products.sort((a, b) => {
      // Unconfirmed prices always remain at the end, in both price directions.
      if (a.price == null && b.price == null) return 0;
      if (a.price == null) return 1;
      if (b.price == null) return -1;
      return sort === 'price-asc' ? a.price - b.price : b.price - a.price;
    });
    if (sort === 'name') products.sort((a, b) => local(a.name).localeCompare(local(b.name), language));
    $('#sort').value = sort;
    $('#product-grid').innerHTML = products.map(productCard).join('');
    const pairCount = products.reduce((total, product) => total + (product.quantity || 0), 0);
    $('#product-count').textContent = page === 'underwear'
      ? `${products.length} ${t(products.length === 1 ? 'style' : 'styles')} · ${pairCount} ${t(pairCount === 1 ? 'pairAvailable' : 'pairsAvailable')} · ${t('size')} M`
      : `${products.length} ${t(products.length === 1 ? 'result' : 'results')}`;
    $('#empty-results').hidden = products.length !== 0;
    const summary = $('#search-summary');
    summary.hidden = !query.trim();
    summary.innerHTML = query.trim() ? `<span>${escape(t('resultsFor'))} <strong>“${escape(query.trim())}”</strong></span><button type="button">${escape(t('clearSearch'))}</button>` : '';
    summary.querySelector('button')?.addEventListener('click', () => {
      query = ''; $('#site-search').value = ''; syncListingURL(); renderListing();
      $('#site-search').focus();
    });
  }

  const selectedProduct = catalog.find(product => product.id === params.get('id'));
  let imageIndex = 0;

  function renderProduct() {
    const container = $('#product-content');
    if (!container) return;
    if (!selectedProduct) {
      container.innerHTML = `<section class="not-found"><h1>${escape(t('notFound'))}</h1><p>${escape(t('notFoundHelp'))}</p><a class="button button-primary" href="shop.html">${escape(t('viewCollection'))}</a></section>`;
      return;
    }
    const product = selectedProduct;
    const name = local(product.name);
    const department = product.department;
    document.title = name + ' | Under the Bow';
    $('meta[name="description"]').content = local(product.description);
    $(`[data-nav="${product.category === 'underwear' ? 'underwear' : department}"]`)?.setAttribute('aria-current', 'page');
    container.innerHTML = `<nav class="breadcrumbs" aria-label="${t('breadcrumbs')}"><a href="./">${t('home')}</a><span aria-hidden="true">/</span><a href="${department}.html">${t(department)}</a><span aria-hidden="true">/</span>${product.category === 'underwear' ? `<a href="underwear.html">${t('underwear')}</a><span aria-hidden="true">/</span>` : ''}<span aria-current="page">${escape(name)}</span></nav>
      <div class="product-detail"><section class="product-gallery" aria-label="${t('gallery')}"><div class="gallery-stage" id="gallery-stage" tabindex="0" aria-label="${t('gallery')}"><img id="gallery-main-image" class="gallery-main-image" src="${escape(product.images[imageIndex].src)}" alt="${escape(name)}" width="800" height="850"><button type="button" class="gallery-button prev" id="gallery-prev" aria-label="${t('previous')}">${chevron(-1)}</button><button type="button" class="gallery-button next" id="gallery-next" aria-label="${t('next')}">${chevron(1)}</button><span id="gallery-counter" class="gallery-counter" role="status" aria-live="polite"></span></div><div class="gallery-thumbnails" role="group" aria-label="${t('photos')}">${product.images.map((image, index) => `<button type="button" class="gallery-thumbnail" data-image-index="${index}" aria-pressed="${index === imageIndex}" aria-label="${escape(t('viewPhoto') + ': ' + local(image.label))}"><img src="${escape(image.src)}" alt="" loading="lazy" width="72" height="78"></button>`).join('')}</div><div class="gallery-caption"><span id="gallery-label"></span><a id="gallery-full-image" href="${escape(product.images[imageIndex].full)}" target="_blank" rel="noopener noreferrer">${t('enlarge')}</a></div></section>
      <section class="detail-info" aria-labelledby="product-name"><p class="product-brand">${escape(product.brand)}</p><h1 id="product-name">${escape(name)}</h1><p class="detail-price${product.price == null ? ' is-pending' : ''}">${priceMarkup(product)}</p><p class="detail-stock">${escape(local(product.stock))}</p>${product.size || local(product.color) ? `<dl class="detail-meta">${product.size ? `<div><dt>${t('size')}</dt><dd><span class="size-tag">${escape(product.size)}</span></dd></div>` : ''}${local(product.color) ? `<div><dt>${t('color')}</dt><dd>${escape(local(product.color))}</dd></div>` : ''}</dl>` : ''}<p class="detail-description">${escape(local(product.description))}</p><button class="button button-primary detail-inquiry" id="request-purchase" type="button">${t(product.confirmShelfLife ? 'availability' : 'request')}</button><p class="detail-request-note">${t('requestNote')}</p><details class="detail-disclosure"><summary>${t('photoDetails')}</summary><p>${escape(local(product.photoNote))}</p></details><a class="detail-help" href="how-to-buy.html">${t('how')}</a></section></div>`;
    const stage = $('#gallery-stage');
    function updateImage() {
      const image = product.images[imageIndex];
      const mainImage = $('#gallery-main-image');
      mainImage.src = image.src;
      mainImage.alt = name + ' — ' + local(image.label);
      $('#gallery-full-image').href = image.full;
      $('#gallery-label').textContent = local(image.label);
      $('#gallery-counter').textContent = `${imageIndex + 1} / ${product.images.length}`;
      container.querySelectorAll('[data-image-index]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.imageIndex) === imageIndex)));
    }
    function advanceImage(step) { imageIndex = (imageIndex + step + product.images.length) % product.images.length; updateImage(); }
    $('#gallery-prev').hidden = product.images.length < 2;
    $('#gallery-next').hidden = product.images.length < 2;
    $('#gallery-prev').addEventListener('click', () => advanceImage(-1));
    $('#gallery-next').addEventListener('click', () => advanceImage(1));
    container.querySelectorAll('[data-image-index]').forEach(button => button.addEventListener('click', () => {imageIndex = Number(button.dataset.imageIndex); updateImage();}));
    stage.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {event.preventDefault(); advanceImage(event.key === 'ArrowLeft' ? -1 : 1);}
    });
    let pointerStart = null;
    stage.addEventListener('pointerdown', event => {if (event.pointerType !== 'mouse') pointerStart = {x: event.clientX, y: event.clientY};});
    stage.addEventListener('pointercancel', () => {pointerStart = null;});
    stage.addEventListener('pointerup', event => {
      if (!pointerStart) return;
      const dx = event.clientX - pointerStart.x;
      const dy = event.clientY - pointerStart.y;
      pointerStart = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) advanceImage(dx < 0 ? 1 : -1);
    });
    $('#request-purchase').addEventListener('click', () => openPurchaseRequest(product));
    if (offerEligible(product) && offerAvailable()) {
      const panel = document.createElement('section');
      panel.className = 'underwear-offer detail-offer';
      panel.setAttribute('aria-labelledby', 'detail-offer-title');
      panel.innerHTML = offerPanelMarkup('detail-offer-title');
      container.querySelector('.detail-request-note').insertAdjacentElement('afterend', panel);
      panel.querySelector('[data-choose-combo]').addEventListener('click', () => openComboRequest(product));
    }
    updateImage();
    const related = catalog.filter(item => item.id !== product.id && item.department === product.department)
      .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, 4);
    $('#related-products').innerHTML = related.map(productCard).join('');
    $('#related-section').hidden = related.length === 0;
  }

  function purchaseDialog() {
    let dialog = $('#purchase-request-dialog');
    if (!dialog) {
      dialog = document.createElement('dialog'); dialog.id = 'purchase-request-dialog'; dialog.className = 'purchase-dialog';
      dialog.setAttribute('aria-labelledby', 'request-title');
      dialog.setAttribute('aria-describedby', 'request-note');
      document.body.append(dialog);
      dialog.addEventListener('click', event => {
        const rect = dialog.getBoundingClientRect();
        if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
      });
    }
    return dialog;
  }

  function wireInquiryActions(dialog, subject, isReady = () => true) {
    const field = dialog.querySelector('#request-message');
    const copyButton = dialog.querySelector('#copy-request');
    const status = dialog.querySelector('#copy-status');
    const contactLinks = [];
    const ready = () => isReady() && Boolean(field.value.trim());
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    copyButton.addEventListener('click', async () => {
      if (!ready()) return;
      try { await navigator.clipboard.writeText(field.value); status.textContent = t('copied'); }
      catch (_) {field.focus(); field.select(); status.textContent = t('copyFallback');}
    });
    const addContactLink = (label, destination, external) => {
      const link = document.createElement('a'); link.className = 'button button-outline'; link.textContent = label;
      link.setAttribute('role', 'link');
      if (external) {link.target = '_blank'; link.rel = 'noopener noreferrer';}
      link.addEventListener('click', event => {
        if (!ready()) {event.preventDefault(); return;}
        link.href = destination();
      });
      dialog.querySelector('.dialog-actions').append(link);
      contactLinks.push({link, destination});
    };
    if (purchaseConfig.sellerWhatsApp) addContactLink(t('whatsapp'), () => 'https://wa.me/' + purchaseConfig.sellerWhatsApp.replace(/\D/g, '') + '?text=' + encodeURIComponent(field.value), true);
    if (purchaseConfig.sellerEmail) addContactLink(t('email'), () => 'mailto:' + purchaseConfig.sellerEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(field.value), false);
    const refresh = () => {
      const enabled = ready();
      copyButton.disabled = !enabled;
      contactLinks.forEach(({link, destination}) => {
        link.setAttribute('aria-disabled', String(!enabled));
        link.tabIndex = enabled ? 0 : -1;
        if (enabled) link.href = destination(); else link.removeAttribute('href');
      });
    };
    field.addEventListener('input', () => {status.textContent = ''; refresh();});
    refresh();
    return refresh;
  }

  function openPurchaseRequest(product) {
    const dialog = purchaseDialog();
    dialog.classList.remove('combo-dialog');
    const name = local(product.name);
    const brand = normalize(name).includes(normalize(product.brand)) ? '' : product.brand;
    const item = [brand, name, product.size ? t('size') + ' ' + product.size : '', local(product.color)].filter(Boolean).join(' · ');
    const unitPrice = product.category === 'underwear' && Number.isFinite(product.price)
      ? ` ${language === 'es' ? 'Precio por par' : 'Price per pair'}: ${money(product.price)}.` : '';
    const message = language === 'es'
      ? `Hola, me interesa: ${item}.${unitPrice} ¿Podrían confirmar la disponibilidad${product.confirmShelfLife ? ', la vigencia del producto' : ''}, el precio total y la entrega? Gracias.`
      : `Hello, I’m interested in: ${item}.${unitPrice} Could you confirm availability${product.confirmShelfLife ? ', the product’s shelf life' : ''}, the total price, and delivery? Thank you.`;
    dialog.innerHTML = `<div class="dialog-header"><h2 id="request-title">${t(product.confirmShelfLife ? 'availability' : 'request')}</h2><button type="button" class="dialog-close" aria-label="${t('close')}">${closeIcon}</button></div><p class="dialog-item">${escape(item)}</p><p class="dialog-note" id="request-note">${t('dialogNote')}</p><label for="request-message">${t('requestMessage')}</label><textarea id="request-message" rows="5">${escape(message)}</textarea><div class="dialog-actions"><button class="button button-primary" type="button" id="copy-request">${t('copyRequest')}</button></div><p id="copy-status" class="copy-status" role="status" aria-live="polite"></p>`;
    wireInquiryActions(dialog, t('request') + ': ' + name);
    dialog.showModal();
  }

  function openComboRequest(prefillProduct) {
    if (!offerAvailable()) return;
    const dialog = purchaseDialog();
    dialog.classList.add('combo-dialog');
    const products = offerProducts();
    const productById = new Map(products.map(product => [product.id, product]));
    const optionLabel = product => [local(product.color), t(product.underwearStyle)].filter(Boolean).join(' · ');
    const instruction = language === 'es'
      ? `Elige los ${underwearOffer.quantity} pares para preparar tu solicitud.`
      : `Choose all ${underwearOffer.quantity} pairs to prepare your inquiry.`;
    const choices = Array.from({length: underwearOffer.quantity}, (_, index) => `<div class="combo-choice"><label for="combo-pair-${index}">${t('comboPair')} ${index + 1}</label><select id="combo-pair-${index}" required aria-describedby="combo-selection-help combo-selection-status"><option value="">${t('comboStyle')}</option>${products.map(product => `<option value="${escape(product.id)}"${index === 0 && product.id === prefillProduct?.id ? ' selected' : ''}>${escape(optionLabel(product))}</option>`).join('')}</select></div>`).join('');
    dialog.innerHTML = `<div class="dialog-header"><h2 id="request-title">${t('comboRequest')}</h2><button type="button" class="dialog-close" aria-label="${t('close')}">${closeIcon}</button></div><p class="dialog-item">${escape(offerTitle())}</p><p class="dialog-note" id="request-note">${escape(offerDescription())}</p><fieldset class="combo-selections"><legend class="sr-only">${escape(offerAction())}</legend>${choices}</fieldset><p class="combo-help" id="combo-selection-help">${t('comboSelectionHelp')}</p><p class="combo-selection-status" id="combo-selection-status" role="status" aria-live="polite"></p><label for="request-message">${t('requestMessage')}</label><textarea id="request-message" rows="5" readonly placeholder="${escape(instruction)}"></textarea><p class="combo-availability">${t('comboAvailability')}</p><div class="dialog-actions"><button class="button button-primary" type="button" id="copy-request" disabled>${t('copyRequest')}</button></div><p id="copy-status" class="copy-status" role="status" aria-live="polite"></p>`;
    const selects = [...dialog.querySelectorAll('.combo-choice select')];
    const field = dialog.querySelector('#request-message');
    const selectionStatus = dialog.querySelector('#combo-selection-status');
    let validSelection = false;
    const refreshActions = wireInquiryActions(dialog, t('comboRequest') + ': ' + offerTitle(), () => validSelection);

    function updateSelection() {
      const counts = new Map();
      selects.forEach(select => {if (productById.has(select.value)) counts.set(select.value, (counts.get(select.value) || 0) + 1);});
      const overLimit = products.find(product => (counts.get(product.id) || 0) > product.quantity);
      validSelection = selects.every(select => productById.has(select.value)) && !overLimit;
      selects.forEach(select => {
        const product = productById.get(select.value);
        select.setAttribute('aria-invalid', String(Boolean(product && counts.get(product.id) > product.quantity)));
        [...select.options].forEach(option => {
          const choice = productById.get(option.value);
          // A current choice stays selectable; other rows cannot exceed the available stock.
          option.disabled = Boolean(choice && option.value !== select.value && (counts.get(choice.id) || 0) >= choice.quantity);
        });
      });
      selectionStatus.classList.toggle('is-error', Boolean(overLimit));
      selectionStatus.textContent = overLimit
        ? (language === 'es' ? `Solo hay ${overLimit.quantity} de este estilo: ${optionLabel(overLimit)}. Ajusta tu selección.` : `Only ${overLimit.quantity} of this style ${overLimit.quantity === 1 ? 'is' : 'are'} available: ${optionLabel(overLimit)}. Adjust your selection.`)
        : validSelection ? (language === 'es' ? `Total: ${money(underwearOffer.total)} · Ahorras ${money(offerSaving())}` : `Total: ${money(underwearOffer.total)} · You save ${money(offerSaving())}`) : instruction;
      if (validSelection) {
        const items = [...counts].map(([id, count]) => `${count} × ${local(productById.get(id).name)}`).join('\n');
        field.value = language === 'es'
          ? `Hola, me interesa el combo de ${underwearOffer.quantity} pares Victoria's Secret, todos talla ${underwearOffer.size}:\n${items}\n\nTotal del combo: ${money(underwearOffer.total)} (${money(underwearOffer.total / underwearOffer.quantity)} por par). Ahorro: ${money(offerSaving())} frente a ${money(underwearOffer.quantity * underwearOffer.unitPrice)} por separado. ¿Podrían confirmar disponibilidad, precio final con entrega y cómo continuar? Entiendo que esta solicitud no reserva las prendas. Gracias.`
          : `Hello, I’m interested in the ${underwearOffer.quantity}-pair Victoria's Secret combo, all size ${underwearOffer.size}:\n${items}\n\nCombo total: ${money(underwearOffer.total)} (${money(underwearOffer.total / underwearOffer.quantity)} per pair). Savings: ${money(offerSaving())} compared with ${money(underwearOffer.quantity * underwearOffer.unitPrice)} separately. Could you confirm availability, the final price including delivery, and how to continue? I understand this inquiry does not reserve the items. Thank you.`;
      } else field.value = '';
      dialog.querySelector('#copy-status').textContent = '';
      refreshActions();
    }
    selects.forEach(select => select.addEventListener('change', updateSelection));
    updateSelection();
    dialog.showModal();
    (selects.find(select => !select.value) || selects[0]).focus();
  }

  function translatePage() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(element => {element.textContent = t(element.dataset.i18n);});
    document.querySelectorAll('[data-placeholder]').forEach(element => {element.placeholder = t(element.dataset.placeholder);});
    document.querySelectorAll('[data-aria]').forEach(element => {element.setAttribute('aria-label', t(element.dataset.aria));});
    document.querySelectorAll('[data-alt]').forEach(element => {element.alt = t(element.dataset.alt);});
    $('.brand').setAttribute('aria-label', 'Under the Bow — ' + t('home'));
    $('#language-toggle').textContent = language === 'es' ? 'EN' : 'ES';
    $('#language-toggle').setAttribute('aria-label', language === 'es' ? 'Switch to English' : 'Cambiar a español');
    const titleKey = 'title' + page.charAt(0).toUpperCase() + page.slice(1);
    document.title = t(titleKey) + ' | Under the Bow';
    if (page !== 'product') {
      const description = page === 'home' ? t('heroIntro') : page === 'help' ? t('helpIntro') : t(page + 'Intro');
      $('meta[name="description"]').content = description;
    }
    if (page === 'home') {
      const featured = ['bebe-sequin-top', 'lancome-ribete-rojo', 'pink-vneck-tshirt', 'lancome-color-design'].map(id => catalog.find(item => item.id === id)).filter(Boolean);
      $('#featured-products').innerHTML = featured.map(productCard).join('');
    }
    renderListing();
    renderUnderwearOffer();
    renderProduct();
  }

  $('#site-search').value = query;
  $('#sort')?.addEventListener('change', event => {sort = event.target.value; syncListingURL(); renderListing();});
  $('#clear-filters')?.addEventListener('click', resetListing);
  $('#language-toggle').addEventListener('click', () => {
    language = language === 'es' ? 'en' : 'es';
    try {localStorage.setItem('store-language', language);} catch (_) {}
    translatePage();
  });
  $('#year').textContent = new Date().getFullYear();
  translatePage();
})();
