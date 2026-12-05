'use strict';

/* ==========================================================================
   1. CONFIGURACIÓN CENTRAL (EDITABLE CUANDO EL CLIENTE ENTREGUE LINKS/FOTOS)
   ========================================================================== */
const STORE = {
  name: 'FX Pirotecnia',
  whatsapp: '525579243593',
  phoneDisplay: '55 7924 3593',
  currency: 'MXN',
  socials: {
    tiktok: 'https://www.tiktok.com/@angel.efx',
    facebook: 'https://www.facebook.com/share/1JHCozwbxh/?mibextid=wwXIfr',
    youtube: 'https://youtube.com/@fx_pirotecnia?si=AsshJ5yBeE201sKU'
  }
};

/* Mención discreta debajo de FX Pirotecnia — agrega `url` para hacer clicable cada marca */
const COLLABORATORS = [
  { slug: 'la-polvora', name: 'La Pólvora', logo: './img/logo-la-polvora.webp', w: 75, h: 19, url: '' },
  { slug: 'fama', name: 'F.A.M.A.', logo: './img/logo-fama.webp', w: 37, h: 22, url: '' },
  { slug: 'romel', name: 'Pirotecnia Romel', logo: './img/logo-romel.webp', w: 40, h: 22, url: '' },
  { slug: 'hermanos-villedas', name: 'Hermanos Villedas', logo: './img/logo-hermanos-villedas.webp', w: 25, h: 25, url: '' }
];

/* ==========================================================================
   2. CATÁLOGO DE PRODUCTOS
   - priceRef: true marca precios de referencia estimados pendientes de confirmar
   - pricePack / packLabel habilita selector de presentación (ej. Docena / Gruesa)
   ========================================================================== */
