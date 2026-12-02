'use strict';

/* 1. CONFIGURACIÓN CENTRAL DEL NEGOCIO */
const STORE = {
  name: 'Fx Pirotecnia',
  contactName: 'Ángel',
  whatsapp: '525579243593',
  phoneDisplay: '55 7924 3593',
  currency: 'MXN'
};

/* 2. CATÁLOGO DE PRODUCTOS FX PIROTECNIA */
const PRODUCTS = [
  {
    id: 'fx-cometas-chispitas',
    name: 'Cometas o chispitas',
    category: 'Infantil y Cracker',
    badge: 'Infantil · Luz',
    shots: 'Cebollitas',
    pricePiece: 130,
    pricePack: null,
    unitLabel: 'Por pieza',
    image: './img/cebollita.webp',
    alt: 'Cometas o chispitas — Cebollitas luminosas',
    inStock: true,
    isTempImage: false
  },
  {
    id: 'fx-r15',
    name: 'R15',
    category: 'Trueno',
    badge: 'Trueno',
    shots: 'Alto impacto',
    pricePiece: 120,
    pricePack: null,
    unitLabel: 'Por pieza',
    image: './img/bombillo-r-15.webp',
    alt: 'R15 — Pirotecnia de trueno',
    inStock: true,
    isTempImage: false
  },
  {
    id: 'fx-aranitas-cracker',
    name: 'Arañitas de cracker',
    category: 'Infantil y Cracker',
    badge: 'Imagen temporal',
    shots: 'Cracker de piso',
    pricePiece: 80,
    pricePack: null,
    unitLabel: 'Por pieza',
    image: './img/imagen-temporal.svg',
    alt: 'Arañitas de cracker — Imagen temporal pendiente de confirmar',
    inStock: true,
    isTempImage: true
  },
  {
    id: 'fx-adrenocromo',
    name: 'Adrenocromo',
    category: 'Trueno',
    badge: 'Trueno',
    shots: 'Detonación',
    pricePiece: 85,
    pricePack: null,
    unitLabel: 'Por pieza',
    image: './img/adrenocromo.webp',
    alt: 'Adrenocromo — Pirotecnia de trueno',
    inStock: true,
    isTempImage: false
  },
  {
    id: 'fx-mini-coronitas',
    name: 'Mini coronitas',
    category: 'Infantil y Cracker',
    badge: 'Imagen temporal',
    shots: 'Luz giratoria',
    pricePiece: 200,
    pricePack: null,
    unitLabel: 'Por pieza',
    image: './img/imagen-temporal.svg',
    alt: 'Mini coronitas — Imagen temporal pendiente de confirmar',
    inStock: true,
    isTempImage: true
  },
  {
    id: 'fx-crisantemos-2',
    name: 'Crisantemos 2"',
    category: 'Crisantemos',
    badge: 'Calibre 2"',
    shots: 'Bazuka 2 pulgadas',
    pricePiece: 50,
    pricePack: null,
    unitLabel: 'Por pieza',
    image: './img/bazuka-2-pulgadas.webp',
    alt: 'Crisantemos 2 pulgadas — Mortero bazuka 2 pulgadas',
    inStock: true,
    isTempImage: false
  },
  {
    id: 'fx-crisantemos-3',
    name: 'Crisantemos 3"',
    category: 'Crisantemos',
    badge: 'Calibre 3"',
    shots: 'Bazuka 3 pulgadas',
    pricePiece: 150,
    pricePack: null,
    unitLabel: 'Por pieza',
    image: './img/bazuka-3-pulgadas.webp',
    alt: 'Crisantemos 3 pulgadas — Mortero bazuka 3 pulgadas',
    inStock: true,
    isTempImage: false
  },
  {
    id: 'fx-crisantemos-4',
    name: 'Crisantemos 4"',
    category: 'Crisantemos',
    badge: 'Calibre 4"',
    shots: 'Bazuka 4 pulgadas',
    pricePiece: 250,
    pricePack: null,
    unitLabel: 'Por pieza',
    image: './img/bazuka-4-pulgadas.webp',
    alt: 'Crisantemos 4 pulgadas — Mortero bazuka 4 pulgadas',
    inStock: true,
    isTempImage: false
  },
  {
    id: 'fx-bateria-19',
    name: 'Batería 19 crisantemos',
    category: 'Baterías',
    badge: '19 Tiros',
    shots: '19 Tiros',
    pricePiece: 1450,
    pricePack: null,
    unitLabel: 'Por pieza',
    image: './img/bateria 19 tiros.webp',
    alt: 'Batería 19 crisantemos de 19 tiros',
    inStock: true,
    isTempImage: false
  },
  {
    id: 'fx-bateria-36',
    name: 'Batería 36 crisantemos',
    category: 'Baterías',
    badge: '36 Tiros',
    shots: '36 Tiros',
    pricePiece: 1950,
    pricePack: null,
    unitLabel: 'Por pieza',
    image: './img/bateria 36 tiros.webp',
    alt: 'Batería 36 crisantemos de 36 tiros',
    inStock: true,
    isTempImage: false
  }
];

