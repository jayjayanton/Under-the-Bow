/* Shared, side-effect-free rules for the availability inquiry cart. */
(function (factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.BowCartModel = api;
})(function () {
  'use strict';

  const own = (object, property) => Object.prototype.hasOwnProperty.call(object, property);
  const positiveInteger = value => Number.isSafeInteger(value) && value > 0;
  const cents = value => Math.round((value + Number.EPSILON) * 100);
  const price = value => typeof value === 'number' && Number.isFinite(value) && value >= 0 ? cents(value) / 100 : null;
  const blocked = item => item.available === false || ['sold', 'reserved', 'held', 'unavailable', 'out-of-stock'].includes(String(item.status || '').trim().toLowerCase());
  const stock = item => blocked(item) ? 0 : !own(item, 'quantity') ? 1 : positiveInteger(item.quantity) ? item.quantity : 0;
  const localized = (value, language) => value && typeof value === 'object' ? String(value[language] || value.es || value.en || '') : String(value || '');
  const variantLabels = {
    mask: {es: 'Tipo de mascarilla', en: 'Mask type'},
    style: {es: 'Estilo', en: 'Style'},
    shade: {es: 'Tono', en: 'Shade'}
  };
  const money = value => 'US$' + value.toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: 2});

  function whatsappURL(number, message) {
    const formatted = String(number || '').trim();
    if (!/^\+?[\d\s().-]+$/.test(formatted) || typeof message !== 'string' || !message.trim()) return '';
    const digits = formatted.replace(/\D/g, '');
    if (!/^[1-9]\d{7,14}$/.test(digits)) return '';
    return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message.trim());
  }

  function create(catalog, offers, lipstickOffer) {
    const products = new Map((Array.isArray(catalog) ? catalog : []).filter(item => item && typeof item.id === 'string').map(item => [item.id, item]));
    const underwearOffers = [];
    for (const offer of Array.isArray(offers) ? offers : []) {
      if (!offer || typeof offer.id !== 'string' || !offer.id.trim() || !positiveInteger(offer.quantity) || offer.quantity < 2 ||
          price(offer.unitPrice) !== offer.unitPrice || !(offer.unitPrice > 0) || price(offer.total) !== offer.total ||
          !(offer.total > 0 && offer.total < offer.quantity * offer.unitPrice)) continue;
      if (underwearOffers.some(tier => tier.id === offer.id || tier.unitPrice === offer.unitPrice)) continue;
      underwearOffers.push({...offer});
    }
    function underwearOfferFor(product, unitPrice = product?.price) {
      if (product?.category !== 'underwear') return null;
      return underwearOffers.find(offer => offer.unitPrice === unitPrice) || null;
    }
    // The lipstick bundle requires one of EACH distinct shade, not three of one shade.
    const lipstickProduct = lipstickOffer && products.get(lipstickOffer.productId);
    const lipstickShades = Array.isArray(lipstickOffer?.variantIds) ? lipstickOffer.variantIds : [];
    const validLipstickOffer = Boolean(lipstickProduct && lipstickProduct.category === 'lips' &&
      Array.isArray(lipstickProduct.variants) && lipstickShades.length === 3 &&
      new Set(lipstickShades).size === 3 && lipstickShades.every(id =>
        typeof id === 'string' && lipstickProduct.variants.some(variant => variant.id === id && stock(variant) >= 1)) &&
      positiveInteger(lipstickOffer.quantity) && lipstickOffer.quantity === lipstickShades.length &&
      price(lipstickOffer.total) !== null && price(lipstickOffer.unitPrice) !== null &&
      price(lipstickOffer.unitPrice) > 0 && lipstickOffer.total < lipstickOffer.quantity * lipstickOffer.unitPrice &&
      price(lipstickProduct.price) === price(lipstickOffer.unitPrice));
    const key = (productId, variantId = '') => encodeURIComponent(productId) + '::' + encodeURIComponent(variantId || '');

    function resolve(selection) {
      if (!selection || typeof selection !== 'object' || typeof selection.productId !== 'string') return null;
      const product = products.get(selection.productId);
      if (!product) return null;
      const variantId = selection.variantId == null ? '' : selection.variantId;
      if (typeof variantId !== 'string') return null;
      let variant = null;
      if (Array.isArray(product.variants) && product.variants.length) {
        variant = product.variants.find(option => option && option.id === variantId);
        if (!variant) return null;
      } else if (variantId) return null;
      const available = blocked(product) || product.quantity === 0 ? 0 : stock(variant || product);
      return {key: key(product.id, variantId), product, variant, available};
    }

    function sanitize(input) {
      if (!Array.isArray(input)) return [];
      const accepted = new Map();
      for (const entry of input) {
        if (!entry || typeof entry !== 'object' || !positiveInteger(entry.quantity)) continue;
        const item = resolve(entry);
        if (!item || item.available < 1) continue;
        const previous = accepted.get(item.key);
        const currentQuantity = previous ? previous.quantity : 0;
        const quantity = currentQuantity + Math.min(entry.quantity, item.available - currentQuantity);
        accepted.set(item.key, {productId: item.product.id, variantId: item.variant ? item.variant.id : '', quantity});
      }
      return [...accepted.values()];
    }

    function add(lines, productId, variantId = '', quantity = 1) {
      const clean = sanitize(lines);
      if (!positiveInteger(quantity)) return clean;
      return sanitize([...clean, {productId, variantId, quantity}]);
    }

    function remove(lines, itemKey) {
      return sanitize(lines).filter(line => key(line.productId, line.variantId) !== itemKey);
    }

    function setQuantity(lines, itemKey, quantity) {
      if (quantity === 0) return remove(lines, itemKey);
      const clean = sanitize(lines);
      if (!positiveInteger(quantity)) return clean;
      return sanitize(clean.map(line => key(line.productId, line.variantId) === itemKey ? {...line, quantity} : line));
    }

    function summarize(input) {
      const lines = sanitize(input).map(line => {
        const item = resolve(line);
        const currentPrice = item.variant && own(item.variant, 'price') ? item.variant.price : item.product.price;
        const unitPrice = price(currentPrice);
        return {...line, ...item, unitPrice, underwearOffer: underwearOfferFor(item.product, currentPrice),
          lineSubtotal: unitPrice === null ? null : cents(unitPrice) * line.quantity / 100};
      });
      const regularCents = lines.reduce((total, line) => total + (line.unitPrice === null ? 0 : cents(line.unitPrice) * line.quantity), 0);
      const underwearBundles = [];
      for (const offer of underwearOffers) {
        const quantity = lines.reduce((sum, line) => sum + (line.underwearOffer === offer ? line.quantity : 0), 0);
        const bundles = Math.floor(quantity / offer.quantity);
        if (bundles) {
          const discount = bundles * (cents(offer.unitPrice) * offer.quantity - cents(offer.total)) / 100;
          underwearBundles.push({...offer, bundles, discount});
        }
      }
      const offerBundles = underwearBundles.reduce((sum, tier) => sum + tier.bundles, 0);
      const underwearDiscountCents = underwearBundles.reduce((sum, tier) => sum + cents(tier.discount), 0);
      const lipstickBundles = validLipstickOffer && lipstickShades.every(shadeId => lines.some(line =>
        line.productId === lipstickOffer.productId && line.variantId === shadeId &&
        line.quantity >= 1 && line.unitPrice === price(lipstickOffer.unitPrice))) ? 1 : 0;
      const lipstickDiscountCents = lipstickBundles ? cents(lipstickOffer.unitPrice) * lipstickShades.length - cents(lipstickOffer.total) : 0;
      const discountCents = underwearDiscountCents + lipstickDiscountCents;
      return {
        lines,
        quantity: lines.reduce((total, line) => total + line.quantity, 0),
        regularSubtotal: regularCents / 100,
        discount: discountCents / 100,
        underwearDiscount: underwearDiscountCents / 100,
        underwearBundles,
        lipstickDiscount: lipstickDiscountCents / 100,
        lipstickBundles,
        subtotal: (regularCents - discountCents) / 100,
        unknownPriceCount: lines.filter(line => line.unitPrice === null).length,
        offerBundles
      };
    }

    function productLink(line, baseURL) {
      try {
        const url = new URL('product.html', baseURL);
        if (!['http:', 'https:'].includes(url.protocol)) return '';
        url.searchParams.set('id', line.productId);
        if (line.variantId) url.searchParams.set('variant', line.variantId);
        return url.href;
      } catch (_) { return ''; }
    }

    function message(input, options = {}) {
      const summary = summarize(input);
      if (!summary.lines.length) return '';
      const language = options.language === 'en' ? 'en' : 'es';
      const spanish = language === 'es';
      const singleProduct = summary.lines.length === 1;
      const messages = [spanish
        ? (singleProduct ? 'Hola, quisiera consultar la disponibilidad de este producto de Under the Bow:' : 'Hola, quisiera consultar la disponibilidad de estos productos de Under the Bow:')
        : (singleProduct ? 'Hello, I’d like to check availability for this Under the Bow product:' : 'Hello, I’d like to check availability for these Under the Bow products:')];
      summary.lines.forEach((line, index) => {
        const product = line.product;
        const name = localized(product.name, language);
        const brand = localized(product.brand, language);
        const fullName = brand && !name.toLocaleLowerCase().includes(brand.toLocaleLowerCase()) ? brand + ' · ' + name : name;
        const details = [fullName];
        const sizeLabel = localized(product.sizeDisplay, language) || product.size;
        if (sizeLabel) details.push((spanish ? 'Talla: ' : 'Size: ') + sizeLabel);
        const color = localized(product.color, language);
        if (color) details.push((spanish ? 'Color: ' : 'Color: ') + color);
        if (line.variant) {
          const label = variantLabels[product.variantKind] || variantLabels.shade;
          details.push(label[language] + ': ' + localized(line.variant.name, language));
        }
        messages.push('', (index + 1) + '. ' + details.join(' · '));
        messages.push((spanish ? 'Cantidad: ' : 'Quantity: ') + line.quantity + ' · ' + (line.unitPrice === null
          ? (spanish ? 'Precio por confirmar' : 'Price to be confirmed')
          : (spanish ? 'Precio publicado por unidad: ' : 'Listed unit price: ') + money(line.unitPrice) + ' · ' + (spanish ? 'Importe: ' : 'Line subtotal: ') + money(line.lineSubtotal)));
        messages.push(product.priceNegotiable === false
          ? (spanish ? 'Precio fijo; no negociable.' : 'Fixed price; not negotiable.')
          : (spanish ? 'Precio negociable; se aceptan ofertas sujetas a confirmación.' : 'Price negotiable; offers welcome subject to confirmation.'));
        const url = productLink(line, options.baseURL);
        if (url) messages.push(url);
      });
      if (summary.discount > 0) {
        messages.push('', (spanish ? 'Subtotal antes de la oferta: ' : 'Subtotal before offer: ') + money(summary.regularSubtotal));
        for (const tier of summary.underwearBundles) {
          const tierName = tier.id === 'classic' ? (spanish ? 'Clásica' : 'Classic') : tier.id === 'premium' ? 'Premium' : money(tier.unitPrice);
          messages.push((spanish ? 'Descuento ropa interior' : 'Underwear discount') + ' · ' + tierName + ' (' +
            tier.bundles + ' × ' + tier.quantity + (spanish ? ' pares por ' : ' pairs for ') + money(tier.total) + '): −' + money(tier.discount));
        }
        if (summary.lipstickDiscount) messages.push((spanish ? 'Combo labiales Lancôme · Debut, Sugared Maple y Visionary' : 'Lancôme lipstick trio · Debut, Sugared Maple and Visionary') + ' (3 ' + (spanish ? 'tonos por ' : 'shades for ') + money(price(lipstickOffer.total)) + '): −' + money(summary.lipstickDiscount));
      }
      if (summary.unknownPriceCount === summary.lines.length) {
        messages.push('', spanish ? 'Subtotal de productos: por confirmar.' : 'Product subtotal: to be confirmed.');
      } else {
        messages.push('', (summary.unknownPriceCount
          ? (spanish ? 'Subtotal de productos con precio publicado: ' : 'Subtotal of products with listed prices: ')
          : (spanish ? 'Subtotal de productos: ' : 'Product subtotal: ')) + money(summary.subtotal) + '.');
      }
      if (summary.unknownPriceCount) messages.push(spanish ? 'Hay productos cuyo precio debe confirmarse.' : 'Some product prices still need confirmation.');
      messages.push(spanish
        ? '¿Podrían confirmar disponibilidad, precio final, pago y entrega? El subtotal no incluye entrega ni cargos adicionales por confirmar.'
        : 'Could you confirm availability, the final price, payment, and delivery? The subtotal excludes delivery and any additional charges to be confirmed.');
      if (summary.lines.some(line => line.product.confirmShelfLife)) messages.push(spanish ? 'Por favor, confirmen también la vigencia de los cosméticos.' : 'Please also confirm the shelf life of the cosmetics.');
      messages.push(spanish ? 'Entiendo que esta consulta no reserva los artículos. Gracias.' : 'I understand this inquiry does not reserve the items. Thank you.');
      return messages.join('\n');
    }

    return {key, resolve, sanitize, add, setQuantity, remove, summarize, message, whatsappURL, underwearOffers, underwearOfferFor};
  }

  return {create, whatsappURL};
});