const PRODUCTS = [
  // --- Confirmados con precio del cliente ---
  {
    id: 'fx-cometas-chispitas',
    name: 'Cometas o chispitas',
    category: 'Juguetería Comercial',
    badge: 'Comercial',
    shots: 'Cebollitas',
    pricePiece: 130,
    unitLabel: 'Por pieza',
    image: './img/cebollita.webp',
    alt: 'Cometas o chispitas — Cebollitas luminosas',
    inStock: true,
    isTempImage: false,
    featuredLanding: true
  },
  {
    id: 'fx-r15',
    name: 'R15',
    category: 'Trueno',
    badge: 'Trueno',
    shots: 'Alto impacto',
    pricePiece: 120,
    unitLabel: 'Por pieza',
    image: './img/bombillo-r-15.webp',
    alt: 'R15 — Pirotecnia de trueno',
    inStock: true,
    isTempImage: false,
    featuredLanding: true
  },
  {
    id: 'fx-aranitas-cracker',
    name: 'Arañita cracker',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Cracker',
    shots: 'Cracker de piso',
    pricePiece: 85,
    unitLabel: 'c/u',
    image: './img/aranita-cracker.webp',
    alt: 'Arañita cracker pirotecnia comercial',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-adrenocromo',
    name: 'Adrenocromo',
    category: 'Trueno',
    badge: 'Trueno',
    shots: 'Detonación',
    pricePiece: 85,
    unitLabel: 'Por pieza',
    image: './img/adrenocromo.webp',
    alt: 'Adrenocromo — Pirotecnia de trueno',
    inStock: true,
    isTempImage: false,
    featuredLanding: false
  },
  {
    id: 'fx-mini-coronitas',
    name: 'Mini corona cracker',
    category: 'Juguetería Comercial',
    badge: 'Corona Cracker',
    shots: '4 tubos · Cracker',
    pricePiece: 200,
    unitLabel: 'Por pieza',
    image: './img/mini-corona-cracker.webp',
    alt: 'Mini corona cracker de 4 tubos',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-mini-coronas-silbato',
    name: 'Mini coronas silbato',
    category: 'Juguetería Comercial',
    badge: 'Corona Silbato',
    shots: '4 tubos · Silbato',
    pricePiece: 250,
    unitLabel: 'Por pieza',
    image: './img/mini-coronas-silbato.webp',
    alt: 'Mini coronas silbato de 4 tubos',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },

  // --- Crisantemos y Bombas (con fotos reales nuevas del cliente) ---
  {
    id: 'fx-crisantemos-2',
    name: 'Crisantemos 2"',
    category: 'Crisantemos',
    badge: 'Calibre 2"',
    shots: 'Bazuka 2 pulgadas',
    pricePiece: 50,
    unitLabel: 'Por pieza',
    image: './img/bazuka-2-pulgadas.webp',
    alt: 'Crisantemos 2 pulgadas — Mortero bazuka 2 pulgadas',
    inStock: true,
    isTempImage: false,
    fullContain: true,
    featuredLanding: false
  },
  {
    id: 'fx-crisantemos-3',
    name: 'Crisantemos 3"',
    category: 'Crisantemos',
    badge: 'Calibre 3"',
    shots: 'Bomba esférica 3"',
    pricePiece: 150,
    unitLabel: 'Por pieza',
    image: './img/crisantemo-3-pulgadas.webp',
    alt: 'Crisantemos de 3 pulgadas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-crisantemos-3-fibra',
    name: 'Crisantemos 3" + Mortero Fibra de Vidrio',
    category: 'Crisantemos',
    badge: 'Kit 5 + Fibra 3"',
    shots: '5 crisantemos 3" + tubo mortero',
    pricePiece: 950,
    unitLabel: 'Kit (5 bombas + mortero)',
    image: './img/crisantemo-3-fibra-vidrio.webp',
    alt: '5 bombas crisantemo de 3 pulgadas con mortero de fibra de vidrio',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-crisantemos-4',
    name: 'Crisantemos 4"',
    category: 'Crisantemos',
    badge: 'Calibre 4"',
    shots: 'Bomba esférica 4"',
    pricePiece: 250,
    unitLabel: 'Por pieza',
    image: './img/crisantemo-4-pulgadas.webp',
    alt: 'Crisantemos de 4 pulgadas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: true
  },
  {
    id: 'fx-crisantemos-4-ecologica',
    name: 'Crisantemos 4" (Presentación Ecológica / Mix)',
    category: 'Crisantemos',
    badge: '4" Ecológica',
    shots: 'Diferentes presentaciones',
    pricePiece: 250,
    unitLabel: 'Por pieza (precio ref.)',
    priceRef: true,
    image: './img/crisantemo-4-ecologica.webp',
    alt: 'Crisantemos 4 pulgadas en presentación ecológica y tradicional',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-bomba-6',
    name: 'Crisantemo 6"',
    category: 'Profesional 3"–8"',
    badge: 'Calibre 6"',
    shots: 'Bomba profesional 6 pulgadas',
    pricePiece: 420,
    unitLabel: 'Por pieza',
    image: './img/crisantemo-6-pulgadas.webp',
    alt: 'Crisantemo profesional de 6 pulgadas',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-bomba-8',
    name: 'Crisantemo 8"',
    category: 'Profesional 3"–8"',
    badge: 'Calibre 8"',
    shots: 'Gran formato 8"',
    pricePiece: 550,
    unitLabel: 'Por pieza',
    image: './img/crisantemo-8-pulgadas.webp',
    alt: 'Bombas crisantemo profesionales de 8 pulgadas',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },

  // --- Baterías ---
  {
    id: 'fx-bateria-19',
    name: 'Batería 19 tiros (Good Night)',
    category: 'Baterías',
    badge: '19 Tiros',
    shots: '19 Tiros',
    pricePiece: 1450,
    unitLabel: 'Por pieza',
    image: './img/bateria-19-tiros.webp',
    alt: 'Batería Good Night de 19 tiros',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: true
  },
  {
    id: 'fx-bateria-36',
    name: 'Batería 36 tiros (Aurora Boreal)',
    category: 'Baterías',
    badge: '36 Tiros',
    shots: '36 Tiros',
    pricePiece: 1750,
    unitLabel: 'Por pieza',
    image: './img/bateria-36-tiros.webp',
    alt: 'Batería Aurora Boreal de 36 tiros',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },

  // --- Cohetones (Docena / Gruesa con precios confirmados) ---
  {
    id: 'fx-coheton-luz',
    name: 'Cohete bomba o de luz',
    category: 'Profesional 3"–8"',
    badge: 'Docena / Gruesa',
    shots: 'Vara larga · Luz',
    pricePiece: 350,
    pieceLabel: 'Docena (12 pzas)',
    toggleLabelA: 'Docena (12)',
    pricePack: 3500,
    packLabel: 'Gruesa (144 pzas)',
    toggleLabelB: 'Gruesa (144)',
    image: './img/cohete-bomba-luz.webp',
    alt: 'Manojo de cohetes bomba o de luz',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-coheton-silbato',
    name: 'Cohetón de trueno con silbato',
    category: 'Profesional 3"–8"',
    badge: 'Docena / Gruesa',
    shots: 'Silbato + Trueno',
    pricePiece: 320,
    pieceLabel: 'Docena (12 pzas)',
    toggleLabelA: 'Docena (12)',
    pricePack: 2500,
    packLabel: 'Gruesa (144 pzas)',
    toggleLabelB: 'Gruesa (144)',
    image: './img/coheton-trueno-silbato.webp',
    alt: 'Cohetón de trueno con silbato en vara',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-coheton-especial',
    name: 'Cohetón de trueno especial',
    category: 'Profesional 3"–8"',
    badge: 'Docena / Gruesa',
    shots: 'Trueno reforzado',
    pricePiece: 250,
    pieceLabel: 'Docena (12 pzas)',
    toggleLabelA: 'Docena (12)',
    pricePack: 2100,
    packLabel: 'Gruesa (144 pzas)',
    toggleLabelB: 'Gruesa (144)',
    image: './img/coheton-trueno-especial.webp',
    alt: 'Cohetón de trueno especial en vara',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-coheton-trueno',
    name: 'Cohetón de trueno tradicional',
    category: 'Profesional 3"–8"',
    badge: 'Docena / Gruesa',
    shots: 'Detonación aérea',
    pricePiece: 200,
    pieceLabel: 'Docena (12 pzas)',
    toggleLabelA: 'Docena (12)',
    pricePack: 1750,
    packLabel: 'Gruesa (144 pzas)',
    toggleLabelB: 'Gruesa (144)',
    image: './img/coheton-de-trueno.webp',
    alt: 'Cohetón de trueno tradicional',
    inStock: true,
    isTempImage: false,
    featuredLanding: false
  },

  // --- Surtido comercial tradicional (pendientes de precio definitivo del cliente) ---
  {
    id: 'fx-ovnis',
    name: 'Ovnis',
    category: 'Juguetería Comercial',
    badge: 'Comercial',
    shots: 'Vuelo y luz',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/ovni.webp',
    alt: 'Ovnis pirotécnicos',
    inStock: true,
    isTempImage: false,
    featuredLanding: false
  },
  {
    id: 'fx-trabucos',
    name: 'Trabucos',
    category: 'Juguetería Comercial',
    badge: 'Comercial',
    shots: 'Tradicional',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/trabuco.webp',
    alt: 'Trabucos pirotécnicos tradicionales',
    inStock: true,
    isTempImage: false,
    featuredLanding: false
  },
  {
    id: 'fx-escupidor-colores',
    name: 'Escupidores de colores',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Luz',
    shots: 'Chorro multicolor',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/escupidor-de-colores.webp',
    alt: 'Escupidores de colores',
    inStock: true,
    isTempImage: false,
    featuredLanding: false
  },
  {
    id: 'fx-escupidor-diamantina',
    name: 'Escupidores de diamantina',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Luz',
    shots: 'Destello brillante',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/escupidor-de-diamantina.webp',
    alt: 'Escupidores de diamantina',
    inStock: true,
    isTempImage: false,
    featuredLanding: false
  },
  {
    id: 'fx-chifladores',
    name: 'Chifladores de piso',
    category: 'Juguetería Comercial',
    badge: 'Comercial',
    shots: 'Silbido en piso',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/chifladores-de-piso.webp',
    alt: 'Chifladores de piso',
    inStock: true,
    isTempImage: false,
    featuredLanding: false
  },
  {
    id: 'fx-volcan',
    name: 'Volcán luminoso',
    category: 'Juguetería Comercial',
    badge: 'Solo Luz',
    shots: 'Fuente de piso',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/volcan.webp',
    alt: 'Volcán luminoso de piso',
    inStock: true,
    isTempImage: false,
    featuredLanding: false
  },
  {
    id: 'fx-brujitas',
    name: 'Brujitas',
    category: 'Juguetería Comercial',
    badge: 'Infantil',
    shots: 'Impacto leve',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/brujitas.webp',
    alt: 'Brujitas infantiles',
    inStock: true,
    isTempImage: false,
    featuredLanding: false
  },
  {
    id: 'fx-paloma',
    name: 'Paloma clásica',
    category: 'Trueno',
    badge: 'Trueno',
    shots: 'Tradicional',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/paloma.webp',
    alt: 'Paloma clásica de trueno',
    inStock: true,
    isTempImage: false,
    featuredLanding: false
  },

  // --- Candelas ---
  {
    id: 'fx-candela-8',
    name: 'Candelas romanas 8 tiros',
    category: 'Candelas',
    badge: 'Imagen de referencia',
    shots: '8 tubos con mecha rápida',
    pricePiece: 300,
    unitLabel: 'c/u',
    image: './img/candela-romana-8-tiros.webp',
    alt: 'Candelas romanas 8 tiros — Imagen de referencia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-candela-multiefecto',
    name: 'Candela profesional multi efecto',
    category: 'Candelas',
    badge: 'Imagen de referencia',
    shots: 'Silbato, cometa, mina, cracker',
    pricePiece: 450,
    unitLabel: 'Por pieza',
    image: './img/candela-romana-8-tiros.webp',
    alt: 'Candela profesional multi efecto — Imagen de referencia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },

  // --- Referencias tradicionales de juguetería comercial más vendida ---
  {
    id: 'fx-luces-bengala',
    name: 'Luces de bengala (chispitas)',
    category: 'Juguetería Comercial',
    badge: 'Clásico familiar',
    shots: 'Caja / manojo tradicional',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/imagen-temporal.svg',
    alt: 'Luces de bengala tradicionales — Imagen temporal',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-ollitas-luz',
    name: 'Ollitas de luz tricolor',
    category: 'Juguetería Comercial',
    badge: 'Clásico de piso',
    shots: 'Fuente luminosa de piso',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/imagen-temporal.svg',
    alt: 'Ollitas de luz tricolor — Imagen temporal',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-cohete-silbador',
    name: 'Cohete silbador tradicional',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Vara',
    shots: 'Silbido en ascenso',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/imagen-temporal.svg',
    alt: 'Cohete silbador tradicional — Imagen temporal',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-huevo-dragon',
    name: 'Huevo de dragón / tronador',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Cracker',
    shots: 'Chasquido de piso',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/imagen-temporal.svg',
    alt: 'Huevo de dragón — Imagen temporal',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-mariposas',
    name: 'Mariposas luminosas',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Luz',
    shots: 'Ascenso con destello',
    pricePiece: 0,
    unitLabel: 'Precio por confirmar',
    image: './img/imagen-temporal.svg',
    alt: 'Mariposas luminosas — Imagen temporal',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  }
];

/* ==========================================================================
   3. ESTADO GLOBAL COMPARTIDO (LANDING + TIENDA)
   ========================================================================== */
const CART_KEY = 'fx_pirotecnia_prod_cart_v1';
const DELIVERY_KEY = 'fx_pirotecnia_prod_delivery_v1';
const CUSTOMER_KEY = 'fx_pirotecnia_prod_customer_v1';
const ZONE_KEY = 'fx_pirotecnia_prod_zone_v1';
const SHIPPING_KEY = 'fx_pirotecnia_prod_shipping_v1';

const $ = (id) => document.getElementById(id);

const getStore = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
};
const setStore = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* noop */ }
};