/* 3. PAQUETES ARMADOS (OPCIONAL — VACÍO MIENTRAS NO SE DEFINAN COMBOS) */
const COMBOS = [];

/* 4. ESTADO GLOBAL Y REFERENCIAS DOM */
const CART_KEY = 'fx_pirotecnia_demo1_cart_v1';
const DELIVERY_KEY = 'fx_pirotecnia_demo1_delivery_v1';
const CUSTOMER_KEY = 'fx_pirotecnia_demo1_customer_v1';
const $ = (id) => document.getElementById(id);

const getStore = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
};
const setStore = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* noop */ }
};

const state = {
  category: 'Todos',
  query: '',
  modes: {},
  cardQty: {},
  cart: Array.isArray(getStore(CART_KEY, [])) ? getStore(CART_KEY, []) : [],
  deliveryMethod: getStore(DELIVERY_KEY, 'Punto a convenir'),
  customerName: typeof getStore(CUSTOMER_KEY, '') === 'string' ? getStore(CUSTOMER_KEY, '') : '',
  lastFocused: null
};

const dom = {
  announcer: $('sr-announcer'),
  headerSearch: $('header-search'),
  catalogSearch: $('catalog-search'),
  categoryPills: $('category-pills'),
  catalogSection: $('catalogo'),
  productGrid: $('product-grid'),
  catalogCount: $('catalog-count'),
  catalogEmpty: $('catalog-empty'),
  resetFiltersBtn: $('reset-filters-btn'),
  combosGrid: $('combos-grid'),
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
  cartTotalAmount: $('cart-total-amount'),
  cartWhatsappBtn: $('cart-whatsapp-btn'),
  cartBrowseLink: $('cart-browse-link'),
  headerCartCount: $('header-cart-count'),
  mobileCartBar: $('mobile-cart-bar'),
  mobileCartSummary: $('mobile-cart-summary')
};

/* 5. UTILIDADES */
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (v) => String(v || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const clampInt = (v, min, max) => {
  const n = parseInt(String(v), 10);
  if (Number.isNaN(n)) return null;
  return Math.min(max, Math.max(min, n));
};
const money = (n) => `$${Number(n).toLocaleString('es-MX')} ${STORE.currency}`;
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
  return state.cart
    .filter((i) => i.id === productId)
    .reduce((sum, i) => sum + i.qty, 0);
}

