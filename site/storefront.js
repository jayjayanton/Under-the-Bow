(function () {
  'use strict';

  const catalog = (window.BOW_CATALOG || []).filter(product => !product.hiddenFromCatalog);
  const purchaseConfig = window.BOW_PURCHASE_CONFIG || {};
  const underwearOffers = window.BOW_UNDERWEAR_OFFERS;
  const lipstickOffer = window.BOW_LIPSTICK_OFFER;
  const page = document.body.dataset.page;
  const params = new URLSearchParams(window.location.search);
  const $ = selector => document.querySelector(selector);
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[character]));
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let language = 'es';
  try { if (localStorage.getItem('store-language') === 'en') language = 'en'; } catch (_) {}

  const copy = {
    es: {
      skip: 'Ir al contenido', announcement: 'Trajimos toda la colección de EE. UU. Ya está en Ecuador, empacada y lista para enviar.', searchLabel: 'Buscar productos', searchPlaceholder: 'Busca tu próximo favorito', search: 'Buscar', departments: 'Departamentos', home: 'Inicio', women: 'Mujer', men: 'Hombre', kids: 'Niños', socks: 'Medias', apparel: 'Ropa de mujer', sweaters: 'Suéteres', vests: 'Chalecos', beauty: 'Belleza', shopAll: 'Ver todo', how: 'Cómo comprar',
      footerIntro: 'Moda, belleza y detalles para regalar. Una pequeña selección, elegida con intención.', explore: 'Explora', yourPurchase: 'Tu compra', footerHelp: 'Consulta por la pieza que te gusta. Confirmamos precio y disponibilidad antes del pago.', locationCurrency: 'Quito, Ecuador · Precios en USD', limitedSelection: 'Selección en cantidades limitadas',
      holidayEdit: 'La selección de Navidad', heroLineOne: 'Pequeños detalles.', heroLineTwo: 'Grandes sonrisas.', heroIntro: 'Moda y belleza para sorprender a alguien especial. O para darte ese gusto.', forHer: 'Para ella', forHim: 'Para él', heroFootnote: 'Piezas seleccionadas · Cantidades limitadas', editorialAlt: 'Top rojo de lentejuelas junto a un estuche negro sobre una superficie de piedra',
      findSomething: 'Encuentra algo especial', shopByDepartment: 'A cada quien, su detalle.', viewCollection: 'Ver la colección', womenTileAlt: 'Top peplum Papaya rojo coral', beautyTileAlt: 'Estuche Lancôme negro con ribete rojo', menTileAlt: 'Polo Merona azul marino de rayas y manga corta', womenTileLine: 'Para salir, celebrar y disfrutar', shopWomen: 'Explorar mujer', beautyTileLine: 'Favoritos para regalar', beautyAndMore: 'Belleza y accesorios', shopBeauty: 'Explorar belleza', menTileLine: 'Camisas y polos para cada ocasión', exploreMen: 'Explorar hombre',
      selectedForYou: 'Elegidos para ti', featuredTitle: 'Detalles que hacen ilusión.', viewAll: 'Ver todos', aPersonalTouch: 'Una compra más personal', shoppingNoteTitle: '¿Encontraste tu favorito?', shoppingNoteText: 'Explora los detalles y las fotos, prepara tu solicitud y confirma tu compra con la tienda.',
      breadcrumbs: 'Ruta de navegación', collectionEyebrow: 'La colección Under the Bow', kidsTitle: 'Bebés y niños', kidsIntro: 'Bodys, pijamas y faldas para los más pequeños.', womenTitle: 'Mujer', womenIntro: 'Tops, suéteres, faldas, pantalones y más.', beautyTitle: 'Belleza y accesorios', beautyIntro: 'Mascarillas, estuches, bolsos y accesorios.', shopTitle: 'La colección', shopIntro: 'Toda la colección disponible en Ecuador.',
      catalog: 'Catálogo', filterProducts: 'Filtrar productos', sortBy: 'Ordenar', sortFeatured: 'Selección de la tienda', sortLow: 'Precio: menor a mayor', sortHigh: 'Precio: mayor a menor', sortName: 'Nombre: A–Z', noResults: 'No encontramos esa combinación.', noResultsHelp: 'Prueba con otra marca, producto o talla.', clearFilters: 'Restablecer búsqueda', catalogNote: 'Fotografías originales y algunas vistas de catálogo editadas con IA a partir de los artículos. Revisa las vistas y los detalles en cada producto.', crossWomen: 'Completa el detalle con una pieza de nuestra colección de mujer.', crossBeauty: 'Encuentra más ideas en belleza y accesorios.',
      menTitle: 'Hombre', menIntro: 'Camisas, polos, suéteres, chalecos y pantalones.', allMen: 'Todos', dressshirts: 'Camisas de vestir', polos: 'Polos',
      loadingProduct: 'Cargando producto…', relatedTitle: 'También te puede gustar', helpIntro: 'Una pequeña selección de piezas, con atención a cada detalle.', stepChooseTitle: 'Encuentra tu pieza', stepChooseText: 'Explora las colecciones, revisa las fotografías y consulta la talla, el estado y el precio de cada artículo.', stepRequestTitle: 'Prepara tu solicitud', stepRequestText: 'En la página del producto, elige «Solicitar compra» o «Consultar disponibilidad». Puedes copiar el mensaje para compartirlo con la persona de la tienda que te dio este catálogo.', stepConfirmTitle: 'Confirma con la tienda', stepConfirmText: 'Confirma disponibilidad, precio final y entrega antes de pagar. La tienda coordina contigo el enlace de pago de PayPhone.', beforeYouBuy: 'Antes de comprar', helpNote: 'Preparar o copiar una solicitud no envía un pedido ni reserva una pieza. La mayoría de los artículos tienen una sola unidad; revisa la cantidad indicada en cada producto. Esta web no procesa pagos.',
      all: 'Todas', tshirts: 'Camisetas', tops: 'Tops', bodysuits: 'Bodys para bebé', sleepers: 'Pijamas enterizas', skirts: 'Faldas', trousers: 'Pantalones', swimwear: 'Trajes de baño', bras: 'Brasieres', skincare: 'Mascarillas', underwear: 'Ropa interior', cases: 'Estuches', accessories: 'Accesorios', makeup: 'Maquillaje', lips: 'Labiales y brillos', size: 'Talla', color: 'Color', pricePending: 'Precio por confirmar', photos: 'fotos', result: 'producto', results: 'productos', resultsFor: 'Resultados para', clearSearch: 'Quitar búsqueda',
      request: 'Solicitar compra', availability: 'Consultar disponibilidad', requestNote: 'Confirma precio, disponibilidad y entrega con la tienda. La solicitud no reserva el artículo.', photoDetails: 'Acerca de estas fotografías', previous: 'Foto anterior', next: 'Foto siguiente', enlarge: 'Ampliar foto', gallery: 'Galería del producto', viewPhoto: 'Ver foto', notFound: 'No encontramos esta pieza.', notFoundHelp: 'Puedes seguir explorando la colección disponible.',
      close: 'Cerrar', requestMessage: 'Tu mensaje', copyRequest: 'Copiar solicitud', copied: 'Solicitud copiada. Compártela con la tienda para continuar.', copyFallback: 'Selecciona y copia el mensaje para compartirlo con la tienda.', dialogNote: 'Copia el mensaje y compártelo con la persona de la tienda que te dio este catálogo. Preparar esta solicitud no envía un pedido ni realiza un pago.', whatsapp: 'Enviar por WhatsApp', email: 'Enviar por correo',
      titleHome: 'Moda, belleza y regalos', titleWomen: 'Ropa de mujer', titleMen: 'Ropa de hombre', titleBeauty: 'Belleza y accesorios', titleShop: 'La colección', titleHelp: 'Cómo comprar', titleProduct: 'Detalle del producto',
      titleUnderwear: 'Ropa interior', underwearTitle: 'Ropa interior', underwearIntro: 'Modelos de Victoria’s Secret y PINK en distintas tallas.', plain: 'Lisos', lace: 'Encaje', print: 'Estampados', style: 'estilo', styles: 'estilos', pairAvailable: 'par disponible', pairsAvailable: 'pares disponibles',
      comboRequest: 'Tu combo de ropa interior', comboPair: 'Par', comboStyle: 'Elige un estilo', comboSelectionHelp: 'Puedes repetir un estilo hasta su cantidad disponible.', comboAvailability: 'Disponibilidad y entrega por confirmar. La solicitud no reserva las prendas.'
    },
    en: {
      skip: 'Skip to content', announcement: 'Our entire collection comes from the U.S. Everything is already in Ecuador, packed and ready to ship.', searchLabel: 'Search products', searchPlaceholder: 'Find your next favorite', search: 'Search', departments: 'Departments', home: 'Home', women: 'Women', men: 'Men', kids: 'Kids', socks: 'Socks', apparel: 'Women’s apparel', sweaters: 'Sweaters', vests: 'Vests', beauty: 'Beauty', shopAll: 'Shop all', how: 'How to buy',
      footerIntro: 'Fashion, beauty, and thoughtful gifts. A small selection, chosen with care.', explore: 'Explore', yourPurchase: 'Your purchase', footerHelp: 'Ask about the piece you love. We confirm price and availability before payment.', locationCurrency: 'Quito, Ecuador · Prices in USD', limitedSelection: 'A selection in limited quantities',
      holidayEdit: 'The holiday edit', heroLineOne: 'Little details.', heroLineTwo: 'Lovely surprises.', heroIntro: 'Fashion and beauty for someone special. Including you.', forHer: 'For her', forHim: 'For him', heroFootnote: 'Carefully selected · Limited quantities', editorialAlt: 'Red sequin top beside a black makeup case on a stone surface',
      findSomething: 'Find something special', shopByDepartment: 'A little something for everyone.', viewCollection: 'Shop the collection', womenTileAlt: 'Coral-red Papaya peplum top', beautyTileAlt: 'Black Lancôme makeup case with red trim', menTileAlt: 'Navy striped short-sleeve Merona polo', womenTileLine: 'For going out and celebrating', shopWomen: 'Shop women', beautyTileLine: 'Favorites worth giving', beautyAndMore: 'Beauty & accessories', shopBeauty: 'Shop beauty', menTileLine: 'Shirts and polos for every occasion', exploreMen: 'Shop men',
      selectedForYou: 'Selected for you', featuredTitle: 'Small things. Big smiles.', viewAll: 'View all', aPersonalTouch: 'A more personal purchase', shoppingNoteTitle: 'Found your favorite?', shoppingNoteText: 'Explore the details and photographs, prepare your inquiry, and confirm your purchase with the shop.',
      breadcrumbs: 'Breadcrumb', collectionEyebrow: 'The Under the Bow collection', kidsTitle: 'Babies & kids', kidsIntro: 'Bodysuits, sleepers and skirts for little ones.', womenTitle: 'Women', womenIntro: 'Tops, sweaters, skirts, trousers and more.', beautyTitle: 'Beauty & accessories', beautyIntro: 'Face masks, cases, bags and accessories.', shopTitle: 'The collection', shopIntro: 'Our full collection, ready to ship from Ecuador.',
      catalog: 'Catalog', filterProducts: 'Filter products', sortBy: 'Sort by', sortFeatured: 'Our selection', sortLow: 'Price: low to high', sortHigh: 'Price: high to low', sortName: 'Name: A–Z', noResults: 'No pieces match this combination.', noResultsHelp: 'Try another brand, product, or size.', clearFilters: 'Reset search', catalogNote: 'Original photos and some AI-edited catalog views are based on the actual items. Explore every view and detail on the product pages.', crossWomen: 'Complete your gift with a piece from our women’s collection.', crossBeauty: 'Find more gift ideas in beauty and accessories.',
      menTitle: 'Men', menIntro: 'Shirts, polos, sweaters, vests and trousers.', allMen: 'All', dressshirts: 'Dress shirts', polos: 'Polos',
      loadingProduct: 'Loading product…', relatedTitle: 'You may also like', helpIntro: 'A small selection of pieces, with attention to every detail.', stepChooseTitle: 'Find your piece', stepChooseText: 'Explore the collections, browse the photographs, and check the size, condition, and price of each item.', stepRequestTitle: 'Prepare your inquiry', stepRequestText: 'On the product page, choose “Request to buy” or “Ask about availability.” Copy the message to share it with the person at the shop who gave you this catalog.', stepConfirmTitle: 'Confirm with the shop', stepConfirmText: 'Confirm availability, the final price, and delivery before paying. The shop arranges a PayPhone payment link with you.', beforeYouBuy: 'Before you buy', helpNote: 'Preparing or copying an inquiry does not send an order or reserve a piece. Most items have a single unit; check the quantity shown on each product. This website does not process payments.',
      all: 'All', tshirts: 'T-shirts', tops: 'Tops', bodysuits: 'Baby bodysuits', sleepers: 'Footed sleepers', skirts: 'Skirts', trousers: 'Trousers', swimwear: 'Swimwear', bras: 'Bras', skincare: 'Face masks', underwear: 'Underwear', cases: 'Cases', accessories: 'Accessories', makeup: 'Makeup', lips: 'Lip color & gloss', size: 'Size', color: 'Color', pricePending: 'Price to be confirmed', photos: 'photos', result: 'product', results: 'products', resultsFor: 'Results for', clearSearch: 'Clear search',
      request: 'Request to buy', availability: 'Ask about availability', requestNote: 'Confirm price, availability, and delivery with the shop. An inquiry does not reserve the item.', photoDetails: 'About these photographs', previous: 'Previous photo', next: 'Next photo', enlarge: 'Enlarge photo', gallery: 'Product gallery', viewPhoto: 'View photo', notFound: 'We could not find this piece.', notFoundHelp: 'You can keep exploring the available collection.',
      close: 'Close', requestMessage: 'Your message', copyRequest: 'Copy inquiry', copied: 'Inquiry copied. Share it with the shop to continue.', copyFallback: 'Select and copy the message to share it with the shop.', dialogNote: 'Copy the message and share it with the person at the shop who gave you this catalog. Preparing this inquiry does not send an order or make a payment.', whatsapp: 'Send via WhatsApp', email: 'Send by email',
      titleHome: 'Fashion, beauty & gifts', titleWomen: 'Women’s clothing', titleMen: 'Men’s clothing', titleBeauty: 'Beauty & accessories', titleShop: 'The collection', titleHelp: 'How to buy', titleProduct: 'Product details',
      titleUnderwear: 'Underwear', underwearTitle: 'Underwear', underwearIntro: 'Victoria’s Secret and PINK styles in a range of sizes.', plain: 'Plain', lace: 'Lace trim', print: 'Prints', style: 'style', styles: 'styles', pairAvailable: 'pair available', pairsAvailable: 'pairs available',
      comboRequest: 'Your underwear combo', comboPair: 'Pair', comboStyle: 'Choose a style', comboSelectionHelp: 'You can repeat a style up to the quantity available.', comboAvailability: 'Availability and delivery must be confirmed. An inquiry does not reserve the items.'
    }
  };
  // The skincare preview is informational only. It is deliberately outside BOW_CATALOG and cart stock.
  Object.assign(copy.es, {
  "announcementStock": "Los artículos disponibles ya están en Ecuador, empacados y listos para enviar.",
  "beautyIntro": "Mascarillas, maquillaje y accesorios disponibles. Descubre también nuestra próxima selección de skincare.",
  "skincarePreviewLink": "Ver próximos productos de skincare",
  "skincarePreviewTitle": "Próximamente: cuidado de la piel",
  "skincarePreviewNote": "Selección en evaluación · Precios de venta previstos en USD. Aún sin stock en Ecuador; no se aceptan pedidos ni reservas. Fotografías de catálogo de referencia.",
  "skincareDescription1": "Hidratante facial y crema para el contorno de ojos",
  "skincareDescription2": "Crema hidratante facial",
  "skincareDescription3": "Limpiador, sérum y emulsión hidratante",
  "skincareDescription4": "Hidratante facial ligero",
  "skincareDescription5": "Crema hidratante para rostro y cuerpo",
  "skincareDescription6": "Crema facial hidratante intensiva",
  "skincareDescription7": "Crema hidratante corporal",
  "skincareDescription8": "Crema facial hidratante",
  "skincareDescription9": "Mascarilla facial hidratante nocturna",
  "skincareDescription10": "Exfoliante facial líquido con ácido salicílico"
});
  Object.assign(copy.en, {
  "announcementStock": "Available items are already in Ecuador, packed and ready to ship.",
  "beautyIntro": "Shop face masks, makeup and accessories. Preview our upcoming skincare selection too.",
  "skincarePreviewLink": "Preview upcoming skincare",
  "skincarePreviewTitle": "Coming soon: skincare",
  "skincarePreviewNote": "Selection under consideration · Expected retail prices in USD. Not yet in stock in Ecuador; orders and reservations are not accepted. Reference catalog photographs.",
  "skincareDescription1": "Face moisturizer and eye cream",
  "skincareDescription2": "Daily facial moisturizer",
  "skincareDescription3": "Cleanser, serum and hydrating emulsion",
  "skincareDescription4": "Lightweight facial moisturizer",
  "skincareDescription5": "Face and body moisturizer",
  "skincareDescription6": "Intensive facial moisturizer",
  "skincareDescription7": "Body moisturizer",
  "skincareDescription8": "Hydrating facial cream",
  "skincareDescription9": "Overnight hydrating facial mask",
  "skincareDescription10": "Liquid facial exfoliant with salicylic acid"
});
  // Keep purchase instructions and all cart interactions bilingual.
  Object.assign(copy.es, {
    brandLabel: 'Marca', materialLabel: 'Material', stockLabel: 'Disponibilidad', unconfirmed: 'Por confirmar',
    viewCollage: 'Collage con detalles', viewFront: 'Vista frontal', viewBack: 'Vista posterior', viewSide: 'Vista lateral',
    garmentDetails: 'Detalles de la prenda',
    lipstickBundleDiscount: 'Oferta labiales Lancôme · 3 por US$60',
    priceNegotiable: 'Precio negociable',
    priceFixed: 'Precio fijo · no negociable',
    pricingPolicy: 'Se aceptan ofertas en nuestros artículos. Solo tienen precio fijo la falda 2b bebe de lentejuelas (US$45) y la camisa Club Room (US$50).',
    cart: 'Carrito', openCart: 'Abrir carrito', viewCart: 'Ver carrito', cartTitle: 'Tu carrito',
    addCart: 'Añadir al carrito', inCart: 'En el carrito', chooseShade: 'Elegir tono', shade: 'Tono', chooseMask: 'Elegir mascarilla', maskType: 'Tipo de mascarilla',
    styleLabel: 'Estilo', chooseStyle: 'Elegir estilo', chooseStyleHelp: 'Elige un estilo para añadirlo al carrito o consultar su disponibilidad.',
    chooseMaskHelp: 'Elige una mascarilla para añadirla al carrito o consultar su disponibilidad.',
    chooseShadeHelp: 'Elige un tono para añadirlo al carrito o consultar su disponibilidad.',
    quantity: 'Cantidad', remove: 'Quitar', increase: 'Aumentar cantidad', decrease: 'Reducir cantidad',
    cartEmpty: 'Tu carrito está vacío', cartEmptyHelp: 'Añade tus favoritos para consultar su disponibilidad en un solo mensaje.',
    continueShopping: 'Seguir comprando', subtotal: 'Subtotal de productos',
    beforeDiscount: 'Productos', pendingPrices: 'Hay precios por confirmar; el subtotal incluye solo los precios publicados.',
    cartNote: 'Los precios son negociables, excepto los artículos marcados como precio fijo. Disponibilidad y entrega por confirmar. El carrito no reserva productos ni realiza pagos.',
    messagePreview: 'Ver mensaje preparado', whatsapp: 'Consultar por WhatsApp',
    whatsappCart: 'Consultar carrito por WhatsApp', whatsappItem: 'Consultar artículo por WhatsApp',
    addedCart: 'Añadido al carrito', removedCart: 'Producto eliminado del carrito.',
    maxQuantity: 'Ya tienes la cantidad disponible en tu carrito.', soldOut: 'No disponible',
    quantityUpdated: 'Cantidad actualizada.', inquiryReady: 'Tu consulta está lista. Toca el icono de WhatsApp para abrir el mensaje.', storageUnavailable: 'Tu selección se mantiene mientras permanezcas en esta página.',
    dialogNote: 'El mensaje ya está preparado. Abre WhatsApp, revísalo y pulsa «Enviar» para consultar la disponibilidad con la tienda.',
    request: 'Consultar disponibilidad', copyRequest: 'Copiar mensaje',
    helpIntro: 'Consulta la disponibilidad de uno o varios productos y coordina tu compra con la tienda por WhatsApp.',
    stepChooseTitle: 'Elige tus productos', stepChooseText: 'Explora las colecciones, revisa las fotos, la talla o el tono y añade al carrito los artículos que te interesen.',
    stepCartTitle: 'Revisa tu carrito', stepCartText: 'Reúne varios artículos en una sola consulta, ajusta las cantidades disponibles o elimina productos. También puedes consultar por un solo artículo desde su página. Cada par cuesta US$13. Combina estilos y tallas de ropa interior y paga US$35 por cada tres pares.',
    stepRequestTitle: 'Consulta por WhatsApp', stepRequestText: 'Al preparar una consulta o añadir productos, aparece el icono de WhatsApp en la esquina inferior derecha. Púlsalo para abrir el mensaje preparado, revísalo y toca «Enviar» en WhatsApp.',
    stepConfirmTitle: 'Confirma con la tienda', stepConfirmText: 'Confirma la disponibilidad, el precio final, la entrega y la forma de pago con la tienda antes de pagar. La tienda coordina contigo el enlace de pago de PayPhone.',
    helpNote: 'Añadir productos al carrito o enviar una consulta no reserva artículos ni realiza un pago. La mayoría de las piezas son únicas; revisa la cantidad disponible de cada producto. Esta web no procesa pagos.',
    shoppingNoteText: 'Añade tus favoritos al carrito y consulta su disponibilidad por WhatsApp en un solo mensaje.',
    footerHelp: 'Consulta por uno o varios artículos en WhatsApp. Confirmamos disponibilidad, precio y entrega antes del pago.'
  });
  Object.assign(copy.en, {
    brandLabel: 'Brand', materialLabel: 'Material', stockLabel: 'Availability', unconfirmed: 'To confirm',
    viewCollage: 'Detail collage', viewFront: 'Front view', viewBack: 'Back view', viewSide: 'Side view',
    garmentDetails: 'Garment details',
    lipstickBundleDiscount: 'Lancôme lipstick trio · 3 for US$60',
    priceNegotiable: 'Price negotiable',
    priceFixed: 'Fixed price · not negotiable',
    pricingPolicy: 'We welcome offers on our items. Only the 2b bebe sequin skirt (US$45) and the Club Room dress shirt (US$50) have fixed prices.',
    cart: 'Cart', openCart: 'Open cart', viewCart: 'View cart', cartTitle: 'Your cart',
    addCart: 'Add to cart', inCart: 'In your cart', chooseShade: 'Choose a shade', shade: 'Shade', chooseMask: 'Choose a mask', maskType: 'Mask type',
    styleLabel: 'Style', chooseStyle: 'Choose a style', chooseStyleHelp: 'Choose a style to add it to your cart or ask about availability.',
    chooseMaskHelp: 'Choose a mask to add it to your cart or ask about availability.',
    chooseShadeHelp: 'Choose a shade to add it to your cart or ask about availability.',
    quantity: 'Quantity', remove: 'Remove', increase: 'Increase quantity', decrease: 'Decrease quantity',
    cartEmpty: 'Your cart is empty', cartEmptyHelp: 'Add your favorites to ask about their availability in one message.',
    continueShopping: 'Keep shopping', subtotal: 'Product subtotal',
    beforeDiscount: 'Products', pendingPrices: 'Some prices need confirmation; the subtotal includes only published prices.',
    cartNote: 'Prices are negotiable except for items marked fixed price. Availability and delivery need confirmation. Your cart does not reserve products or take payment.',
    messagePreview: 'View prepared message', whatsapp: 'Ask on WhatsApp',
    whatsappCart: 'Ask about your cart on WhatsApp', whatsappItem: 'Ask about this item on WhatsApp',
    addedCart: 'Added to cart', removedCart: 'Item removed from your cart.',
    maxQuantity: 'Your cart already has the available quantity.', soldOut: 'Unavailable',
    quantityUpdated: 'Quantity updated.', inquiryReady: 'Your inquiry is ready. Tap the WhatsApp icon to open the message.', storageUnavailable: 'Your selection is kept while you stay on this page.',
    dialogNote: 'Your message is ready. Open WhatsApp, review it and tap “Send” to check availability with the shop.',
    request: 'Ask about availability', copyRequest: 'Copy message',
    helpIntro: 'Ask about availability for one or several products and arrange your purchase with the shop on WhatsApp.',
    stepChooseTitle: 'Choose your products', stepChooseText: 'Browse the collections, check the photos, size or shade, and add the items you like to your cart.',
    stepCartTitle: 'Review your cart', stepCartText: 'Ask about several items together, adjust quantities or remove products. You can also ask about a single item from its page. Underwear is US$13 a pair or US$35 for any three. Mix and match styles and sizes.',
    stepRequestTitle: 'Ask on WhatsApp', stepRequestText: 'After you prepare an inquiry or add products, the WhatsApp icon appears in the bottom-right corner. Tap it to open the prepared message, review it and tap “Send” in WhatsApp.',
    stepConfirmTitle: 'Confirm with the shop', stepConfirmText: 'Confirm availability, the final price, delivery and payment with the shop before paying. The shop will arrange a PayPhone payment link with you.',
    helpNote: 'Adding products to the cart or sending an inquiry does not reserve items or make a payment. Most pieces are unique; check each product’s available quantity. This website does not process payments.',
    shoppingNoteText: 'Add your favorites to the cart and ask about their availability on WhatsApp in one message.',
    footerHelp: 'Ask about one or several items on WhatsApp. We confirm availability, price and delivery before payment.'
  });
  const t = key => copy[language][key] || key;
  const local = value => typeof value === 'object' ? (value?.[language] || value?.es || '') : (value || '');
  const variantText = {
    mask: {name: 'maskType', choose: 'chooseMask', help: 'chooseMaskHelp'},
    style: {name: 'styleLabel', choose: 'chooseStyle', help: 'chooseStyleHelp'},
    shade: {name: 'shade', choose: 'chooseShade', help: 'chooseShadeHelp'}
  };
  const variantLabels = product => variantText[product.variantKind] || variantText.shade;
  const productBrandMarkup = product => product.brand?.trim()
    ? `<p class="product-brand">${escape(product.brand)}</p>`
    : '';

  const displayGallery = product => product?.galleryImages || product?.images || [];
  function primaryImageIndex(product, variant) {
    if (product?.galleryImages) return product.galleryVariantIndices?.[variant?.id] ?? product.galleryPrimaryIndex ?? 0;
    const index = variant?.imageIndex;
    return Number.isInteger(index) && product?.images[index] ? index : (product?.primaryImageIndex ?? 0);
  }

  const productURL = product => 'product.html?id=' + encodeURIComponent(product.id);
  const photoIcon = '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true"><rect x="4" y="2" width="12" height="12" rx="1"/><path d="M12 17H2V6"/><path d="m5 11 3-4 3 3 2-2 2 3"/></svg>';
  const chevron = direction => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${direction < 0 ? 'm14 5-7 7 7 7' : 'm10 5 7 7-7 7'}"/></svg>`;
  const closeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
  const bagIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 7h14l1 14H4L5 7Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></svg>';
  const whatsappIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.87 11.87 0 0 0 12.04 0C5.47 0 .12 5.35.12 11.92c0 2.1.55 4.15 1.59 5.96L.02 24l6.26-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.45-8.43ZM12.04 21.82a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.71.97.99-3.61-.24-.37a9.87 9.87 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9a9.83 9.83 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.92 9.9Zm5.44-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.28.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.19 5.07 4.47.71.31 1.27.49 1.71.62.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.18-1.41-.08-.12-.28-.2-.57-.34Z"/></svg>';

  const cartModel = window.BowCartModel.create(catalog, underwearOffers, lipstickOffer);
  const cartStorageKey = 'under-the-bow-cart-v1';
  let cart = [];
  let cartStorageAvailable = true;
  const activityKey = cartStorageKey + '-last-active';
  const idleLimit = 30 * 60 * 1000;
  let lastActivity = Date.now();
  let idleTimer;

  function storedActivity() {
    try { return Number(localStorage.getItem(activityKey)) || 0; }
    catch (_) { return lastActivity; }
  }

  function readCart() {
    try { return cartModel.sanitize(JSON.parse(localStorage.getItem(cartStorageKey) || '[]')); }
    catch (_) { return []; }
  }

  function clearStoredCart() {
    try { localStorage.removeItem(cartStorageKey); } catch (_) {}
  }

  const previousActivity = storedActivity();
  if (previousActivity > 0 && Date.now() - previousActivity < idleLimit) cart = readCart();
  else clearStoredCart();
  let activeInquiry = null;
  let cartNoticeTimer;
  let productVariant = selectedVariantFromURL();
  let productQuantity = 1;

  function selectedVariantFromURL() { return params.get('variant') || ''; }

  const money = amount => 'US$' + Number(amount).toLocaleString('en-US', {maximumFractionDigits: 2});
  const activeUnderwearOffers = new Map();
  for (const offer of cartModel.underwearOffers) {
    const products = catalog.filter(product => cartModel.underwearOfferFor(product)?.id === offer.id &&
      cartModel.resolve({productId: product.id})?.available > 0);
    const available = products.reduce((sum, product) => sum + cartModel.resolve({productId: product.id}).available, 0);
    if (available >= offer.quantity) activeUnderwearOffers.set(offer.id, {offer, products});
  }
  const underwearOfferFor = product => {
    const tier = cartModel.underwearOfferFor(product);
    return tier && activeUnderwearOffers.has(tier.id) && cartModel.resolve({productId: product.id})?.available > 0 ? tier : null;
  };
  const tierName = offer => t(offer.id);
  const tierBadge = offer => bundleLabel(offer);
  const offerSaving = offer => offer.quantity * offer.unitPrice - offer.total;
  const offerTitle = offer => language === 'es' ? `${offer.quantity} pares por ${money(offer.total)}` : `${offer.quantity} pairs for ${money(offer.total)}`;
  const bundleLabel = offer => language === 'es' ? `${offer.quantity} por ${money(offer.total)}` : `${offer.quantity} for ${money(offer.total)}`;
  const offerAction = offer => language === 'es' ? `Elige ${offer.quantity} pares` : `Choose ${offer.quantity} pairs`;
  const offerDescription = offer => language === 'es'
    ? `Cada par cuesta ${money(offer.unitPrice)}. Combina estilos y tallas. Ahorras ${money(offerSaving(offer))} por combo.`
    : `${money(offer.unitPrice)} per pair. Mix any styles and sizes. Save ${money(offerSaving(offer))} per bundle.`;
  const lipstickTarget = lipstickOffer && catalog.find(product => product.id === lipstickOffer.productId);
  const lipstickAvailable = () => Boolean(lipstickTarget && lipstickOffer?.variantIds?.length === 3 &&
    lipstickOffer.variantIds.every(id => cartModel.resolve({productId: lipstickTarget.id, variantId: id})?.available >= 1));
  const lipstickTitle = () => language === 'es' ? '3 labiales Lancôme por ' + money(lipstickOffer.total) : '3 Lancôme lipsticks for ' + money(lipstickOffer.total);
  const lipstickDescription = () => language === 'es'
    ? 'Lleva Debut, Sugared Maple y Visionary juntos. Precio individual: US$25. Ahorras US$15 al elegir los tres tonos diferentes.'
    : 'Get Debut, Sugared Maple and Visionary together. Regularly US$25 each; save US$15 when you select all three different shades.';
  const lipstickPanelMarkup = id => `<div class="offer-copy"><p class="eyebrow">${language === 'es' ? 'Promoción especial' : 'Special offer'}</p><h2 id="${id}">${escape(lipstickTitle())}</h2><p>${escape(lipstickDescription())}</p></div><button class="button button-outline" type="button" data-add-lipstick-trio>${language === 'es' ? 'Añadir los tres al carrito' : 'Add all three to cart'}</button>`;
  function renderLipstickOffer() {
    if (page !== 'beauty') return;
    let panel = $('#lipstick-offer');
    if (!lipstickAvailable()) {panel?.remove();return;}
    if (!panel) {
      panel = document.createElement('section'); panel.id = 'lipstick-offer';
      panel.className = 'underwear-offer'; panel.setAttribute('aria-labelledby', 'lipstick-offer-title');
      $('.collection-intro')?.insertAdjacentElement('afterend', panel);
    }
    panel.innerHTML = lipstickPanelMarkup('lipstick-offer-title');
    panel.querySelector('[data-add-lipstick-trio]').addEventListener('click', addLipstickTrioToCart);
  }
  function renderUnderwearOffer() {
    if (page !== 'underwear') return;
    let panels = $('#underwear-offer');
    if (!activeUnderwearOffers.size) {panels?.remove(); return;}
    if (!panels) {
      panels = document.createElement('div');
      panels.id = 'underwear-offer';
      panels.className = 'underwear-offers';
      $('.collection-intro').insertAdjacentElement('afterend', panels);
      panels.addEventListener('click', event => {
        const button = event.target.closest('[data-choose-combo]');
        if (button) openComboRequest(button.dataset.chooseCombo);
      });
    }
    panels.innerHTML = [...activeUnderwearOffers.values()].map(({offer}) => {
      const id = escape(offer.id);
      return `<section class="underwear-offer" data-offer-tier="${id}" aria-labelledby="offer-${id}-title">
        <div class="offer-copy"><p class="eyebrow">${escape(tierName(offer))}</p><h2 id="offer-${id}-title">${escape(offerTitle(offer))}</h2>
        <p>${escape(offerDescription(offer))}</p></div>
        <button class="button button-outline" type="button" data-choose-combo="${id}" aria-haspopup="dialog" aria-label="${escape(offerAction(offer) + ' · ' + tierName(offer))}">${escape(offerAction(offer))}</button>
      </section>`;
    }).join('');
  }

  // Old shared URLs continue to lead to the corresponding standalone document.
  if (page === 'home' && window.location.hash) {
    const hash = window.location.hash.slice(1);
    const routes = {'womens-clothing': 'women.html', 'mens-clothing': 'men.html', beauty: 'beauty.html', collection: 'shop.html', 'purchase-guide': 'how-to-buy.html'};
    const product = catalog.find(item => item.id === hash);
    const destination = routes[hash] || (product && productURL(product));
    if (destination) { window.location.replace(destination); return; }
  }

  const pricePolicyMarkup = product => `<p class="product-price-policy${product.priceNegotiable === false ? ' is-fixed' : ''}">${escape(t(product.priceNegotiable === false ? 'priceFixed' : 'priceNegotiable'))}</p>`;
  function priceMarkup(product) {
    if (product.price == null) return escape(t('pricePending'));
    const unit = local(product.priceUnit);
    return `US$${Number(product.price).toLocaleString('en-US', {maximumFractionDigits: 2})}${unit ? ` <span class="price-unit">${escape(unit)}</span>` : ''}`;
  }

  function inquiryMessage(lines) {
    return cartModel.message(lines, {language, baseURL: window.location.href});
  }

  function announceCart(message) {
    const status = $('#cart-status');
    if (!status) return;
    clearTimeout(cartNoticeTimer);
    status.textContent = message;
    status.classList.add('is-visible');
    cartNoticeTimer = setTimeout(() => status.classList.remove('is-visible'), 4500);
  }

  function persistCart() {
    try { localStorage.setItem(cartStorageKey, JSON.stringify(cart)); cartStorageAvailable = true; }
    catch (_) { cartStorageAvailable = false; }
  }

  function updateFloatingWhatsApp() {
    const floating = $('#whatsapp-floating');
    if (!floating) return;
    const lines = activeInquiry && activeInquiry.kind !== 'cart' ? activeInquiry.lines : cart;
    const message = activeInquiry?.message || inquiryMessage(lines);
    const url = cartModel.whatsappURL(purchaseConfig.sellerWhatsApp, message);
    floating.hidden = !lines.length || !url || Boolean(document.querySelector('dialog[open]'));
    document.body.classList.toggle('has-whatsapp', lines.length > 0 && Boolean(url));
    if (url) floating.href = url; else floating.removeAttribute('href');
    const isCart = !activeInquiry || activeInquiry.kind === 'cart';
    floating.setAttribute('aria-label', t(isCart ? 'whatsappCart' : 'whatsappItem'));
    floating.querySelector('.whatsapp-floating-label').textContent = t('whatsapp');
    floating.querySelector('.whatsapp-floating-count').textContent = cartModel.summarize(lines).quantity;
  }

  function syncCartControls() {
    const summary = cartModel.summarize(cart);
    if ($('#cart-count')) $('#cart-count').textContent = summary.quantity;
    $('#cart-toggle')?.setAttribute('aria-label', `${t('openCart')} (${summary.quantity})`);
    document.querySelectorAll('[data-add-to-cart]').forEach(button => {
      const resolved = cartModel.resolve({productId: button.dataset.addToCart, variantId: button.dataset.variantId || ''});
      const count = cart.find(line => cartModel.key(line.productId, line.variantId) === resolved?.key)?.quantity || 0;
      const available = resolved?.available || 0;
      button.disabled = !available || count >= available;
      button.textContent = t(!available ? 'soldOut' : count >= available ? 'inCart' : 'addCart');
    });
    updateFloatingWhatsApp();
  }

  function setCart(lines, notice) {
    cart = cartModel.sanitize(lines);
    activeInquiry = {kind: 'cart', lines: cart};
    persistCart();
    syncCartControls();
    syncProductSelection();
    if ($('#cart-dialog')?.open) renderCartDialog();
    if (notice) announceCart(notice + (cartStorageAvailable ? '' : ' ' + t('storageUnavailable')));
  }

  function addToCart(productId, variantId = '', quantity = 1) {
    const before = cartModel.summarize(cart).quantity;
    const next = cartModel.add(cart, productId, variantId, quantity);
    const added = cartModel.summarize(next).quantity - before;
    setCart(next, added ? `${t('addedCart')} · ${added}` : t('maxQuantity'));
  }

  function addLipstickTrioToCart() {
    if (!lipstickAvailable()) return;
    const before = cartModel.summarize(cart).quantity;
    let next = cart;
    lipstickOffer.variantIds.forEach(variantId => {next = cartModel.add(next, lipstickOffer.productId, variantId, 1);});
    const after = cartModel.summarize(next);
    if (after.lipstickBundles !== 1) return;
    setCart(next, after.quantity > before ? t('addedCart') + ' · ' + (after.quantity - before) : t('inCart'));
    openCart();
  }

  function setActiveInquiry(lines, kind = 'single', message = '') {
    activeInquiry = {kind, lines: cartModel.sanitize(lines), message};
    updateFloatingWhatsApp();
  }

  function renderCartDialog() {
    const dialog = $('#cart-dialog');
    if (!dialog) return;
    const focused = document.activeElement;
    const focusKey = dialog.contains(focused) ? focused.dataset.cartKey : null;
    const focusAction = dialog.contains(focused) ? focused.dataset.cartAction : null;
    const oldRows = [...dialog.querySelectorAll('[data-cart-row-key]')];
    const focusedRowIndex = oldRows.findIndex(row => row.dataset.cartRowKey === focusKey);
    const contentScroll = dialog.querySelector('.cart-content')?.scrollTop || 0;
    const dialogScroll = dialog.scrollTop;

    // Keep action links, buttons and quantity inputs mounted while an input blurs.
    // Replacing the dialog here would detach a pending click's original target.
    if (!dialog.querySelector('.cart-header')) {
      dialog.innerHTML = `<div class="cart-header"><div><p class="eyebrow">Under the Bow</p><h2 id="cart-title"></h2></div><button type="button" class="dialog-close">${closeIcon}</button></div><div class="cart-content"><ul class="cart-items"></ul><details class="cart-message"><summary></summary><label class="sr-only" for="cart-message-text"></label><textarea id="cart-message-text" rows="7" readonly></textarea></details><div class="cart-empty">${bagIcon}<h3></h3><p></p><a class="button button-primary" href="shop.html"></a></div></div><div class="cart-footer"><div class="cart-totals"><div class="cart-total-row" data-cart-regular><span></span><span></span></div><div class="cart-underwear-discounts" hidden></div><div class="cart-total-row cart-lipstick-discount"><span></span><span></span></div><div class="cart-total-row cart-subtotal"><span></span><strong></strong></div></div><p class="cart-fine-print" data-cart-pending></p><p class="cart-fine-print" data-cart-note></p><a id="cart-whatsapp" class="button button-whatsapp" target="_blank" rel="noopener noreferrer">${whatsappIcon}<span></span></a><button type="button" id="cart-copy-message" class="button button-primary"></button><button type="button" class="cart-continue"></button></div>`;
      dialog.addEventListener('click', async event => {
        const button = event.target.closest('button');
        if (!button || !dialog.contains(button) || button.disabled) return;
        if (button.matches('.dialog-close, .cart-continue')) { dialog.close(); return; }
        if (button.id === 'cart-copy-message') {
          dialog.querySelector('.cart-message').open = true;
          const message = inquiryMessage(cart);
          try { await navigator.clipboard.writeText(message); announceCart(t('copied')); }
          catch (_) { dialog.querySelector('#cart-message-text').focus(); dialog.querySelector('#cart-message-text').select(); }
          return;
        }
        const action = button.dataset.cartAction;
        const key = button.dataset.cartKey;
        const line = cartModel.summarize(cart).lines.find(item => item.key === key);
        if (!line) return;
        if (action === 'remove') setCart(cartModel.remove(cart, key), t('removedCart'));
        else if (action === 'increase' || action === 'decrease') {
          setCart(cartModel.setQuantity(cart, key, line.quantity + (action === 'increase' ? 1 : -1)), t('quantityUpdated'));
        }
      });
      const updateQuantity = event => {
        const input = event.target.closest('input[data-cart-action="quantity"]');
        if (!input || !dialog.contains(input)) return;
        const line = cartModel.summarize(cart).lines.find(item => item.key === input.dataset.cartKey);
        if (!line) return;
        const value = input.valueAsNumber;
        if (!Number.isInteger(value) || value < 1) {
          // Clearing the field is a normal intermediate editing state.
          if (event.type !== 'input') input.value = line.quantity;
          return;
        }
        const quantity = Math.min(value, line.available);
        if (quantity === line.quantity) {
          if (value !== quantity || event.type !== 'input') input.value = quantity;
          return;
        }
        setCart(cartModel.setQuantity(cart, input.dataset.cartKey, quantity), t('quantityUpdated'));
      };
      dialog.addEventListener('input', updateQuantity);
      dialog.addEventListener('change', updateQuantity);
      dialog.addEventListener('focusout', updateQuantity);
    }

    const summary = cartModel.summarize(cart);
    const message = inquiryMessage(cart);
    const whatsappURL = cartModel.whatsappURL(purchaseConfig.sellerWhatsApp, message);
    const list = dialog.querySelector('.cart-items');
    const rows = new Map([...list.children].map(row => [row.dataset.cartRowKey, row]));
    const currentKeys = new Set(summary.lines.map(line => line.key));
    rows.forEach((row, key) => { if (!currentKeys.has(key)) row.remove(); });
    summary.lines.forEach((line, index) => {
      const {product, variant, key, quantity, available} = line;
      const name = local(product.name);
      const itemLabel = name + (variant ? ' · ' + local(variant.name) : '');
      const metadata = [product.size ? `${t('size')} ${displaySize(product)}` : '', local(product.color), variant ? `${t(variantLabels(product).name)}: ${local(variant.name)}` : ''].filter(Boolean).join(' · ');
      const href = productURL(product) + (variant ? '&variant=' + encodeURIComponent(variant.id) : '');
      const linePrice = line.unitPrice == null ? t('pricePending') : `${money(line.unitPrice)} × ${quantity} = ${money(line.lineSubtotal)}`;
      let row = rows.get(key);
      if (!row) {
        row = document.createElement('li'); row.className = 'cart-item'; row.dataset.cartRowKey = key;
        row.innerHTML = '<a class="cart-item-photo" tabindex="-1" aria-hidden="true"><img class="cart-item-image" alt="" width="80" height="100"></a><div class="cart-item-info"><a class="cart-item-name"></a><p class="cart-item-meta"></p><p class="cart-item-price"></p><div class="cart-item-controls"><div class="cart-quantity"><button type="button" data-cart-action="decrease">−</button><label class="sr-only"></label><input type="number" inputmode="numeric" min="1" step="1" data-cart-action="quantity"><button type="button" data-cart-action="increase">+</button></div><button type="button" class="cart-remove" data-cart-action="remove"></button></div></div>';
      }
      row.querySelectorAll('a').forEach(link => { link.href = href; });
      const image = row.querySelector('.cart-item-image');
      const photo = displayGallery(product)[primaryImageIndex(product, variant)].src;
      if (image.getAttribute('src') !== photo) image.src = photo;
      row.querySelector('.cart-item-name').textContent = name;
      row.querySelector('.cart-item-meta').textContent = metadata;
      row.querySelector('.cart-item-meta').hidden = !metadata;
      row.querySelector('.cart-item-price').textContent = linePrice;
      const input = row.querySelector('input');
      input.id = 'quantity-' + key; input.max = available;
      // Leave an unchanged input value alone so its caret and editing state survive.
      if (input.valueAsNumber !== quantity) input.value = quantity;
      const label = row.querySelector('label');
      label.htmlFor = input.id; label.textContent = t('quantity') + ': ' + itemLabel;
      row.querySelectorAll('[data-cart-action]').forEach(control => {
        control.dataset.cartKey = key;
        if (control.tagName === 'BUTTON') control.setAttribute('aria-label', t(control.dataset.cartAction) + ': ' + itemLabel);
      });
      row.querySelector('[data-cart-action="decrease"]').disabled = quantity <= 1;
      row.querySelector('[data-cart-action="increase"]').disabled = quantity >= available;
      row.querySelector('.cart-remove').textContent = t('remove');
      if (list.children[index] !== row) list.insertBefore(row, list.children[index] || null);
    });

    const setText = (selector, value) => { dialog.querySelector(selector).textContent = value; };
    setText('#cart-title', `${t('cartTitle')} (${summary.quantity})`);
    dialog.querySelector('.dialog-close').setAttribute('aria-label', t('close'));
    list.hidden = !summary.quantity;
    dialog.querySelector('.cart-message').hidden = !summary.quantity;
    setText('.cart-message summary', t('messagePreview'));
    setText('.cart-message label', t('requestMessage'));
    const messageField = dialog.querySelector('#cart-message-text');
    if (messageField.value !== message) messageField.value = message;
    dialog.querySelector('.cart-empty').hidden = Boolean(summary.quantity);
    setText('.cart-empty h3', t('cartEmpty')); setText('.cart-empty p', t('cartEmptyHelp'));
    setText('.cart-empty a', t('viewCollection'));
    dialog.querySelector('.cart-totals').hidden = !summary.quantity;
    dialog.querySelector('[data-cart-regular]').hidden = !summary.discount;
    const discounts = dialog.querySelector('.cart-underwear-discounts');
    discounts.hidden = !summary.underwearBundles.length;
    discounts.innerHTML = summary.underwearBundles.map(tier =>
      `<div class="cart-total-row cart-discount" data-offer-tier="${escape(tier.id)}"><span>${escape(tierName(tier))} · ${tier.bundles} × ${escape(bundleLabel(tier))}</span><span>−${money(tier.discount)}</span></div>`
    ).join('');
    dialog.querySelector('.cart-lipstick-discount').hidden = !summary.lipstickDiscount;
    setText('[data-cart-regular] > :first-child', t('beforeDiscount'));
    setText('[data-cart-regular] > :last-child', money(summary.regularSubtotal));
    setText('.cart-lipstick-discount > :first-child', t('lipstickBundleDiscount'));
    setText('.cart-lipstick-discount > :last-child', '−' + money(summary.lipstickDiscount));
    setText('.cart-subtotal > span', t('subtotal'));
    setText('.cart-subtotal > strong', summary.lines.length && summary.unknownPriceCount === summary.lines.length ? t('pricePending') : money(summary.subtotal));
    dialog.querySelector('[data-cart-pending]').hidden = !summary.unknownPriceCount;
    setText('[data-cart-pending]', t('pendingPrices'));
    dialog.querySelector('[data-cart-note]').hidden = !summary.quantity;
    setText('[data-cart-note]', t('cartNote'));
    const whatsapp = dialog.querySelector('#cart-whatsapp');
    whatsapp.hidden = !summary.quantity || !whatsappURL;
    if (whatsappURL) whatsapp.href = whatsappURL; else whatsapp.removeAttribute('href');
    setText('#cart-whatsapp span', t('whatsapp'));
    dialog.querySelector('#cart-copy-message').hidden = !summary.quantity || Boolean(whatsappURL);
    setText('#cart-copy-message', t('copyRequest'));
    setText('.cart-continue', t('continueShopping'));

    if (focusAction && (!focused.isConnected || focused.disabled)) {
      const row = [...list.children].find(item => item.dataset.cartRowKey === focusKey) || list.children[Math.min(focusedRowIndex, list.children.length - 1)];
      const sameAction = row?.querySelector(`[data-cart-action="${focusAction}"]`);
      const target = sameAction && !sameAction.disabled ? sameAction : row?.querySelector('input');
      (target || dialog.querySelector('.dialog-close')).focus({preventScroll: true});
    }
    dialog.querySelector('.cart-content').scrollTop = contentScroll;
    dialog.scrollTop = dialogScroll;
  }

  function openCart() {
    const dialog = $('#cart-dialog');
    activeInquiry = {kind: 'cart', lines: cart};
    renderCartDialog();
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('.dialog-close').focus();
    updateFloatingWhatsApp();
  }

  function initializeCart() {
    const dialog = document.createElement('dialog');
    dialog.id = 'cart-dialog'; dialog.className = 'cart-dialog';
    dialog.setAttribute('aria-labelledby', 'cart-title');
    dialog.addEventListener('close', updateFloatingWhatsApp);
    dialog.addEventListener('click', event => {
      const rect = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
    });
    const floating = document.createElement('a');
    floating.id = 'whatsapp-floating'; floating.className = 'whatsapp-floating'; floating.hidden = true;
    floating.target = '_blank'; floating.rel = 'noopener noreferrer';
    floating.innerHTML = `${whatsappIcon}<span class="whatsapp-floating-label"></span><span class="whatsapp-floating-count" aria-hidden="true"></span>`;
    const status = document.createElement('div');
    status.id = 'cart-status'; status.className = 'cart-status'; status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
    document.body.append(dialog, floating, status);
    $('#cart-toggle')?.addEventListener('click', openCart);
    document.querySelectorAll('[data-open-cart]').forEach(button => button.addEventListener('click', openCart));
    document.addEventListener('click', event => {
      const button = event.target.closest('[data-add-to-cart]');
      if (button && !button.disabled) addToCart(button.dataset.addToCart, button.dataset.variantId || '');
    });
    function refreshCart() {
      syncCartControls();
      syncProductSelection();
      if (dialog.open) renderCartDialog();
    }

    function checkIdle() {
      const deadline = Math.max(lastActivity, storedActivity()) + idleLimit;
      clearTimeout(idleTimer);
      if (Date.now() < deadline) {
        idleTimer = setTimeout(checkIdle, deadline - Date.now());
        return;
      }
      idleTimer = undefined;
      clearStoredCart();
      cart = [];
      activeInquiry = null;
      productQuantity = 1;
      document.querySelectorAll('dialog[open]').forEach(openDialog => openDialog.close());
      refreshCart();
    }

    function recordActivity() {
      if (document.hidden) return;
      const now = Date.now();
      if (now - lastActivity >= idleLimit) checkIdle();
      lastActivity = now;
      try { localStorage.setItem(activityKey, String(now)); } catch (_) {}
      if (!idleTimer) idleTimer = setTimeout(checkIdle, idleLimit);
    }

    function resumeVisit() {
      if (document.hidden) return;
      checkIdle();
      if (cartStorageAvailable) cart = readCart();
      recordActivity();
      refreshCart();
    }

    ['pointerdown', 'keydown', 'click', 'touchmove', 'wheel'].forEach(type => {
      document.addEventListener(type, recordActivity, {capture: true, passive: true});
    });
    document.addEventListener('visibilitychange', resumeVisit);
    window.addEventListener('pageshow', resumeVisit);
    recordActivity();
    window.addEventListener('storage', event => {
      if (event.key !== cartStorageKey && event.key !== null) return;
      cart = readCart();
      activeInquiry = {kind: 'cart', lines: cart};
      syncCartControls(); syncProductSelection();
      if (dialog.open) renderCartDialog();
    });
  }

  // Individual product views and detail photographs are the visible gallery.
  const gallerySize = product => displayGallery(product).length;
  const displaySize = product => local(product.sizeDisplay) || product.size;
  function productCard(product) {
    const name = local(product.name);
    const underwear = product.category === 'underwear';
    const tier = underwear ? underwearOfferFor(product) : null;
    const previewImage = displayGallery(product)[primaryImageIndex(product)];
    const photoCount = gallerySize(product);
    const metadata = [product.size ? t('size') + ' ' + displaySize(product) : '', local(product.color)].filter(Boolean).join(' · ');
    const cartAction = product.variants?.length
      ? `<a class="button button-outline cart-add" href="${productURL(product)}">${t(variantLabels(product).choose)}</a>`
      : `<button class="button button-outline cart-add" type="button" data-add-to-cart="${escape(product.id)}">${t('addCart')}</button>`;
    if (underwear && (page === 'underwear' || document.body.classList.contains('underwear-product'))) {
      const offer = tier ? `<a class="underwear-card-offer" data-offer-tier="${escape(tier.id)}" href="${productURL(product)}#underwear-bundle">${escape(bundleLabel(tier))}</a>` : '';
      return `<article class="product-card underwear-card" data-product-id="${escape(product.id)}">
        <a class="product-image" href="${productURL(product)}" aria-label="${escape(name)}"><img src="${escape(previewImage.src)}" alt="${escape(name)}" loading="lazy" decoding="async" width="640" height="480"><span class="image-count" aria-label="${photoCount} ${t('photos')}">${photoIcon}${photoCount}</span></a>
        <div class="product-info">${productBrandMarkup(product)}<h3><a href="${productURL(product)}">${escape(name)}</a></h3><p class="product-meta">${escape(metadata)}</p>
        <div class="underwear-card-price"><p class="product-price">${priceMarkup(product)}</p>${offer}</div>
        ${pricePolicyMarkup(product)}<p class="product-stock">${escape(local(product.stock))}</p><div class="product-card-actions">${cartAction}</div></div>
      </article>`;
    }
    return `<article class="product-card" data-product-id="${escape(product.id)}"><a class="product-image" href="${productURL(product)}" aria-label="${escape(name)}"><img src="${escape(previewImage.src)}" alt="${escape(name)}" loading="lazy" decoding="async" width="640" height="800"><span class="image-count" aria-label="${photoCount} ${t('photos')}">${photoIcon}${photoCount}</span></a><div class="product-info">${productBrandMarkup(product)}<h3><a href="${productURL(product)}">${escape(name)}</a></h3>${metadata ? `<p class="product-meta">${escape(metadata)}</p>` : ''}<p class="product-price${product.price == null ? ' is-pending' : ''}">${priceMarkup(product)}</p>${pricePolicyMarkup(product)}${tier ? `<a class="product-offer" data-offer-tier="${escape(tier.id)}" href="${productURL(product)}#underwear-bundle">${escape(offerTitle(tier))}</a>` : ''}${product.id === lipstickOffer?.productId && lipstickAvailable() ? `<a class="product-offer" href="${productURL(product)}">${escape(lipstickTitle())} · ${language === 'es' ? 'Ahorra US$15' : 'Save US$15'}</a>` : ''}<p class="product-stock">${escape(local(product.stock))}</p><div class="product-card-actions">${cartAction}</div></div></article>`;
  }

  let category = params.get('category') || 'all';
  let sort = ['featured', 'price-asc', 'price-desc', 'name'].includes(params.get('sort')) ? params.get('sort') : 'featured';
  let query = params.get('q') || '';
  const categoryKeys = page === 'underwear' ? ['all', ...activeUnderwearOffers.keys(), 'plain', 'lace', 'print'] : page === 'women' ? ['all', 'tshirts', 'tops', 'sweaters', 'skirts', 'trousers', 'swimwear', 'bras', 'underwear', 'socks'] : page === 'men' ? ['all', 'dressshirts', 'polos', 'trousers', 'sweaters', 'vests'] : page === 'kids' ? ['all', 'bodysuits', 'sleepers', 'skirts'] : page === 'beauty' ? ['all', ...new Set(catalog.filter(product => product.department === 'beauty').map(product => product.category))] : ['all', 'women', 'men', 'kids', 'beauty'];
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
    const variantNames = (product.variants || []).flatMap(variant => [variant.name.es, variant.name.en]);
    const searchable = normalize([...variantNames, product.brand, product.name.es, product.name.en, product.size, product.color.es, product.color.en, product.description.es, product.description.en, product.category, copy.es[product.category], copy.en[product.category], product.underwearStyle, copy.es[product.underwearStyle], copy.en[product.underwearStyle]].join(' '));
    const tokens = searchable.split(/[^a-z0-9]+/).filter(Boolean);
    return normalize(query.trim()).split(/\s+/).filter(Boolean).every(term => term.length <= 2 ? tokens.includes(term) : searchable.includes(term));
  }

  function renderListing() {
    if (!$('#product-grid')) return;
    const filters = $('#category-filters');
    filters.innerHTML = categoryKeys.map(key => `<button type="button" data-category="${key}" aria-pressed="${key === category}">${escape(t(key === 'all' && page === 'men' ? 'allMen' : key))}</button>`).join('');
    filters.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
      category = button.dataset.category;
      syncListingURL(); renderListing();
      $(`#category-filters [data-category="${category}"]`).focus({preventScroll: true});
    }));
    let products = catalog.filter(product =>
      (page === 'shop' || (page === 'underwear' ? product.category === 'underwear' : product.department === page)) &&
      (category === 'all' || (page === 'underwear' ? product.underwearStyle === category || cartModel.underwearOfferFor(product)?.id === category : product.category === category || product.department === category)) &&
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
      ? `${products.length} ${t(products.length === 1 ? 'style' : 'styles')} · ${pairCount} ${t(pairCount === 1 ? 'pairAvailable' : 'pairsAvailable')}`
      : `${products.length} ${t(products.length === 1 ? 'result' : 'results')}`;
    $('#empty-results').hidden = products.length !== 0;
    const summary = $('#search-summary');
    summary.hidden = !query.trim();
    summary.innerHTML = query.trim() ? `<span>${escape(t('resultsFor'))} <strong>“${escape(query.trim())}”</strong></span><button type="button">${escape(t('clearSearch'))}</button>` : '';
    summary.querySelector('button')?.addEventListener('click', () => {
      query = ''; $('#site-search').value = ''; syncListingURL(); renderListing();
      $('#site-search').focus();
    });
    syncCartControls();
  }

  const selectedProduct = catalog.find(product => product.id === params.get('id'));
  let imageIndex = primaryImageIndex(selectedProduct, selectedProduct?.variants?.find(variant => variant.id === productVariant));

  function productSelectionMarkup(product) {
    const variants = product.variants || [];
    const labels = variantLabels(product);
    if (variants.length && !variants.some(variant => variant.id === productVariant)) productVariant = '';
    const quantityControl = product.category === 'underwear'
      ? `<div class="cart-quantity underwear-quantity" role="group" aria-label="${t('quantity')}"><button type="button" class="quantity-step" data-quantity-step="-1" aria-label="${t('decrease')}">−</button><output id="product-quantity" aria-label="${t('quantity')}">1</output><button type="button" class="quantity-step" data-quantity-step="1" aria-label="${t('increase')}">+</button></div>`
      : `<div class="quantity-control"><label for="product-quantity">${t('quantity')}</label><select id="product-quantity"><option value="1">1</option></select></div>`;
    return `<div class="detail-purchase-options">${variants.length ? `<div class="variant-control"><label for="product-variant">${t(labels.name)}</label><select id="product-variant" required aria-describedby="product-selection-hint"><option value="">${t(labels.choose)}</option>${variants.map(variant => {
      const available = cartModel.resolve({productId: product.id, variantId: variant.id})?.available || 0;
      return `<option value="${escape(variant.id)}"${productVariant === variant.id ? ' selected' : ''}${!available ? ' disabled' : ''}>${escape(local(variant.name))}${!available ? ' — ' + t('soldOut') : ''}</option>`;
    }).join('')}</select></div>` : ''}${quantityControl}</div><p id="product-selection-hint" class="selection-hint" role="status"${variants.length && !productVariant ? '' : ' hidden'}>${t(labels.help)}</p>`;
  }

  function syncProductSelection() {
    const addButton = $('#detail-add-cart');
    if (!addButton || !selectedProduct) return;
    const resolved = cartModel.resolve({productId: selectedProduct.id, variantId: productVariant});
    const available = resolved?.available || 0;
    const inCart = cart.find(line => cartModel.key(line.productId, line.variantId) === resolved?.key)?.quantity || 0;
    productQuantity = Math.min(Math.max(1, productQuantity), Math.max(1, available));
    const quantityControl = $('#product-quantity');
    const isUnderwear = selectedProduct.category === 'underwear';
    if (isUnderwear) {
      quantityControl.value = available ? productQuantity : 0;
      $('[data-quantity-step="-1"]').disabled = !available || productQuantity <= 1;
      $('[data-quantity-step="1"]').disabled = productQuantity >= available;
    } else {
      quantityControl.innerHTML = Array.from({length: Math.max(1, available)}, (_, index) => `<option value="${index + 1}"${index + 1 === productQuantity ? ' selected' : ''}>${index + 1}</option>`).join('');
      quantityControl.disabled = available <= 1;
    }
    const remaining = available - inCart;
    const exceedsRemaining = isUnderwear && remaining > 0 && productQuantity > remaining;
    addButton.disabled = !remaining || exceedsRemaining;
    const label = addButton.querySelector('span') || addButton;
    label.textContent = exceedsRemaining
      ? (language === 'es' ? `Puedes agregar hasta ${remaining}` : `You can add up to ${remaining}`)
      : t(!resolved && selectedProduct.variants?.length ? 'addCart' : !available ? 'soldOut' : !remaining ? 'inCart' : 'addCart');
    const inquiry = $('#request-purchase');
    if (inquiry.tagName === 'A') {
      const lines = cartModel.add([], selectedProduct.id, productVariant, productQuantity);
      const href = cartModel.whatsappURL(purchaseConfig.sellerWhatsApp, inquiryMessage(lines));
      if (href) inquiry.href = href;
      else inquiry.removeAttribute('href');
      inquiry.setAttribute('aria-disabled', String(!href));
    } else {
      inquiry.disabled = !available;
    }
    $('#product-selection-hint').hidden = !selectedProduct.variants?.length || Boolean(resolved);
  }

  function underwearInfo(product, breadcrumb) {
    const factIcons = {
      brand: '<path d="M4 4h7l9 9-7 7-9-9Z"/><circle cx="8" cy="8" r="1.2"/>',
      size: '<path d="m8 3-5 3 2 5 3-1v10h8V10l3 1 2-5-5-3a4 4 0 0 1-8 0Z"/>',
      material: '<path d="m3 8 9-5 9 5-9 5Zm0 4 9 5 9-5M3 16l9 5 9-5"/>',
      cut: '<path d="M3 7h18v3c-4 0-6 3-7 7h-4c-1-4-3-7-7-7Z"/>',
      color: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16" />',
      stock: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'
    };
    const facts = [
      ['brand', 'brandLabel', product.brand],
      ['size', 'size', displaySize(product) || t('unconfirmed')],
      ['material', 'materialLabel', local(product.material) || t('unconfirmed')],
      ['cut', 'styleLabel', local(product.cut) || (product.underwearStyle && t(product.underwearStyle))],
      ['color', 'color', local(product.color)],
      ['stock', 'stockLabel', local(product.stock)]
    ];
    const factsMarkup = facts.filter(([, , value]) => value).map(([icon, label, value]) =>
      `<div><dt><span class="fact-icon fact-${icon}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${factIcons[icon]}</svg></span>${t(label)}</dt><dd>${escape(value)}</dd></div>`
    ).join('');
    const tier = underwearOfferFor(product);
    const offer = tier
      ? `<button type="button" id="underwear-bundle" class="underwear-bundle" data-offer-tier="${escape(tier.id)}" data-choose-combo="${escape(tier.id)}" aria-haspopup="dialog" aria-label="${escape(tierName(tier) + ' · ' + offerTitle(tier))}">${escape(tierBadge(tier))}</button>` : '';
    const inquiry = cartModel.whatsappURL(purchaseConfig.sellerWhatsApp, 'inquiry')
      ? `<a class="button button-outline detail-inquiry" id="request-purchase" target="_blank" rel="noopener noreferrer">${whatsappIcon}<span>${t('whatsapp')}</span></a>`
      : `<button type="button" class="button button-outline detail-inquiry" id="request-purchase">${t('availability')}</button>`;
    return `<section class="detail-info" aria-labelledby="product-name">${breadcrumb}
      <h1 id="product-name">${escape(local(product.name))}</h1>
      <div class="underwear-price-row"><p class="detail-price">${priceMarkup(product)}</p>${offer}</div>
      ${pricePolicyMarkup(product)}
      <dl class="underwear-facts">${factsMarkup}</dl>
      <div class="underwear-purchase">${productSelectionMarkup(product)}<div class="detail-actions">
        <button class="button button-primary" id="detail-add-cart" type="button">${bagIcon}<span>${t('addCart')}</span></button>${inquiry}</div></div>
      <p class="detail-request-note">${t('requestNote')}</p></section>`;
  }

  function productGallery(product, views) {
    const image = views[imageIndex];
    const hasControls = views.length > 1;
    const thumbnails = views.map((view, index) =>
      `<button type="button" class="gallery-thumbnail" data-image-index="${index}" aria-pressed="${index === imageIndex}" aria-label="${escape(t('viewPhoto') + ': ' + local(view.label))}">
        <img src="${escape(view.src)}" alt="" loading="lazy" width="72" height="78"></button>`
    ).join('');
    return `<section class="product-gallery" aria-label="${t('gallery')}">
      <div class="gallery-stage" id="gallery-stage"${hasControls ? ` tabindex="0" aria-label="${t('gallery')}"` : ''}>
        <img id="gallery-main-image" class="gallery-main-image" src="${escape(image.src)}" alt="${escape(local(product.name) + ' — ' + local(image.label))}" width="800" height="850">
        ${hasControls ? `<button type="button" class="gallery-button prev" id="gallery-prev" aria-label="${t('previous')}">${chevron(-1)}</button>
        <button type="button" class="gallery-button next" id="gallery-next" aria-label="${t('next')}">${chevron(1)}</button>
        <span id="gallery-counter" class="gallery-counter" role="status" aria-live="polite"></span>` : ''}
      </div>
      ${hasControls ? `<div class="gallery-thumbnails" role="group" aria-label="${t('photos')}">${thumbnails}</div>` : ''}
      <div class="gallery-caption"><span id="gallery-label"></span><a id="gallery-full-image" href="${escape(image.full)}" target="_blank" rel="noopener noreferrer">${t('enlarge')}</a></div>
    </section>`;
  }

  function photoBoard(product, views) {
    if (views.length === 1) return '';
    const underwear = product.category === 'underwear';
    const tiles = views.map((image, index) => {
      const label = local(image.label);
      return `<button type="button" class="product-view${underwear ? ' underwear-view' : ''}" data-image-index="${index}" aria-pressed="${index === imageIndex}">
        <img src="${escape(image.src)}" alt="" loading="lazy" decoding="async" width="360" height="260"><span>${index + 1}. ${escape(label)}</span></button>`;
    });
    return `<section class="product-views${underwear ? ' underwear-views' : ''}" aria-label="${t('photos')}">
      <div class="product-view-grid${underwear ? ' underwear-view-grid' : ''}">${tiles.join('')}</div></section>`;
  }

  function photoDetails(product) {
    const evidence = product.galleryEvidence || product.images.slice(product.galleryViewCount ?? product.images.length);
    const links = evidence.map(image => `<li><a href="${escape(image.full)}" target="_blank" rel="noopener noreferrer">${escape(local(image.label))}</a></li>`).join('');
    return `<details class="detail-disclosure"><summary>${t('photoDetails')}</summary><p>${escape(local(product.photoNote))}</p>
      ${links ? `<ul class="photo-sources">${links}</ul>` : ''}</details>`;
  }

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
    const departmentURL = department + '.html';
    const navKey = product.category === 'underwear' ? 'underwear' : department;
    document.title = name + ' | Under the Bow';
    $('meta[name="description"]').content = local(product.description);
    $(`[data-nav="${navKey}"]`)?.setAttribute('aria-current', 'page');
    const breadcrumb = `<nav class="breadcrumbs" aria-label="${t('breadcrumbs')}"><a href="./">${t('home')}</a><span aria-hidden="true">/</span><a href="${departmentURL}">${t(department)}</a><span aria-hidden="true">/</span>${product.category === 'underwear' ? `<a href="underwear.html">${t('underwear')}</a><span aria-hidden="true">/</span>` : ''}<span aria-current="page">${escape(name)}</span></nav>`;
    const views = displayGallery(product);
    const gallery = productGallery(product, views);
    const board = photoBoard(product, views);
    const underwear = product.category === 'underwear';
    document.body.classList.toggle('underwear-product', underwear);
    if (underwear) {
      container.innerHTML = `<div class="product-detail photo-detail underwear-detail">${gallery}${underwearInfo(product, breadcrumb)}</div>
        ${board}<div class="underwear-notes"><details class="detail-disclosure"><summary>${t('garmentDetails')}</summary><p>${escape(local(product.description))}</p></details>
        ${photoDetails(product)}
        <a class="detail-help" href="how-to-buy.html">${t('how')}</a></div>`;
    } else {
      container.innerHTML = `${breadcrumb}<div class="product-detail photo-detail">${gallery}<section class="detail-info" aria-labelledby="product-name">${productBrandMarkup(product)}<h1 id="product-name">${escape(name)}</h1><p class="detail-price${product.price == null ? ' is-pending' : ''}">${priceMarkup(product)}</p>${pricePolicyMarkup(product)}<p class="detail-stock">${escape(local(product.stock))}</p>${product.size || local(product.color) ? `<dl class="detail-meta">${product.size ? `<div><dt>${t('size')}</dt><dd><span class="size-tag">${escape(product.size)}</span></dd></div>` : ''}${local(product.color) ? `<div><dt>${t('color')}</dt><dd>${escape(local(product.color))}</dd></div>` : ''}</dl>` : ''}<p class="detail-description">${escape(local(product.description))}</p>${productSelectionMarkup(product)}<div class="detail-actions"><button class="button button-primary" id="detail-add-cart" type="button">${t('addCart')}</button><button class="button button-outline detail-inquiry" id="request-purchase" type="button">${t('availability')}</button></div><p class="detail-request-note">${t('requestNote')}</p>${photoDetails(product)}<a class="detail-help" href="how-to-buy.html">${t('how')}</a></section></div>${board}`;
    }
    const stage = $('#gallery-stage');
    function updateImage() {
      const image = views[imageIndex];
      const mainImage = $('#gallery-main-image');
      mainImage.src = image.src;
      mainImage.alt = name + ' — ' + local(image.label);
      $('#gallery-full-image').href = image.full;
      $('#gallery-label').textContent = local(image.label);
      if (views.length > 1) $('#gallery-counter').textContent = `${imageIndex + 1} / ${views.length}`;
      container.querySelectorAll('[data-image-index]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.imageIndex) === imageIndex)));
    }
    function advanceImage(step) { imageIndex = (imageIndex + step + views.length) % views.length; updateImage(); }
    $('#gallery-prev')?.addEventListener('click', () => advanceImage(-1));
    $('#gallery-next')?.addEventListener('click', () => advanceImage(1));
    container.querySelectorAll('[data-image-index]').forEach(button => button.addEventListener('click', () => {
      imageIndex = Number(button.dataset.imageIndex);
      updateImage();
      if (button.classList.contains('product-view')) {
        stage.focus({preventScroll: true});
        stage.scrollIntoView({block: 'nearest'});
      }
    }));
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
    $('#product-variant')?.addEventListener('change', event => {
      productVariant = event.target.value; productQuantity = 1;
      imageIndex = primaryImageIndex(product, product.variants.find(variant => variant.id === productVariant));
      updateImage();
      const url = new URL(window.location.href);
      if (productVariant) url.searchParams.set('variant', productVariant); else url.searchParams.delete('variant');
      window.history.replaceState(null, '', url);
      syncProductSelection();
    });
    $('#product-quantity').addEventListener('change', event => {productQuantity = Number(event.target.value);});
    container.querySelectorAll('[data-quantity-step]').forEach(button => button.addEventListener('click', () => {
      productQuantity += Number(button.dataset.quantityStep);
      syncProductSelection();
    }));
    $('#detail-add-cart').addEventListener('click', () => addToCart(product.id, productVariant, productQuantity));
    const inquiry = $('#request-purchase');
    inquiry.addEventListener('click', () => {
      if (inquiry.tagName === 'A') {
        if (inquiry.hasAttribute('href')) setActiveInquiry(cartModel.add([], product.id, productVariant, productQuantity));
      } else openPurchaseRequest(product, productVariant, productQuantity);
    });
    syncProductSelection();
    container.querySelector('[data-choose-combo]')?.addEventListener('click', event => openComboRequest(event.currentTarget.dataset.chooseCombo, product));
    if (product.id === lipstickOffer?.productId && lipstickAvailable()) {
      const panel = document.createElement('section');
      panel.className = 'underwear-offer detail-offer';
      panel.setAttribute('aria-labelledby', 'detail-lipstick-offer-title');
      panel.innerHTML = lipstickPanelMarkup('detail-lipstick-offer-title');
      container.querySelector('.detail-request-note').insertAdjacentElement('afterend', panel);
      panel.querySelector('[data-add-lipstick-trio]').addEventListener('click', addLipstickTrioToCart);
    }
    updateImage();
    const related = catalog.filter(item => item.id !== product.id && item.department === product.department)
      .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, 4);
    $('#related-products').innerHTML = related.map(productCard).join('');
    $('#related-section').hidden = related.length === 0;
    syncCartControls();
  }

  function purchaseDialog() {
    let dialog = $('#purchase-request-dialog');
    if (!dialog) {
      dialog = document.createElement('dialog'); dialog.id = 'purchase-request-dialog'; dialog.className = 'purchase-dialog';
      dialog.setAttribute('aria-labelledby', 'request-title');
      dialog.setAttribute('aria-describedby', 'request-note');
      document.body.append(dialog);
      dialog.addEventListener('close', updateFloatingWhatsApp);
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
      if (label === t('whatsapp')) {
        link.id = 'inquiry-whatsapp'; link.className = 'button button-whatsapp';
        link.innerHTML = whatsappIcon + '<span>' + escape(label) + '</span>';
        copyButton.classList.replace('button-primary', 'button-outline');
      }
      link.setAttribute('role', 'link');
      if (external) {link.target = '_blank'; link.rel = 'noopener noreferrer';}
      link.addEventListener('click', event => {
        if (!ready()) {event.preventDefault(); return;}
        link.href = destination();
      });
      dialog.querySelector('.dialog-actions').append(link);
      contactLinks.push({link, destination});
    };
    if (cartModel.whatsappURL(purchaseConfig.sellerWhatsApp, 'inquiry')) addContactLink(t('whatsapp'), () => cartModel.whatsappURL(purchaseConfig.sellerWhatsApp, field.value), true);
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
    field.addEventListener('input', () => {
      status.textContent = '';
      if (activeInquiry && activeInquiry.kind !== 'cart') activeInquiry.message = field.value;
      refresh(); updateFloatingWhatsApp();
    });
    refresh();
    return refresh;
  }

  function openPurchaseRequest(product, variantId = '', quantity = 1) {
    const lines = cartModel.add([], product.id, variantId, quantity);
    if (!lines.length) return;
    setActiveInquiry(lines);
    if (cartModel.whatsappURL(purchaseConfig.sellerWhatsApp, inquiryMessage(lines))) {
      announceCart(t('inquiryReady'));
      $('#whatsapp-floating').focus({preventScroll: true});
      return;
    }
    const dialog = purchaseDialog();
    dialog.classList.remove('combo-dialog');
    const name = local(product.name);
    const brand = normalize(name).includes(normalize(product.brand)) ? '' : product.brand;
    const variant = cartModel.resolve(lines[0]).variant;
    const item = [brand, name, product.size ? t('size') + ' ' + displaySize(product) : '', local(product.color), variant ? local(variant.name) : '', `${t('quantity')}: ${lines[0].quantity}`].filter(Boolean).join(' · ');
    const message = inquiryMessage(lines);
    setActiveInquiry(lines);
    dialog.innerHTML = `<div class="dialog-header"><h2 id="request-title">${t(product.confirmShelfLife ? 'availability' : 'request')}</h2><button type="button" class="dialog-close" aria-label="${t('close')}">${closeIcon}</button></div><p class="dialog-item">${escape(item)}</p><p class="dialog-note" id="request-note">${t('dialogNote')}</p><label for="request-message">${t('requestMessage')}</label><textarea id="request-message" rows="5">${escape(message)}</textarea><div class="dialog-actions"><button class="button button-primary" type="button" id="copy-request">${t('copyRequest')}</button></div><p id="copy-status" class="copy-status" role="status" aria-live="polite"></p>`;
    wireInquiryActions(dialog, t('request') + ': ' + name);
    dialog.showModal();
    updateFloatingWhatsApp();
  }

  function openComboRequest(tierId, prefillProduct) {
    const promotion = activeUnderwearOffers.get(tierId);
    if (!promotion) return;
    const {offer, products} = promotion;
    const dialog = purchaseDialog();
    dialog.classList.add('combo-dialog');
    const productById = new Map(products.map(product => [product.id, product]));
    const optionLabel = product => local(product.name) + ' · ' + t('size') + ' ' + (displaySize(product) || t('unconfirmed'));
    const instruction = language === 'es'
      ? `Elige los ${offer.quantity} pares para preparar tu solicitud.`
      : `Choose all ${offer.quantity} pairs to prepare your inquiry.`;
    const choices = Array.from({length: offer.quantity}, (_, index) => `<div class="combo-choice"><label for="combo-pair-${index}">${t('comboPair')} ${index + 1}</label><select id="combo-pair-${index}" required aria-describedby="combo-selection-help combo-selection-status"><option value="">${t('comboStyle')}</option>${products.map(product => `<option value="${escape(product.id)}"${index === 0 && product.id === prefillProduct?.id ? ' selected' : ''}>${escape(optionLabel(product))}</option>`).join('')}</select></div>`).join('');
    dialog.innerHTML = `<div class="dialog-header"><h2 id="request-title">${t('comboRequest')}</h2><button type="button" class="dialog-close" aria-label="${t('close')}">${closeIcon}</button></div><p class="dialog-item">${escape(tierName(offer))} · ${escape(offerTitle(offer))}</p><p class="dialog-note" id="request-note">${escape(offerDescription(offer))}</p><fieldset class="combo-selections"><legend class="sr-only">${escape(offerAction(offer))}</legend>${choices}</fieldset><p class="combo-help" id="combo-selection-help">${t('comboSelectionHelp')}</p><p class="combo-selection-status" id="combo-selection-status" role="status" aria-live="polite"></p><label for="request-message">${t('requestMessage')}</label><textarea id="request-message" rows="5" readonly placeholder="${escape(instruction)}"></textarea><p class="combo-availability">${t('comboAvailability')}</p><div class="dialog-actions"><button class="button button-primary" type="button" id="copy-request" disabled>${t('copyRequest')}</button><button class="button button-outline" type="button" id="combo-add-cart" disabled>${t('addCart')}</button></div><p id="copy-status" class="copy-status" role="status" aria-live="polite"></p>`;
    const selects = [...dialog.querySelectorAll('.combo-choice select')];
    const field = dialog.querySelector('#request-message');
    const selectionStatus = dialog.querySelector('#combo-selection-status');
    let validSelection = false;
    let comboLines = [];
    const addButton = dialog.querySelector('#combo-add-cart');
    const hasCartSpace = () => comboLines.every(line => {
      const inCart = cart.find(item => item.productId === line.productId && !item.variantId)?.quantity || 0;
      return line.quantity + inCart <= productById.get(line.productId).quantity;
    });
    const cartOverlapMessage = language === 'es' ? 'Ya tienes parte de estas unidades en el carrito. Puedes consultar por el combo o elegir otras prendas para añadirlo.' : 'Your cart already includes some of these pairs. You can ask about this bundle or choose other pairs to add.';
    const refreshActions = wireInquiryActions(dialog, t('comboRequest') + ': ' + offerTitle(offer), () => validSelection);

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
        : validSelection ? (language === 'es' ? `Total: ${money(offer.total)} · Ahorras ${money(offerSaving(offer))}` : `Total: ${money(offer.total)} · You save ${money(offerSaving(offer))}`) : instruction;
      if (validSelection) {
        comboLines = cartModel.sanitize([...counts].map(([productId, quantity]) => ({productId, variantId: '', quantity})));
        field.value = inquiryMessage(comboLines);
        setActiveInquiry(comboLines, 'combo');
      } else {
        comboLines = []; field.value = '';
        if (activeInquiry?.kind === 'combo') activeInquiry = null;
        updateFloatingWhatsApp();
      }
      const cartOverlap = validSelection && !hasCartSpace();
      addButton.disabled = !validSelection || cartOverlap;
      if (cartOverlap) selectionStatus.textContent += ' ' + cartOverlapMessage;
      dialog.querySelector('#copy-status').textContent = '';
      refreshActions();
    }
    selects.forEach(select => select.addEventListener('change', updateSelection));
    addButton.addEventListener('click', () => {
      if (!validSelection || !hasCartSpace()) {updateSelection(); return;}
      setCart([...cart, ...comboLines], `${t('addedCart')} · ${offer.quantity}`);
      dialog.close();
    });
    updateSelection();
    dialog.showModal();
    updateFloatingWhatsApp();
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
      const featured = ['bebe-sequin-top', 'lancome-ribete-rojo', 'pink-vneck-tshirt', 'pink-sheet-masks'].map(id => catalog.find(item => item.id === id)).filter(Boolean);
      $('#featured-products').innerHTML = featured.map(productCard).join('');
    }
    renderListing();
    renderUnderwearOffer();
    renderLipstickOffer();
    renderProduct();
    syncCartControls();
    if ($('#cart-dialog')?.open) renderCartDialog();
  }

  $('#site-search').value = query;
  $('#sort')?.addEventListener('change', event => {sort = event.target.value; syncListingURL(); renderListing();});
  $('#clear-filters')?.addEventListener('click', resetListing);
  $('#language-toggle').addEventListener('click', () => {
    language = language === 'es' ? 'en' : 'es';
    try {localStorage.setItem('store-language', language);} catch (_) {}
    if (activeInquiry) activeInquiry.message = '';
    translatePage();
  });
  $('#year').textContent = new Date().getFullYear();
  initializeCart();
  translatePage();
})();