const rawCart = getStore(CART_KEY, []);
const rawDelivery = getStore(DELIVERY_KEY, 'Envíos nacionales');
const rawCustomer = getStore(CUSTOMER_KEY, '');
const rawZone = getStore(ZONE_KEY, '');
const savedShipping = getStore(SHIPPING_KEY, {});

const state = {
  category: 'Todos',
  query: '',
  modes: {},
  cardQty: {},
  cart: Array.isArray(rawCart) ? rawCart : [],
  deliveryMethod: rawDelivery === 'Punto a convenir' ? 'Punto a convenir' : 'Envíos nacionales',
  customerName: typeof rawCustomer === 'string' ? rawCustomer : '',
  deliveryZone: typeof rawZone === 'string' ? rawZone : '',
  shipping: {
    name: typeof savedShipping?.name === 'string' ? savedShipping.name : '',
    phone: typeof savedShipping?.phone === 'string' ? savedShipping.phone : '',
    email: typeof savedShipping?.email === 'string' ? savedShipping.email : '',
    address: typeof savedShipping?.address === 'string' ? savedShipping.address : '',
    zip: typeof savedShipping?.zip === 'string' ? savedShipping.zip : '',
    state: typeof savedShipping?.state === 'string' ? savedShipping.state : '',
    references: typeof savedShipping?.references === 'string' ? savedShipping.references : ''
  },
  lastFocused: null
};

const dom = {
  page: document.body?.dataset?.page || 'landing',
  siteHeader: $('site-header'),
  mobileMenuBtn: $('mobile-menu-btn'),
  mobileNavDrawer: $('mobile-nav-drawer'),
  headerSearchForm: $('header-search-form'),
  headerSearch: $('header-search'),
  mobileSearchForm: $('mobile-search-form'),
  mobileSearch: $('mobile-search'),
  collabList: $('collab-list'),
  landingProductGrid: $('landing-product-grid'),
  catalogSearch: $('catalog-search'),
  categoryPills: $('category-pills'),
  catalogSection: $('catalogo'),
  productGrid: $('product-grid'),
  catalogCount: $('catalog-count'),
  catalogEmpty: $('catalog-empty'),
  resetFiltersBtn: $('reset-filters-btn'),
  catalogInquiryWa: $('catalog-inquiry-wa'),
  emptyInquiryWa: $('empty-inquiry-wa'),
  eventForm: $('event-quote-form'),
  eventType: $('event-type'),
  eventNotes: $('event-notes'),
  eventError: $('event-form-error'),
  eventResult: $('event-quote-result'),
  eventWaLink: $('event-wa-link'),
  announcer: $('sr-announcer'),
  openCartBtn: $('open-cart-btn'),
  closeCartBtn: $('close-cart-btn'),
  clearCartBtn: $('clear-cart-btn'),
  cartOverlay: $('cart-overlay'),
  cartDrawer: $('cart-drawer'),
  cartItemsList: $('cart-items-list'),
  cartEmpty: $('cart-empty'),
  cartFooter: $('cart-drawer-footer'),
  cartDrawerCount: $('cart-drawer-count'),
  cartCustomerName: $('cart-customer-name'),
  cartDeliveryZone: $('cart-delivery-zone'),
  cartTotalAmount: $('cart-total-amount'),
  cartProceedBtn: $('cart-proceed-btn'),
  cartBrowseLink: $('cart-browse-link'),
  headerCartCount: $('header-cart-count'),
  mobileCartBar: $('mobile-cart-bar'),
  mobileCartSummary: $('mobile-cart-summary'),
  pointDeliveryPanel: $('point-delivery-panel'),
  nationalShippingPanel: $('checkout-shipping-form'),
  checkoutHeading: $('checkout-form-heading'),
  checkoutSubheading: $('checkout-form-subheading'),
  checkoutError: $('checkout-form-error'),
  checkoutSubmitBtn: $('checkout-submit-btn'),
  checkoutWaResult: $('checkout-wa-result'),
  checkoutWaLink: $('checkout-wa-link'),
  shipName: $('ship-name'),
  shipPhone: $('ship-phone'),
  shipEmail: $('ship-email'),
  shipAddress: $('ship-address'),
  shipZip: $('ship-zip'),
  shipState: $('ship-state'),
  shipReferences: $('ship-references'),
  ytFacade: $('yt-facade'),
  ytPlayBtn: $('yt-facade-play'),
  ytTriggerBtn: $('yt-play-trigger')
};