/* 6. INYECCIÓN DE DATOS DESDE `STORE` */
function hydrateStore() {
  document.querySelectorAll('[data-store-name]').forEach((el) => {
    el.textContent = STORE.name;
  });
  const year = $('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
  if (dom.cartCustomerName && state.customerName) {
    dom.cartCustomerName.value = state.customerName;
  }
}

/* 7. CATÁLOGO Y FILTROS SINCRONIZADOS */
function updateCardCartBadges() {
  if (!dom.productGrid) return;
  dom.productGrid.querySelectorAll('.product-card').forEach((card) => {
    const id = card.dataset.productId;
    const chip = card.querySelector('[data-in-cart-chip]');
    if (!chip) return;
    const count = getProductCartQty(id);
    chip.hidden = count <= 0;
    if (count > 0) {
      chip.textContent = `${count} en carrito`;
    }
  });
}

function renderProducts() {
  const q = norm(state.query);
  const items = PRODUCTS.filter((p) => {
    if (state.category !== 'Todos' && p.category !== state.category) return false;
    return !q || norm(`${p.name} ${p.category} ${p.badge} ${p.shots}`).includes(q);
  });

  dom.catalogCount.textContent = `${items.length} ${items.length === 1 ? 'producto' : 'productos'}`;
  dom.catalogEmpty.hidden = items.length > 0;
  if (!items.length) { dom.productGrid.innerHTML = ''; return; }

  dom.productGrid.innerHTML = items.map((p) => {
    const hasPack = Boolean(p.pricePack);
    const mode = hasPack && state.modes[p.id] === 'pack' ? 'pack' : 'piece';
    const price = mode === 'pack' ? p.pricePack : p.pricePiece;
    const unit = mode === 'pack' ? p.packLabel : (p.unitLabel || 'Por pieza');
    const off = p.inStock ? '' : 'disabled';
    const cardQty = state.cardQty[p.id] || 1;
    const inCart = getProductCartQty(p.id);
    const mediaClass = p.isTempImage ? 'product-media product-media--temp' : 'product-media';
    const badgeClass = p.isTempImage ? 'tech-badge tech-badge--temp' : 'tech-badge';
    const toggleHtml = hasPack ? `
        <div class="presentation-toggle" role="group" aria-label="Presentación de ${esc(p.name)}">
          <button type="button" class="toggle-btn ${mode === 'piece' ? 'is-selected' : ''}" data-action="mode" data-mode="piece" data-id="${esc(p.id)}" aria-pressed="${mode === 'piece'}" ${off}>Pieza</button>
          <button type="button" class="toggle-btn ${mode === 'pack' ? 'is-selected' : ''}" data-action="mode" data-mode="pack" data-id="${esc(p.id)}" aria-pressed="${mode === 'pack'}" ${p.inStock ? '' : 'disabled'}>Paquete</button>
        </div>` : '';

    return `<article class="product-card" data-product-id="${esc(p.id)}">
      <div class="${mediaClass}">
        <img src="${esc(p.image)}" alt="${esc(p.alt)}" width="800" height="600" loading="lazy" decoding="async" />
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
  }).join('');
}

function scrollToCatalogIfNeeded() {
  if (!dom.catalogSection || dom.catalogSection.getBoundingClientRect().top >= 0) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  dom.catalogSection.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

function setSearchQuery(value, fromHeader) {
  state.query = value;
  if (dom.headerSearch && dom.headerSearch.value !== value) dom.headerSearch.value = value;
  if (dom.catalogSearch && dom.catalogSearch.value !== value) dom.catalogSearch.value = value;
  renderProducts();
  if (fromHeader && value.trim()) scrollToCatalogIfNeeded();
}

function setCategory(cat) {
  state.category = cat;
  dom.categoryPills.querySelectorAll('.filter-pill').forEach((pill) => {
    const active = pill.dataset.category === cat;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', String(active));
  });
  renderProducts();
  scrollToCatalogIfNeeded();
}

/* 8. RENDERIZADO DE COMBOS (OPCIONAL) */
function renderCombos() {
  if (!dom.combosGrid || !COMBOS.length) return;
  dom.combosGrid.innerHTML = COMBOS.map((c) => `
    <article class="combo-card ${c.featured ? 'combo-card--featured' : ''}">
      <div class="combo-top"><span class="combo-badge">${esc(c.badge)}</span></div>
      <div>
        <h3 class="combo-title">${esc(c.name)}</h3>
        <p class="combo-subtitle">${esc(c.subtitle)}</p>
      </div>
      <ul class="combo-items">${c.itemsList.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>
      <div class="combo-footer">
        <span class="combo-price">${money(c.price)}</span>
        <button type="button" class="btn btn-primary btn-full" data-action="add-combo" data-id="${esc(c.id)}">Agregar combo al carrito</button>
      </div>
    </article>`).join('');
}

/* 9. CARRITO, LOCALSTORAGE Y WHATSAPP */
function addToCart(entry, quantity = 1) {
  const qty = Math.max(1, parseInt(String(quantity), 10) || 1);
  const existing = state.cart.find((i) => i.key === entry.key);
  if (existing) existing.qty = Math.min(9999, existing.qty + qty);
  else state.cart.push({ ...entry, qty: Math.min(9999, qty) });
  setStore(CART_KEY, state.cart);
  renderCart();
  if (dom.headerCartCount) {
    dom.headerCartCount.classList.remove('is-popping');
    void dom.headerCartCount.offsetWidth;
    dom.headerCartCount.classList.add('is-popping');
  }
  announce(`Agregado al carrito: ${qty}x ${entry.name}`);
}

function flashBtn(btn, defaultLabel, addedLabel = '✓ Agregado') {
  btn.dataset.origText = btn.dataset.origText || defaultLabel;
  btn.textContent = addedLabel;
  btn.classList.add('is-added');
  clearTimeout(btn._t);
  btn._t = setTimeout(() => {
    btn.textContent = btn.dataset.origText;
    btn.classList.remove('is-added');
  }, 1200);
}

function buildWhatsappMessage(amountTotal) {
  const qtyTotal = state.cart.reduce((s, i) => s + i.qty, 0);
  const lines = [
    `Hola *${STORE.name}* (${STORE.contactName}), quiero realizar el siguiente pedido:`,
    '',
    ...state.cart.map((i) => `• ${i.qty}x ${i.name} (${money(i.unitPrice)} c/u) — ${money(i.unitPrice * i.qty)}`),
    '',
    `*Total de piezas:* ${qtyTotal}`,
    `*Total estimado:* ${money(amountTotal)}`,
    `*Modalidad:* ${state.deliveryMethod}`
  ];

  const cleanName = state.customerName.trim();
  if (cleanName) lines.push(`*Cliente:* ${cleanName}`);

  lines.push('', '¿Me confirman disponibilidad y horario de entrega?');
  return lines.join('\n');
}

function syncCartSummary() {
  const qtyTotal = state.cart.reduce((s, i) => s + i.qty, 0);
  const amountTotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const has = qtyTotal > 0;

  dom.headerCartCount.textContent = String(qtyTotal);
  dom.cartDrawerCount.textContent = `${qtyTotal} ${qtyTotal === 1 ? 'pieza' : 'piezas'}`;
  dom.cartTotalAmount.textContent = money(amountTotal);
  dom.cartEmpty.hidden = has;
  dom.cartFooter.hidden = !has;
  dom.clearCartBtn.hidden = !has;
  dom.mobileCartBar.hidden = !has;
  document.body.classList.toggle('has-mobile-cart-bar', has);

  if (has) {
    dom.mobileCartSummary.textContent = `Ver carrito (${qtyTotal} ${qtyTotal === 1 ? 'pza' : 'pzas'}) — ${money(amountTotal)}`;
    dom.cartWhatsappBtn.href = waUrl(buildWhatsappMessage(amountTotal));
  } else {
    dom.cartWhatsappBtn.href = '#';
  }

  updateCardCartBadges();
}

function renderCart() {
  syncCartSummary();

  dom.cartItemsList.innerHTML = state.cart.map((i) => `
    <li class="cart-item" data-cart-key="${esc(i.key)}">
      <div class="cart-item-top">
        <div>
          <h3 class="cart-item-name">${esc(i.name)}</h3>
          <div class="cart-item-meta">${esc(i.presentationLabel)} · ${money(i.unitPrice)} c/u</div>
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
        <span class="cart-item-subtotal" data-subtotal>${money(i.unitPrice * i.qty)}</span>
      </div>
    </li>`).join('');

  document.querySelectorAll('input[name="deliveryMethod"]').forEach((r) => {
    r.checked = r.value === state.deliveryMethod;
  });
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

/* 10. EVENTOS E INICIALIZACIÓN */
function bindEvents() {
  dom.headerSearch?.addEventListener('input', (e) => setSearchQuery(e.target.value, true));
  dom.catalogSearch?.addEventListener('input', (e) => setSearchQuery(e.target.value, false));
  dom.categoryPills.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (pill?.dataset.category) setCategory(pill.dataset.category);
  });
  dom.resetFiltersBtn?.addEventListener('click', () => { setSearchQuery('', false); setCategory('Todos'); });

  dom.productGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id, mode } = btn.dataset;
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    const card = btn.closest('.product-card');

    if (action === 'mode') {
      const activeMode = mode === 'pack' && product.pricePack ? 'pack' : 'piece';
      state.modes[id] = activeMode;
      card.querySelectorAll('.toggle-btn').forEach((t) => {
        const sel = t.dataset.mode === activeMode;
        t.classList.toggle('is-selected', sel);
        t.setAttribute('aria-pressed', String(sel));
      });
      card.querySelector('[data-price-display]').textContent = money(activeMode === 'pack' ? product.pricePack : product.pricePiece);
      card.querySelector('[data-unit-display]').textContent = activeMode === 'pack' ? product.packLabel : (product.unitLabel || 'Por pieza');
    } else if (action === 'card-qty-inc' && product.inStock) {
      const next = Math.min(999, (state.cardQty[id] || 1) + 1);
      state.cardQty[id] = next;
      const input = card.querySelector('input[data-action="card-qty-input"]');
      if (input) input.value = String(next);
    } else if (action === 'card-qty-dec' && product.inStock) {
      const next = Math.max(1, (state.cardQty[id] || 1) - 1);
      state.cardQty[id] = next;
      const input = card.querySelector('input[data-action="card-qty-input"]');
      if (input) input.value = String(next);
    } else if (action === 'add-product' && product.inStock) {
      const activeMode = state.modes[id] === 'pack' && product.pricePack ? 'pack' : 'piece';
      const qtyInput = card.querySelector('input[data-action="card-qty-input"]');
      const qty = clampInt(qtyInput ? qtyInput.value : state.cardQty[id], 1, 999) || 1;
      addToCart({
        key: `${product.id}::${activeMode}`,
        id: product.id,
        name: product.name,
        presentation: activeMode,
        presentationLabel: activeMode === 'pack' ? product.packLabel : (product.unitLabel || 'Por pieza'),
        unitPrice: activeMode === 'pack' ? product.pricePack : product.pricePiece
      }, qty);
      state.cardQty[id] = 1;
      if (qtyInput) qtyInput.value = '1';
      flashBtn(btn, '+ Agregar', qty > 1 ? `✓ +${qty} pzas` : '✓ Agregado');
    }
  });

  dom.productGrid.addEventListener('input', (e) => {
    const input = e.target.closest('input[data-action="card-qty-input"]');
    if (!input) return;
    const val = clampInt(input.value, 1, 999);
    if (val !== null) state.cardQty[input.dataset.id] = val;
  });

  dom.productGrid.addEventListener('change', (e) => {
    const input = e.target.closest('input[data-action="card-qty-input"]');
    if (!input) return;
    const val = clampInt(input.value, 1, 999) || 1;
    state.cardQty[input.dataset.id] = val;
    input.value = String(val);
  });

  dom.combosGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action="add-combo"]');
    if (!btn) return;
    const combo = COMBOS.find((c) => c.id === btn.dataset.id);
    if (!combo) return;
    addToCart({ key: `${combo.id}::combo`, id: combo.id, name: combo.name, presentation: 'combo', presentationLabel: 'Paquete armado', unitPrice: combo.price }, 1);
    flashBtn(btn, 'Agregar combo al carrito');
  });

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
    if (subEl) subEl.textContent = money(state.cart[idx].unitPrice * val);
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

  dom.openCartBtn.addEventListener('click', () => toggleDrawer(true));
  dom.mobileCartBar.addEventListener('click', () => toggleDrawer(true));
  dom.closeCartBtn.addEventListener('click', () => toggleDrawer(false));
  dom.cartOverlay.addEventListener('click', () => toggleDrawer(false));
  dom.cartBrowseLink?.addEventListener('click', () => toggleDrawer(false));
  dom.clearCartBtn.addEventListener('click', () => { state.cart = []; setStore(CART_KEY, []); renderCart(); announce('Carrito vaciado'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dom.cartDrawer.classList.contains('is-open')) toggleDrawer(false); });
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateStore();
  renderProducts();
  renderCombos();
  renderCart();
  bindEvents();
});