/* ==========================================================================
   4. UTILIDADES
   ========================================================================== */
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (v) => String(v || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const clampInt = (v, min, max) => {
  const n = parseInt(String(v), 10);
  if (Number.isNaN(n)) return null;
  return Math.min(max, Math.max(min, n));
};
const money = (n) => (n > 0 ? `$${Number(n).toLocaleString('es-MX')} ${STORE.currency}` : 'A cotizar');
const waUrl = (msg) => {
  const phone = String(STORE.whatsapp || '').replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
};
const announce = (txt) => {
  if (!dom.announcer) return;
  dom.announcer.textContent = '';
  requestAnimationFrame(() => { dom.announcer.textContent = txt; });
};

function getProductCartQty(productId) {
  return state.cart.filter((i) => i.id === productId).reduce((sum, i) => sum + i.qty, 0);
}

/* ==========================================================================
   5. NAVBAR TRANSPARENTE AL INICIO + REDES + COLABORADORES
   ========================================================================== */
function syncNavbarScroll() {
  if (!dom.siteHeader) return;
  const scrolled = window.scrollY > 24;
  if (dom.siteHeader.classList.contains('is-scrolled') !== scrolled) {
    dom.siteHeader.classList.toggle('is-scrolled', scrolled);
  }
}

function hydrateSocialsAndFooter() {
  const year = $('current-year');
  const yrStr = String(new Date().getFullYear());
  if (year && year.textContent !== yrStr) year.textContent = yrStr;
  if (dom.cartCustomerName && state.customerName) {
    dom.cartCustomerName.value = state.customerName;
  }

  document.querySelectorAll('[data-social]').forEach((el) => {
    const key = el.dataset.social;
    const url = String(STORE.socials?.[key] || '').trim();
    if (/^https?:\/\//i.test(url)) {
      if (el.href !== url) el.href = url;
      if (el.target !== '_blank') el.target = '_blank';
      if (el.rel !== 'noopener noreferrer') el.rel = 'noopener noreferrer';
    } else {
      const labels = { tiktok: 'TikTok', facebook: 'Facebook', youtube: 'YouTube' };
      el.title = `${labels[key] || 'Red social'} (enlace pendiente)`;
    }
  });
}

function renderCollaborators() {
  if (!dom.collabList) return;
  if (dom.collabList.children && dom.collabList.children.length === COLLABORATORS.length && !COLLABORATORS.some((c) => c.url)) {
    return;
  }
  dom.collabList.innerHTML = COLLABORATORS.map((c) => {
    const inner = c.logo
      ? `<img src="${esc(c.logo)}" alt="${esc(c.name)}" width="${c.w || 64}" height="${c.h || 22}" decoding="async" />`
      : `<span>${esc(c.name)}</span>`;
    const cls = c.logo ? 'collab-chip collab-chip--logo' : 'collab-chip collab-chip--text';
    const dataAttr = c.slug ? ` data-collab="${esc(c.slug)}"` : '';
    if (/^https?:\/\//i.test(String(c.url || '').trim())) {
      return `<a class="${cls}"${dataAttr} href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" title="Visitar ${esc(c.name)}" aria-label="${esc(c.name)}">${inner}</a>`;
    }
    return `<span class="${cls}"${dataAttr} title="${esc(c.name)}">${inner}</span>`;
  }).join('');
}

/* ==========================================================================
   6. RENDERIZADO DE TARJETAS CON CONTADOR DE PIEZAS Y PRESENTACIÓN
   ========================================================================== */
function productCardHtml(p, idx = 99) {
  const off = p.inStock ? '' : 'disabled';
  const hasPack = Boolean(p.pricePack);
  const mode = hasPack && state.modes[p.id] === 'pack' ? 'pack' : 'piece';
  const price = mode === 'pack' ? p.pricePack : p.pricePiece;
  const unit = mode === 'pack' ? p.packLabel : (p.pieceLabel || p.unitLabel || 'Por pieza');
  const cardQty = state.cardQty[p.id] || 1;
  const inCart = getProductCartQty(p.id);
  const mediaClass = p.isTempImage
    ? 'product-media product-media--temp'
    : (p.naturalPhoto
      ? 'product-media product-media--natural'
      : (p.fullContain ? 'product-media product-media--full-contain' : 'product-media'));
  const badgeClass = p.isTempImage ? 'tech-badge tech-badge--temp' : 'tech-badge';
  const imgPriority = dom.page === 'store' && idx < 2
    ? 'loading="eager" fetchpriority="high" decoding="sync"'
    : 'loading="lazy" decoding="async"';

  const toggleHtml = hasPack ? `
      <div class="presentation-toggle" role="group" aria-label="Presentación de ${esc(p.name)}">
        <button type="button" class="toggle-btn ${mode === 'piece' ? 'is-selected' : ''}" data-action="mode" data-mode="piece" data-id="${esc(p.id)}" aria-pressed="${mode === 'piece'}" ${off}>${esc(p.toggleLabelA || 'Pieza')}</button>
        <button type="button" class="toggle-btn ${mode === 'pack' ? 'is-selected' : ''}" data-action="mode" data-mode="pack" data-id="${esc(p.id)}" aria-pressed="${mode === 'pack'}" ${off}>${esc(p.toggleLabelB || 'Paquete')}</button>
      </div>` : '';

  return `<article class="product-card" data-product-id="${esc(p.id)}">
    <div class="${mediaClass}">
      <img src="${esc(p.image)}" alt="${esc(p.alt)}" width="600" height="450" ${imgPriority} />
      <span class="${badgeClass}">${esc(p.badge)}</span>
      ${p.inStock ? '' : '<span class="stock-badge">Agotado</span>'}
    </div>
    <div class="product-body">
      <div>
        <div class="product-cat">${esc(p.category)} · ${esc(p.shots)}</div>
        <h3 class="product-title">${esc(p.name)}</h3>
      </div>
      ${toggleHtml}
      <div class="product-footer">
        <div class="product-price-row">
          <div class="price-block">
            <span class="price-amount" data-price-display>${money(price)}</span>
            <span class="price-unit" data-unit-display>${esc(unit)}</span>
          </div>
          <span class="in-cart-chip" data-in-cart-chip ${inCart > 0 ? '' : 'hidden'}>${inCart > 0 ? `${inCart} en carrito` : ''}</span>
        </div>
        <div class="product-actions">
          <div class="qty-control qty-control--card" aria-label="Cantidad de piezas para ${esc(p.name)}">
            <button type="button" class="qty-btn" data-action="card-qty-dec" data-id="${esc(p.id)}" aria-label="Restar pieza a ${esc(p.name)}" ${off}>−</button>
            <input
              type="number"
              class="qty-input"
              min="1"
              max="999"
              step="1"
              inputmode="numeric"
              value="${cardQty}"
              data-action="card-qty-input"
              data-id="${esc(p.id)}"
              aria-label="Cantidad de ${esc(p.name)}"
              ${off}
            />
            <button type="button" class="qty-btn" data-action="card-qty-inc" data-id="${esc(p.id)}" aria-label="Sumar pieza a ${esc(p.name)}" ${off}>+</button>
          </div>
          <button type="button" class="add-btn" data-action="add-product" data-id="${esc(p.id)}" aria-label="Agregar ${esc(p.name)} al carrito" ${off}>${p.inStock ? '+ Agregar' : 'Agotado'}</button>
        </div>
      </div>
    </div>
  </article>`;
}

function updateCardCartBadges() {
  document.querySelectorAll('.product-card').forEach((card) => {
    const id = card.dataset.productId;
    const chip = card.querySelector('[data-in-cart-chip]');
    if (!chip) return;
    const count = getProductCartQty(id);
    chip.hidden = count <= 0;
    if (count > 0) chip.textContent = `${count} en carrito`;
  });
}

function renderLandingFeatured() {
  if (!dom.landingProductGrid) return;
  const featured = PRODUCTS.filter((p) => p.featuredLanding).slice(0, 4);
  dom.landingProductGrid.innerHTML = featured.map((p, idx) => productCardHtml(p, idx)).join('');
}

function syncInquiryLinks() {
  const cleanQ = state.query.trim();
  const msg = cleanQ
    ? `Hola *${STORE.name}*, busco el producto "${cleanQ}" (no lo encontré en el catálogo o lo conozco con otro nombre). ¿Lo manejan o me lo pueden conseguir?`
    : `Hola *${STORE.name}*, estoy buscando un producto que no encontré en el catálogo o lo conozco con otro nombre. ¿Me pueden ayudar a conseguirlo y cotizarlo?`;
  const href = waUrl(msg);
  if (dom.catalogInquiryWa) dom.catalogInquiryWa.href = href;
  if (dom.emptyInquiryWa) dom.emptyInquiryWa.href = href;
}

function renderStoreCatalog() {
  if (!dom.productGrid) return;
  const q = norm(state.query);
  const items = PRODUCTS.filter((p) => {
    if (state.category !== 'Todos' && p.category !== state.category) return false;
    return !q || norm(`${p.name} ${p.category} ${p.badge} ${p.shots}`).includes(q);
  });

  if (dom.catalogCount) {
    dom.catalogCount.textContent = `${items.length} ${items.length === 1 ? 'producto' : 'productos'}`;
  }
  if (dom.catalogEmpty) dom.catalogEmpty.hidden = items.length > 0;
  dom.productGrid.innerHTML = items.length ? items.map((p, idx) => productCardHtml(p, idx)).join('') : '';
  syncInquiryLinks();
}

function setSearchQuery(value) {
  state.query = value;
  if (dom.headerSearch && dom.headerSearch.value !== value) dom.headerSearch.value = value;
  if (dom.catalogSearch && dom.catalogSearch.value !== value) dom.catalogSearch.value = value;
  renderStoreCatalog();
}

function setCategory(cat) {
  state.category = cat;
  dom.categoryPills?.querySelectorAll('.filter-pill').forEach((pill) => {
    const active = pill.dataset.category === cat;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', String(active));
  });
  renderStoreCatalog();
}

/* ==========================================================================
   7. CARRITO COMPARTIDO, EDICIÓN MANUAL Y WHATSAPP
   ========================================================================== */
function addToCart(product, quantity = 1, activeMode = 'piece') {
  const qty = Math.max(1, parseInt(String(quantity), 10) || 1);
  const mode = activeMode === 'pack' && product.pricePack ? 'pack' : 'piece';
  const unitPrice = Number(mode === 'pack' ? product.pricePack : product.pricePiece) || 0;
  const presentationLabel = mode === 'pack'
    ? (product.packLabel || 'Paquete')
    : (product.pieceLabel || product.unitLabel || 'Por pieza');

  const key = `${product.id}::${mode}`;
  const existing = state.cart.find((i) => i.key === key);
  if (existing) existing.qty = Math.min(9999, existing.qty + qty);
  else {
    state.cart.push({
      key,
      id: product.id,
      name: product.name,
      presentationLabel,
      unitPrice,
      qty: Math.min(9999, qty)
    });
  }
  setStore(CART_KEY, state.cart);
  renderCart();
  if (dom.headerCartCount) {
    dom.headerCartCount.classList.remove('is-popping');
    void dom.headerCartCount.offsetWidth;
    dom.headerCartCount.classList.add('is-popping');
  }
  announce(`Agregado al carrito: ${qty}x ${product.name} (${presentationLabel})`);
}

function flashBtn(btn, defaultLabel, addedLabel = '✓ Agregado') {
  btn.dataset.origText = btn.dataset.origText || defaultLabel;
  btn.textContent = addedLabel;
  btn.classList.add('is-added');
  clearTimeout(btn._t);
  btn._t = setTimeout(() => {
    btn.textContent = btn.dataset.origText;
    btn.classList.remove('is-added');
  }, 1100);
}

function buildWhatsappMessage(amountTotal, hasUnpriced) {
  const qtyTotal = state.cart.reduce((s, i) => s + i.qty, 0);
  const lines = [
    `Hola *${STORE.name}*, me gustaría realizar el siguiente pedido:`,
    '',
    ...state.cart.map((i) => (
      i.unitPrice > 0
        ? `• ${i.qty}x ${i.name} (${i.presentationLabel} · ${money(i.unitPrice)} c/u) — ${money(i.unitPrice * i.qty)}`
        : `• ${i.qty}x ${i.name} (${i.presentationLabel}) — A cotizar`
    )),
    '',
    `*Total de unidades:* ${qtyTotal}`,
    hasUnpriced
      ? `*Total parcial (con precio):* ${money(amountTotal)} + artículos por cotizar`
      : `*Total estimado:* ${money(amountTotal)}`,
    `*Modalidad:* ${state.deliveryMethod}`
  ];

  if (state.deliveryMethod === 'Envíos nacionales') {
    const s = state.shipping;
    lines.push('', '*Datos del cliente y envío:*');
    if (s.name.trim()) lines.push(`• *Nombre:* ${s.name.trim()}`);
    if (s.phone.trim()) lines.push(`• *Teléfono:* ${s.phone.trim()}`);
    if (s.email.trim()) lines.push(`• *Correo:* ${s.email.trim()}`);
    if (s.address.trim()) lines.push(`• *Dirección:* ${s.address.trim()}`);
    if (s.zip.trim()) lines.push(`• *Código postal:* ${s.zip.trim()}`);
    if (s.state.trim()) lines.push(`• *Estado:* ${s.state.trim()}`);
    if (s.references.trim()) lines.push(`• *Referencias:* ${s.references.trim()}`);
    lines.push('', '¿Me confirman disponibilidad, precios y seguimiento de mi envío nacional?');
  } else {
    const cleanZone = state.deliveryZone.trim();
    const cleanName = state.customerName.trim();
    if (cleanZone) lines.push(`*Zona / Ciudad:* ${cleanZone}`);
    if (cleanName) lines.push(`*Cliente:* ${cleanName}`);
    lines.push('', '¿Me confirman disponibilidad, precios y logística de entrega?');
  }

  return lines.join('\n');
}

function syncCartSummary() {
  const qtyTotal = state.cart.reduce((s, i) => s + i.qty, 0);
  const amountTotal = state.cart.reduce((s, i) => s + (i.unitPrice * i.qty), 0);
  const hasUnpriced = state.cart.some((i) => !i.unitPrice || i.unitPrice <= 0);
  const has = qtyTotal > 0;
  const isNational = state.deliveryMethod === 'Envíos nacionales';

  if (dom.headerCartCount) dom.headerCartCount.textContent = String(qtyTotal);
  if (dom.cartDrawerCount) dom.cartDrawerCount.textContent = `${qtyTotal} ${qtyTotal === 1 ? 'pieza' : 'piezas'}`;
  if (dom.cartTotalAmount) {
    dom.cartTotalAmount.textContent = hasUnpriced && amountTotal > 0
      ? `${money(amountTotal)} + por cotizar`
      : (amountTotal > 0 ? money(amountTotal) : 'A cotizar');
  }

  if (dom.cartEmpty) dom.cartEmpty.hidden = has;
  if (dom.cartFooter) dom.cartFooter.hidden = !has;
  if (dom.clearCartBtn) dom.clearCartBtn.hidden = !has;
  if (dom.mobileCartBar) dom.mobileCartBar.hidden = !has;
  document.body.classList.toggle('has-mobile-cart-bar', has && dom.page !== 'cart');

  if (dom.mobileCartSummary && has) {
    const barAmt = amountTotal > 0 ? money(amountTotal) : 'Cotizar';
    dom.mobileCartSummary.textContent = `Ver carrito (${qtyTotal} ${qtyTotal === 1 ? 'pza' : 'pzas'}) — ${barAmt}`;
  }

  if (dom.cartProceedBtn) {
    dom.cartProceedBtn.href = has ? './carrito.html' : '#';
  }

  if (dom.page === 'cart') {
    if (dom.pointDeliveryPanel) dom.pointDeliveryPanel.hidden = isNational;
    if (dom.nationalShippingPanel) dom.nationalShippingPanel.hidden = !isNational;
    if (dom.checkoutHeading) {
      dom.checkoutHeading.textContent = isNational ? 'Datos del cliente y envío nacional' : 'Datos para punto a convenir';
    }
    if (dom.checkoutSubheading) {
      dom.checkoutSubheading.textContent = isNational
        ? 'Completa los campos requeridos (*) para finalizar tu pedido.'
        : 'Opcional: indícanos tu nombre y zona aproximada para coordinar la entrega.';
    }
    if (dom.checkoutWaResult) dom.checkoutWaResult.hidden = true;
    if (dom.checkoutError) dom.checkoutError.hidden = true;
  }

  updateCardCartBadges();
}

function hydrateShippingInputs() {
  if (!state.shipping.name && state.customerName) {
    state.shipping.name = state.customerName;
  }
  if (dom.shipName) dom.shipName.value = state.shipping.name;
  if (dom.shipPhone) dom.shipPhone.value = state.shipping.phone;
  if (dom.shipEmail) dom.shipEmail.value = state.shipping.email;
  if (dom.shipAddress) dom.shipAddress.value = state.shipping.address;
  if (dom.shipZip) dom.shipZip.value = state.shipping.zip;
  if (dom.shipState) dom.shipState.value = state.shipping.state;
  if (dom.shipReferences) dom.shipReferences.value = state.shipping.references;
}

function handleCheckoutSubmit() {
  if (state.cart.length === 0) return;

  if (state.deliveryMethod === 'Envíos nacionales') {
    const s = state.shipping;
    const phoneDigits = s.phone.replace(/\D/g, '');
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.email.trim());
    const zipOk = /^\d{5}$/.test(s.zip.trim());

    let msg = '';
    let focusEl = null;
    if (s.name.trim().length < 2) {
      msg = 'Escribe tu nombre completo para registrar el envío.';
      focusEl = dom.shipName;
    } else if (phoneDigits.length < 10) {
      msg = 'Ingresa un número de teléfono válido (al menos 10 dígitos).';
      focusEl = dom.shipPhone;
    } else if (!emailOk) {
      msg = 'Ingresa un correo electrónico válido.';
      focusEl = dom.shipEmail;
    } else if (s.address.trim().length < 5) {
      msg = 'Escribe tu dirección completa (calle, número y colonia).';
      focusEl = dom.shipAddress;
    } else if (!zipOk) {
      msg = 'Ingresa un código postal válido de 5 dígitos.';
      focusEl = dom.shipZip;
    } else if (!s.state.trim()) {
      msg = 'Selecciona tu estado de la lista.';
      focusEl = dom.shipState;
    } else if (s.references.trim().length < 3) {
      msg = 'Agrega referencias de tu domicilio para ubicar mejor la entrega.';
      focusEl = dom.shipReferences;
    }

    if (msg) {
      if (dom.checkoutError) {
        dom.checkoutError.textContent = msg;
        dom.checkoutError.hidden = false;
      }
      focusEl?.focus();
      return;
    }
  }

  if (dom.checkoutError) dom.checkoutError.hidden = true;
  const amountTotal = state.cart.reduce((sum, i) => sum + (i.unitPrice * i.qty), 0);
  const hasUnpriced = state.cart.some((i) => !i.unitPrice || i.unitPrice <= 0);
  const url = waUrl(buildWhatsappMessage(amountTotal, hasUnpriced));

  if (dom.checkoutWaLink) dom.checkoutWaLink.href = url;
  if (dom.checkoutWaResult) dom.checkoutWaResult.hidden = false;
  announce('Pedido listo para enviar por WhatsApp');
  window.open(url, '_blank', 'noopener,noreferrer');
}

function renderCart() {
  syncCartSummary();

  dom.cartItemsList.innerHTML = state.cart.map((i) => {
    const metaPrice = i.unitPrice > 0 ? `${money(i.unitPrice)} c/u` : 'A cotizar';
    const subText = i.unitPrice > 0 ? money(i.unitPrice * i.qty) : 'Por cotizar';
    return `<li class="cart-item" data-cart-key="${esc(i.key)}">
      <div class="cart-item-top">
        <div>
          <h3 class="cart-item-name">${esc(i.name)}</h3>
          <div class="cart-item-meta">${esc(i.presentationLabel)} · ${metaPrice}</div>
        </div>
        <button type="button" class="cart-remove-btn" data-action="remove-item" data-key="${esc(i.key)}" aria-label="Eliminar ${esc(i.name)}">Eliminar</button>
      </div>
      <div class="cart-item-bottom">
        <div class="qty-control" aria-label="Editar cantidad de ${esc(i.name)}">
          <button type="button" class="qty-btn" data-action="qty-dec" data-key="${esc(i.key)}" aria-label="Disminuir cantidad de ${esc(i.name)}">−</button>
          <input
            type="number"
            class="qty-input"
            min="0"
            max="9999"
            step="1"
            inputmode="numeric"
            value="${i.qty}"
            data-action="qty-input"
            data-key="${esc(i.key)}"
            aria-label="Cantidad manual de ${esc(i.name)}"
          />
          <button type="button" class="qty-btn" data-action="qty-inc" data-key="${esc(i.key)}" aria-label="Aumentar cantidad de ${esc(i.name)}">+</button>
        </div>
        <span class="cart-item-subtotal" data-subtotal>${subText}</span>
      </div>
    </li>`;
  }).join('');

  document.querySelectorAll('input[name="deliveryMethod"]').forEach((r) => {
    r.checked = r.value === state.deliveryMethod;
  });
  if (dom.cartCustomerName) dom.cartCustomerName.value = state.customerName;
  if (dom.cartDeliveryZone) dom.cartDeliveryZone.value = state.deliveryZone;
  if (dom.page === 'cart') hydrateShippingInputs();
}

function toggleDrawer(open) {
  if (open) {
    state.lastFocused = document.activeElement;
    dom.cartOverlay.hidden = false;
    dom.cartDrawer.classList.add('is-open');
    dom.cartDrawer.setAttribute('aria-hidden', 'false');
    dom.openCartBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    dom.closeCartBtn.focus();
  } else {
    dom.cartDrawer.classList.remove('is-open');
    dom.cartDrawer.setAttribute('aria-hidden', 'true');
    dom.openCartBtn.setAttribute('aria-expanded', 'false');
    dom.cartOverlay.hidden = true;
    document.body.style.overflow = '';
    if (state.lastFocused?.focus) state.lastFocused.focus();
  }
}

/* ==========================================================================
   8. COTIZADOR DE EVENTOS / CASTILLOS
   ========================================================================== */
function handleEventQuote(e) {
  e.preventDefault();
  const type = $('event-type').value.trim();
  const date = $('event-date').value.trim();
  const city = $('event-city').value.trim();
  const name = $('event-name').value.trim();
  const notes = (dom.eventNotes?.value || '').trim();

  if (!date || !city || !name) {
    dom.eventError.textContent = 'Completa fecha aproximada, ciudad/empresa y tu nombre para armar la cotización.';
    dom.eventError.hidden = false;
    return;
  }

  dom.eventError.hidden = true;
  const lines = [
    `Hola *${STORE.name}*, solicito cotización de evento o espectáculo a medida:`,
    `• *Servicio / Paquete:* ${type}`,
    `• *Fecha aproximada:* ${date}`,
    `• *Ciudad o Empresa:* ${city}`,
    `• *Contacto:* ${name}`
  ];
  if (notes) lines.push(`• *Espacio / Detalles:* ${notes}`);

  const url = waUrl(lines.join('\n'));
  dom.eventWaLink.href = url;
  dom.eventResult.hidden = false;
  announce('Cotización de evento lista para enviar por WhatsApp');
  window.open(url, '_blank', 'noopener,noreferrer');
}

function bindPackageButtons() {
  document.querySelectorAll('[data-select-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkg = btn.dataset.selectPackage;
      if (!dom.eventType || !pkg) return;
      dom.eventType.value = pkg;
      dom.eventType.classList.add('is-prefilled');
      setTimeout(() => dom.eventType.classList.remove('is-prefilled'), 1600);
      $('cotizar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => $('event-date')?.focus({ preventScroll: true }), 420);
      announce(`Paquete seleccionado: ${pkg}`);
    });
  });
}

/* ==========================================================================
   9. MENÚ MÓVIL, EVENTOS E INICIALIZACIÓN
   ========================================================================== */
function bindProductGridEvents(gridEl) {
  if (!gridEl) return;

  gridEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id, mode } = btn.dataset;
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    const card = btn.closest('.product-card');
    const qtyInput = card?.querySelector('input[data-action="card-qty-input"]');

    if (action === 'mode') {
      const activeMode = mode === 'pack' && product.pricePack ? 'pack' : 'piece';
      state.modes[id] = activeMode;
      card.querySelectorAll('.toggle-btn').forEach((t) => {
        const sel = t.dataset.mode === activeMode;
        t.classList.toggle('is-selected', sel);
        t.setAttribute('aria-pressed', String(sel));
      });
      const priceEl = card.querySelector('[data-price-display]');
      const unitEl = card.querySelector('[data-unit-display]');
      if (priceEl) priceEl.textContent = money(activeMode === 'pack' ? product.pricePack : product.pricePiece);
      if (unitEl) unitEl.textContent = activeMode === 'pack' ? product.packLabel : (product.pieceLabel || product.unitLabel || 'Por pieza');
    } else if (action === 'card-qty-inc' && product.inStock) {
      const next = Math.min(999, (state.cardQty[id] || 1) + 1);
      state.cardQty[id] = next;
      if (qtyInput) qtyInput.value = String(next);
    } else if (action === 'card-qty-dec' && product.inStock) {
      const next = Math.max(1, (state.cardQty[id] || 1) - 1);
      state.cardQty[id] = next;
      if (qtyInput) qtyInput.value = String(next);
    } else if (action === 'add-product' && product.inStock) {
      const activeMode = state.modes[id] === 'pack' && product.pricePack ? 'pack' : 'piece';
      const qty = clampInt(qtyInput ? qtyInput.value : state.cardQty[id], 1, 999) || 1;
      addToCart(product, qty, activeMode);
      state.cardQty[id] = 1;
      if (qtyInput) qtyInput.value = '1';
      flashBtn(btn, '+ Agregar', qty > 1 ? `✓ +${qty} pzas` : '✓ Agregado');
    }
  });

  gridEl.addEventListener('input', (e) => {
    const input = e.target.closest('input[data-action="card-qty-input"]');
    if (!input) return;
    const val = clampInt(input.value, 1, 999);
    if (val !== null) state.cardQty[input.dataset.id] = val;
  });

  gridEl.addEventListener('change', (e) => {
    const input = e.target.closest('input[data-action="card-qty-input"]');
    if (!input) return;
    const val = clampInt(input.value, 1, 999) || 1;
    state.cardQty[input.dataset.id] = val;
    input.value = String(val);
  });
}

function setMobileMenu(open) {
  if (!dom.mobileNavDrawer || !dom.mobileMenuBtn) return;
  dom.mobileNavDrawer.hidden = !open;
  dom.mobileMenuBtn.setAttribute('aria-expanded', String(open));
  dom.mobileMenuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');

  if (open) {
    dom.mobileMenuBtn.classList.remove('is-bursting');
    dom.mobileNavDrawer.classList.remove('is-entering');
    void dom.mobileMenuBtn.offsetWidth;
    dom.mobileMenuBtn.classList.add('is-bursting');
    dom.mobileNavDrawer.classList.add('is-entering');
    clearTimeout(dom.mobileMenuBtn._burstTimer);
    dom.mobileMenuBtn._burstTimer = setTimeout(() => {
      dom.mobileMenuBtn?.classList.remove('is-bursting');
    }, 560);
  }
}

function activateYoutubeFacade() {
  if (!dom.ytFacade) return;
  const videoId = dom.ytFacade.dataset.videoId;
  if (!videoId) return;

  // En file:// YouTube bloquea iframes por falta de cabecera Referer/Origin (Error 153)
  if (window.location?.protocol === 'file:') {
    window.open(`https://www.youtube.com/shorts/${encodeURIComponent(videoId)}`, '_blank', 'noopener,noreferrer');
    announce('Abriendo video en YouTube');
    return;
  }

  if (dom.ytFacade.dataset.loaded === '1') return;
  dom.ytFacade.dataset.loaded = '1';
  dom.ytFacade.innerHTML = `<iframe src="https://www.youtube.com/embed/${esc(videoId)}?autoplay=1&rel=0&playsinline=1" title="Crisantemo de 5 pulgadas color amarillo — FX Pirotecnia" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  if (dom.ytTriggerBtn) {
    dom.ytTriggerBtn.disabled = true;
    dom.ytTriggerBtn.textContent = 'Reproduciendo video...';
  }
}

function bindEvents() {
  window.addEventListener('scroll', syncNavbarScroll, { passive: true });

  dom.mobileMenuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !dom.mobileNavDrawer.hidden;
    setMobileMenu(!isOpen);
  });

  dom.mobileNavDrawer?.querySelectorAll('[data-mobile-link]').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('click', (e) => {
    if (dom.mobileNavDrawer && !dom.mobileNavDrawer.hidden) {
      if (!dom.mobileNavDrawer.contains(e.target) && !dom.mobileMenuBtn?.contains(e.target)) {
        setMobileMenu(false);
      }
    }
  });

  dom.headerSearchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = (dom.headerSearch?.value || '').trim();
    if (dom.page === 'store') {
      setSearchQuery(q);
    } else {
      window.location.href = q ? `./tienda.html?q=${encodeURIComponent(q)}` : './tienda.html';
    }
  });

  dom.mobileSearchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = (dom.mobileSearch?.value || '').trim();
    window.location.href = q ? `./tienda.html?q=${encodeURIComponent(q)}` : './tienda.html';
  });

  dom.headerSearch?.addEventListener('input', (e) => {
    if (dom.page === 'store') setSearchQuery(e.target.value);
  });

  dom.catalogSearch?.addEventListener('input', (e) => setSearchQuery(e.target.value));
  dom.categoryPills?.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (pill?.dataset.category) setCategory(pill.dataset.category);
  });
  dom.resetFiltersBtn?.addEventListener('click', () => { setSearchQuery(''); setCategory('Todos'); });

  bindProductGridEvents(dom.landingProductGrid);
  bindProductGridEvents(dom.productGrid);

  dom.cartItemsList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, key } = btn.dataset;
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    if (action === 'qty-inc') state.cart[idx].qty = Math.min(9999, state.cart[idx].qty + 1);
    else if (action === 'qty-dec') { if (--state.cart[idx].qty <= 0) state.cart.splice(idx, 1); }
    else if (action === 'remove-item') state.cart.splice(idx, 1);
    setStore(CART_KEY, state.cart);
    renderCart();
  });

  dom.cartItemsList.addEventListener('input', (e) => {
    const input = e.target.closest('input[data-action="qty-input"]');
    if (!input) return;
    const idx = state.cart.findIndex((i) => i.key === input.dataset.key);
    if (idx === -1) return;
    const raw = input.value.trim();
    if (raw === '') return;
    const val = clampInt(raw, 0, 9999);
    if (val === null || val === 0) return;

    state.cart[idx].qty = val;
    setStore(CART_KEY, state.cart);
    const row = input.closest('.cart-item');
    const subEl = row?.querySelector('[data-subtotal]');
    if (subEl) subEl.textContent = state.cart[idx].unitPrice > 0 ? money(state.cart[idx].unitPrice * val) : 'Por cotizar';
    syncCartSummary();
  });

  dom.cartItemsList.addEventListener('change', (e) => {
    const input = e.target.closest('input[data-action="qty-input"]');
    if (!input) return;
    const idx = state.cart.findIndex((i) => i.key === input.dataset.key);
    if (idx === -1) return;
    const raw = input.value.trim();
    if (raw === '') {
      input.value = String(state.cart[idx].qty);
      return;
    }
    const val = clampInt(raw, 0, 9999);
    if (val === null) {
      input.value = String(state.cart[idx].qty);
      return;
    }
    if (val === 0) state.cart.splice(idx, 1);
    else state.cart[idx].qty = val;
    setStore(CART_KEY, state.cart);
    renderCart();
  });

  dom.cartItemsList.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.matches('input[data-action="qty-input"]')) {
      e.preventDefault();
      e.target.blur();
    }
  });

  document.querySelectorAll('input[name="deliveryMethod"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      state.deliveryMethod = e.target.value;
      setStore(DELIVERY_KEY, state.deliveryMethod);
      syncCartSummary();
    });
  });

  dom.cartCustomerName?.addEventListener('input', (e) => {
    state.customerName = e.target.value;
    setStore(CUSTOMER_KEY, state.customerName);
    syncCartSummary();
  });

  dom.cartDeliveryZone?.addEventListener('input', (e) => {
    state.deliveryZone = e.target.value;
    setStore(ZONE_KEY, state.deliveryZone);
    syncCartSummary();
  });

  const shippingBindings = [
    [dom.shipName, 'name'],
    [dom.shipPhone, 'phone'],
    [dom.shipEmail, 'email'],
    [dom.shipAddress, 'address'],
    [dom.shipZip, 'zip'],
    [dom.shipState, 'state'],
    [dom.shipReferences, 'references']
  ];
  shippingBindings.forEach(([el, key]) => {
    if (!el) return;
    const evt = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evt, (e) => {
      state.shipping[key] = e.target.value;
      setStore(SHIPPING_KEY, state.shipping);
      if (dom.checkoutError) dom.checkoutError.hidden = true;
      if (dom.checkoutWaResult) dom.checkoutWaResult.hidden = true;
    });
  });

  dom.checkoutSubmitBtn?.addEventListener('click', handleCheckoutSubmit);

  dom.ytPlayBtn?.addEventListener('click', activateYoutubeFacade);
  dom.ytTriggerBtn?.addEventListener('click', activateYoutubeFacade);

  bindPackageButtons();

  dom.openCartBtn?.addEventListener('click', () => toggleDrawer(true));
  dom.mobileCartBar?.addEventListener('click', () => toggleDrawer(true));
  dom.closeCartBtn?.addEventListener('click', () => toggleDrawer(false));
  dom.cartOverlay?.addEventListener('click', () => toggleDrawer(false));
  dom.cartBrowseLink?.addEventListener('click', () => {
    if (dom.page === 'store') toggleDrawer(false);
  });
  dom.clearCartBtn?.addEventListener('click', () => {
    state.cart = [];
    setStore(CART_KEY, []);
    renderCart();
    announce('Carrito vaciado');
  });

  dom.eventForm?.addEventListener('submit', handleEventQuote);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dom.cartDrawer?.classList.contains('is-open')) toggleDrawer(false);
      if (dom.mobileNavDrawer && !dom.mobileNavDrawer.hidden) setMobileMenu(false);
    }
  });
}

const deferTask = (fn) => {
  if (typeof setTimeout === 'function') setTimeout(fn, 0);
  else fn();
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('link[rel="preload"][as="style"]').forEach((l) => { l.rel = 'stylesheet'; });
  syncNavbarScroll();
  renderCollaborators();

  if (dom.page === 'landing') {
    const initialQty = state.cart.reduce((s, i) => s + i.qty, 0);
    if (dom.headerCartCount) dom.headerCartCount.textContent = String(initialQty);
    bindEvents();

    deferTask(() => {
      hydrateSocialsAndFooter();
      renderCart();
      deferTask(() => {
        renderLandingFeatured();
      });
    });
    return;
  }

  hydrateSocialsAndFooter();

  if (dom.page === 'store') {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get('q') || '';
    if (initialQuery) {
      state.query = initialQuery;
      if (dom.headerSearch) dom.headerSearch.value = initialQuery;
      if (dom.catalogSearch) dom.catalogSearch.value = initialQuery;
    }
    renderStoreCatalog();
  }

  renderCart();
  bindEvents();
});
