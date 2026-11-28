(() => {
  'use strict';

  // --- Menu & Combo Catalog ---
  const MENU_ITEMS = [
    {
      id: 'hunter-wagyu',
      name: 'The Double Ember Wagyu',
      category: 'burgers',
      price: 1450,
      rating: 4.9,
      prepTime: '14 min',
      calories: '790 kcal',
      image: 'download.jpeg',
      description: 'Double dry-aged Wagyu patties, smoked cheddar, caramelized shallots, house truffle aioli on toasted brioche.',
      badges: ['Bestseller', 'Double'],
      tags: ['bestseller', 'double'],
      customizable: true
    },
    {
      id: 'smokehouse-smash',
      name: 'Smokehouse Bacon Smash',
      category: 'burgers',
      price: 1320,
      rating: 4.8,
      prepTime: '12 min',
      calories: '740 kcal',
      image: 'images/hero-burger.jpg',
      description: 'Crispy cast-iron smashed beef, smoky beef bacon strips, aged cheddar, dill pickles, and hickory BBQ glaze.',
      badges: ['Chef Pick'],
      tags: ['bestseller', 'double'],
      customizable: true
    },
    {
      id: 'jalapeno-inferno',
      name: 'Jalapeño Inferno Melt',
      category: 'burgers',
      price: 1250,
      rating: 4.8,
      prepTime: '12 min',
      calories: '690 kcal',
      image: 'images/hero-burger.jpg',
      description: 'Seared beef patty, pepper jack cheese, fire-roasted jalapeños, crispy onion strings, and chipotle ember sauce.',
      badges: ['Spicy'],
      tags: ['spicy'],
      customizable: true
    },
    {
      id: 'nashville-heat',
      name: 'Nashville Hot Crunch',
      category: 'chicken',
      price: 1120,
      rating: 4.9,
      prepTime: '13 min',
      calories: '650 kcal',
      image: 'images/spicy-chicken.jpg',
      description: 'Buttermilk-brined crispy chicken thigh glazed in Nashville chili oil, purple slaw, dill pickles, and comeback mayo.',
      badges: ['Bestseller', 'Spicy'],
      tags: ['bestseller', 'spicy'],
      customizable: true
    },
    {
      id: 'honey-butter-chix',
      name: 'Honey Butter Crispy Bird',
      category: 'chicken',
      price: 1080,
      rating: 4.7,
      prepTime: '12 min',
      calories: '610 kcal',
      image: 'images/spicy-chicken.jpg',
      description: 'Golden-fried chicken breast brushed with warm wildflower honey butter, crisp iceberg, and garlic herb ranch.',
      badges: ['Crispy'],
      tags: ['bestseller'],
      customizable: true
    },
    {
      id: 'truffle-halloumi',
      name: 'Golden Halloumi & Avocado',
      category: 'burgers',
      price: 1150,
      rating: 4.6,
      prepTime: '10 min',
      calories: '540 kcal',
      image: 'download.jpeg',
      description: 'Char-grilled halloumi slab, smashed avocado, pickled red onions, baby arugula, and roasted garlic aioli.',
      badges: ['Veg Friendly'],
      tags: ['veg'],
      customizable: true
    },
    {
      id: 'truffle-loaded-fries',
      name: 'Truffle Parmesan Loaded Fries',
      category: 'sides',
      price: 680,
      rating: 4.9,
      prepTime: '8 min',
      calories: '480 kcal',
      image: 'images/loaded-fries.jpg',
      description: 'Hand-cut skin-on fries tossed in black truffle oil, aged parmesan snow, molten cheddar drizzle, and herbs.',
      badges: ['Bestseller', 'Veg'],
      tags: ['bestseller', 'veg'],
      customizable: false
    },
    {
      id: 'fire-fries',
      name: 'Hunter Animal-Style Fries',
      category: 'sides',
      price: 750,
      rating: 4.8,
      prepTime: '9 min',
      calories: '560 kcal',
      image: 'images/loaded-fries.jpg',
      description: 'Crispy fries loaded with chopped smash beef, melted American cheese, caramelized onions, and signature sauce.',
      badges: ['Spicy'],
      tags: ['spicy'],
      customizable: false
    },
    {
      id: 'caramel-pretzel-shake',
      name: 'Salted Caramel & Belgian Fudge Shake',
      category: 'drinks',
      price: 590,
      rating: 4.9,
      prepTime: '5 min',
      calories: '430 kcal',
      image: 'images/shakes.jpg',
      description: 'Hand-spun Madagascar vanilla & Belgian cocoa gelato topped with salted caramel drizzle and whipped cream.',
      badges: ['Bestseller', 'Veg'],
      tags: ['bestseller', 'veg'],
      customizable: false
    }
  ];

  const COMBOS = [
    {
      id: 'combo-hunter-duo',
      name: "The Hunter's Feast Combo",
      price: 1990,
      originalPrice: 2420,
      saveText: 'Save Rs. 430',
      image: 'images/hero-burger.jpg',
      description: 'Double Ember Wagyu Burger + Truffle Parmesan Fries + Salted Caramel Shake.'
    },
    {
      id: 'combo-nashville-heat',
      name: 'Nashville Crunch Box',
      price: 1650,
      originalPrice: 1990,
      saveText: 'Save Rs. 340',
      image: 'images/spicy-chicken.jpg',
      description: 'Nashville Hot Crunch Burger + Animal-Style Fries + Chilled Craft Cola.'
    },
    {
      id: 'combo-squad-pack',
      name: 'Squad Hunt (4-Person Box)',
      price: 4990,
      originalPrice: 5950,
      saveText: 'Save 16%',
      image: 'download.jpeg',
      description: '2x Double Ember Wagyu + 2x Nashville Hot Crunch + 2x Loaded Fries + 4x Drinks.'
    }
  ];

  const CUSTOMIZER_CONFIG = {
    sizes: [
      { label: 'Standard', delta: 0 },
      { label: 'Double Patty', delta: 450 },
      { label: 'Monster Triple', delta: 850 }
    ],
    spices: ['Mild', 'Medium Flame', 'Hunter Hot 🔥'],
    addons: [
      { id: 'bacon', label: 'Crispy Beef Bacon', price: 280 },
      { id: 'cheese', label: 'Extra Aged Cheddar', price: 150 },
      { id: 'truffle', label: 'Black Truffle Aioli', price: 160 },
      { id: 'egg', label: 'Sunny Fried Egg', price: 150 },
      { id: 'jalapeno', label: 'Roasted Jalapeños', price: 100 },
      { id: 'combo-up', label: 'Make Combo (Fries + Shake)', price: 650 }
    ]
  };

  const PROMO_CODES = {
    HUNT15: { type: 'percent', value: 15, label: '15% OFF applied' },
    BURGER20: { type: 'percent', value: 20, label: '20% OFF VIP discount applied' },
    FREEDEL: { type: 'free_delivery', value: 0, label: 'Free delivery applied' }
  };

  const ORDER_STAGES = [
    { title: 'Order Confirmed', desc: 'Kitchen ticket printed' },
    { title: 'On the Cast Iron', desc: 'Searing patties fresh' },
    { title: 'Packing & Check', desc: 'Sealing fries & sauces' },
    { title: 'On the Way / Ready', desc: 'Hot to your doorstep' }
  ];

  // --- Persistent App State ---
  const STORAGE_KEYS = {
    cart: 'bh_cart_v2',
    bookings: 'bh_bookings_v2',
    orders: 'bh_orders_v2',
    promo: 'bh_promo_v2',
    fulfillment: 'bh_fulfillment_v2'
  };

  const state = {
    cart: loadJSON(STORAGE_KEYS.cart, []),
    bookings: loadJSON(STORAGE_KEYS.bookings, []),
    orders: loadJSON(STORAGE_KEYS.orders, []),
    promoCode: localStorage.getItem(STORAGE_KEYS.promo) || '',
    fulfillment: localStorage.getItem(STORAGE_KEYS.fulfillment) || 'delivery',
    activeCategory: 'all',
    activeTag: 'all',
    searchQuery: '',
    sortBy: 'featured',
    customizingItem: null,
    customizerState: {
      sizeIdx: 0,
      spiceIdx: 1,
      addons: new Set(),
      qty: 1
    }
  };

  // --- Helpers ---
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(state.bookings));
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(state.orders));
    localStorage.setItem(STORAGE_KEYS.promo, state.promoCode);
    localStorage.setItem(STORAGE_KEYS.fulfillment, state.fulfillment);
  }

  function formatRs(amount) {
    return `Rs. ${Math.round(amount).toLocaleString('en-PK')}`;
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = '0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  }

  // --- DOM Elements ---
  const menuGrid = document.getElementById('menu-grid');
  const menuEmpty = document.getElementById('menu-empty');
  const combosGrid = document.getElementById('combos-grid');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartBadge = document.getElementById('cart-badge');
  const cartItemSummary = document.getElementById('cart-item-summary');
  const floatingCartBar = document.getElementById('floating-cart-bar');
  const customizerModal = document.getElementById('customizer-modal');
  const checkoutModal = document.getElementById('checkout-modal');
  const ticketModal = document.getElementById('ticket-modal');

  // --- Render Combos ---
  function renderCombos() {
    combosGrid.innerHTML = COMBOS.map((combo) => `
      <article class="combo-card">
        <div class="combo-media">
          <img src="${combo.image}" alt="${escapeHTML(combo.name)}" loading="lazy" />
          <span class="save-pill">${escapeHTML(combo.saveText)}</span>
        </div>
        <div class="combo-body">
          <h3>${escapeHTML(combo.name)}</h3>
          <p>${escapeHTML(combo.description)}</p>
          <div class="combo-footer">
            <div class="price-stack">
              <span class="price-now">${formatRs(combo.price)}</span>
              <span class="price-old">${formatRs(combo.originalPrice)}</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm add-combo-btn" data-combo-id="${combo.id}">
              + Add Combo
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  // --- Render Menu ---
  function getFilteredMenu() {
    let items = MENU_ITEMS.filter((item) => {
      const catMatch = state.activeCategory === 'all' || item.category === state.activeCategory;
      const tagMatch = state.activeTag === 'all' || item.tags.includes(state.activeTag);
      const q = state.searchQuery.trim().toLowerCase();
      const searchMatch = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
      return catMatch && tagMatch && searchMatch;
    });

    if (state.sortBy === 'price-asc') {
      items = [...items].sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
      items = [...items].sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'rating') {
      items = [...items].sort((a, b) => b.rating - a.rating);
    }
    return items;
  }

  function renderMenu() {
    const items = getFilteredMenu();
    if (!items.length) {
      menuGrid.innerHTML = '';
      menuEmpty.classList.remove('hidden');
      return;
    }

    menuEmpty.classList.add('hidden');
    menuGrid.innerHTML = items.map((item) => `
      <article class="menu-card">
        <div class="menu-card-media">
          <img src="${item.image}" alt="${escapeHTML(item.name)}" loading="lazy" />
          <div class="menu-badges">
            ${item.badges.map((b) => `<span class="item-badge ${b === 'Spicy' ? 'hot' : ''}">${escapeHTML(b)}</span>`).join('')}
          </div>
          <span class="rating-pill">★ ${item.rating.toFixed(1)}</span>
        </div>
        <div class="menu-card-body">
          <div class="menu-card-top">
            <h3>${escapeHTML(item.name)}</h3>
            <span class="menu-price">${formatRs(item.price)}</span>
          </div>
          <p class="menu-card-desc">${escapeHTML(item.description)}</p>
          <div class="menu-meta">⏱ ${item.prepTime} &bull; 🔥 ${item.calories}</div>
          <div class="menu-card-actions">
            ${item.customizable
              ? `<button type="button" class="btn btn-outline btn-sm customize-btn" data-id="${item.id}">Customize</button>`
              : `<button type="button" class="btn btn-outline btn-sm quick-add-btn" data-id="${item.id}">Quick View</button>`}
            <button type="button" class="btn btn-primary btn-sm quick-add-btn" data-id="${item.id}">+ Add</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  // --- Cart Operations ---
  function addToCart(entry) {
    const existing = state.cart.find((c) => c.key === entry.key);
    if (existing) {
      existing.qty += entry.qty;
    } else {
      state.cart.push(entry);
    }
    saveState();
    renderCart();
    showToast(`Added ${entry.name} to your order!`);
  }

  function quickAddById(id) {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;
    addToCart({
      key: `${item.id}::default`,
      id: item.id,
      name: item.name,
      image: item.image,
      unitPrice: item.price,
      qty: 1,
      optionsText: item.customizable ? 'Standard • Medium Flame' : 'Regular portion'
    });
  }

  function addComboById(comboId) {
    const combo = COMBOS.find((c) => c.id === comboId);
    if (!combo) return;
    addToCart({
      key: `${combo.id}::combo`,
      id: combo.id,
      name: combo.name,
      image: combo.image,
      unitPrice: combo.price,
      qty: 1,
      optionsText: 'Combo Deal'
    });
  }

  function calculateTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const promo = PROMO_CODES[state.promoCode];
    let discount = 0;

    if (promo && promo.type === 'percent') {
      discount = Math.round((subtotal * promo.value) / 100);
    }

    let deliveryFee = 0;
    if (state.fulfillment === 'delivery' && subtotal > 0) {
      const freeByThreshold = subtotal >= 2500;
      const freeByPromo = promo && promo.type === 'free_delivery';
      deliveryFee = freeByThreshold || freeByPromo ? 0 : 180;
    }

    const total = Math.max(0, subtotal - discount + deliveryFee);
    return { subtotal, discount, deliveryFee, total };
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const totals = calculateTotals();

    cartBadge.textContent = totalCount;
    cartItemSummary.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'} added`;

    document.getElementById('floating-cart-count').textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'}`;
    document.getElementById('floating-cart-total').textContent = formatRs(totals.total);
    floatingCartBar.classList.toggle('hidden', totalCount === 0);

    document.querySelectorAll('.fulfill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.type === state.fulfillment);
    });

    if (!state.cart.length) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <p style="font-size:2rem;margin-bottom:8px;">🍔</p>
          <p><strong>Your order bag is empty</strong></p>
          <p class="muted-small" style="margin-top:4px;">Add smash burgers, crispy chicken, or loaded fries from the menu.</p>
        </div>
      `;
    } else {
      cartItemsContainer.innerHTML = state.cart.map((item, idx) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${escapeHTML(item.name)}" />
          <div>
            <div class="cart-item-head">
              <h4>${escapeHTML(item.name)}</h4>
              <strong style="color:var(--amber);white-space:nowrap;">${formatRs(item.unitPrice * item.qty)}</strong>
            </div>
            <p class="cart-item-options">${escapeHTML(item.optionsText)}</p>
            <div class="cart-item-bottom">
              <div class="mini-stepper">
                <button type="button" class="cart-dec" data-index="${idx}" aria-label="Decrease">−</button>
                <span>${item.qty}</span>
                <button type="button" class="cart-inc" data-index="${idx}" aria-label="Increase">+</button>
              </div>
              <button type="button" class="remove-item-btn" data-index="${idx}">Remove</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    document.getElementById('summary-subtotal').textContent = formatRs(totals.subtotal);
    const discountRow = document.getElementById('discount-row');
    discountRow.classList.toggle('hidden', totals.discount === 0);
    document.getElementById('summary-discount').textContent = `-${formatRs(totals.discount)}`;

    const deliveryEl = document.getElementById('summary-delivery');
    if (state.fulfillment === 'pickup') {
      deliveryEl.textContent = 'Free (Self Pickup)';
    } else if (totals.deliveryFee === 0 && totals.subtotal > 0) {
      deliveryEl.textContent = 'FREE';
    } else {
      deliveryEl.textContent = formatRs(totals.deliveryFee);
    }

    document.getElementById('summary-total').textContent = formatRs(totals.total);
    document.getElementById('proceed-checkout-btn').disabled = state.cart.length === 0;
  }

  function openCart() {
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
  }

  // --- Customizer Modal ---
  function openCustomizer(id) {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;
    state.customizingItem = item;
    state.customizerState = { sizeIdx: 0, spiceIdx: 1, addons: new Set(), qty: 1 };

    document.getElementById('cust-img').src = item.image;
    document.getElementById('cust-cat').textContent = item.category === 'chicken' ? 'Crispy Chicken' : 'Smash Burger';
    document.getElementById('cust-title').textContent = item.name;
    document.getElementById('cust-desc').textContent = item.description;
    document.getElementById('cust-notes').value = '';

    renderCustomizerOptions();
    customizerModal.classList.add('open');
    customizerModal.setAttribute('aria-hidden', 'false');
  }

  function closeCustomizer() {
    customizerModal.classList.remove('open');
    customizerModal.setAttribute('aria-hidden', 'true');
  }

  function renderCustomizerOptions() {
    const item = state.customizingItem;
    if (!item) return;

    document.getElementById('cust-size-options').innerHTML = CUSTOMIZER_CONFIG.sizes.map((s, idx) => `
      <button type="button" class="cust-option-btn ${state.customizerState.sizeIdx === idx ? 'active' : ''}" data-size-idx="${idx}">
        ${s.label} ${s.delta > 0 ? `(+${formatRs(s.delta)})` : ''}
      </button>
    `).join('');

    document.getElementById('cust-spice-options').innerHTML = CUSTOMIZER_CONFIG.spices.map((sp, idx) => `
      <button type="button" class="cust-option-btn ${state.customizerState.spiceIdx === idx ? 'active' : ''}" data-spice-idx="${idx}">
        ${sp}
      </button>
    `).join('');

    document.getElementById('cust-addons-options').innerHTML = CUSTOMIZER_CONFIG.addons.map((addon) => `
      <label class="addon-label">
        <span>
          <input type="checkbox" class="addon-check" value="${addon.id}" ${state.customizerState.addons.has(addon.id) ? 'checked' : ''} />
          ${addon.label}
        </span>
        <strong style="color:var(--amber);">+${formatRs(addon.price)}</strong>
      </label>
    `).join('');

    updateCustomizerPrice();
  }

  function updateCustomizerPrice() {
    const item = state.customizingItem;
    if (!item) return;
    const sizeDelta = CUSTOMIZER_CONFIG.sizes[state.customizerState.sizeIdx].delta;
    let addonsSum = 0;
    state.customizerState.addons.forEach((aid) => {
      const found = CUSTOMIZER_CONFIG.addons.find((a) => a.id === aid);
      if (found) addonsSum += found.price;
    });
    const unitPrice = item.price + sizeDelta + addonsSum;
    const total = unitPrice * state.customizerState.qty;
    document.getElementById('cust-qty-val').textContent = state.customizerState.qty;
    document.getElementById('cust-submit-btn').textContent = `Add to Order • ${formatRs(total)}`;
  }

  // --- Checkout & Orders ---
  function openCheckout() {
    if (!state.cart.length) {
      showToast('Add at least one item before checkout.');
      return;
    }
    const totals = calculateTotals();
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    const isDelivery = state.fulfillment === 'delivery';

    document.getElementById('chk-address-group').classList.toggle('hidden', !isDelivery);
    document.getElementById('chk-address').required = isDelivery;
    document.getElementById('checkout-summary-pill').innerHTML = `
      <span><strong>${count} items</strong> &bull; ${isDelivery ? '🛵 Home Delivery' : '🏪 Self Pickup'}</span>
      <strong style="color:var(--amber);font-size:1.05rem;">${formatRs(totals.total)}</strong>
    `;

    closeCart();
    checkoutModal.classList.add('open');
    checkoutModal.setAttribute('aria-hidden', 'false');
  }

  function closeCheckout() {
    checkoutModal.classList.remove('open');
    checkoutModal.setAttribute('aria-hidden', 'true');
  }

  function showTicketModal(html) {
    document.getElementById('ticket-content').innerHTML = html;
    ticketModal.classList.add('open');
    ticketModal.setAttribute('aria-hidden', 'false');
  }

  function closeTicketModal() {
    ticketModal.classList.remove('open');
    ticketModal.setAttribute('aria-hidden', 'true');
  }

  // --- Table Reservations (Book Now) ---
  function renderBookings() {
    const listEl = document.getElementById('saved-bookings-list');
    document.getElementById('booking-count-badge').textContent = state.bookings.length;

    if (!state.bookings.length) {
      listEl.innerHTML = `<p class="muted-small">No tables reserved yet. Fill the form to get an instant confirmation pass.</p>`;
      return;
    }

    listEl.innerHTML = state.bookings.map((b) => `
      <div class="booking-ticket-item">
        <div>
          <strong>${escapeHTML(b.id)} &bull; ${escapeHTML(b.date)} at ${escapeHTML(b.time)}</strong>
          <span>${escapeHTML(b.guests)} Guests &bull; ${escapeHTML(b.zone)} (${escapeHTML(b.occasion)})</span>
        </div>
        <button type="button" class="cancel-booking-btn" data-booking-id="${b.id}">Cancel</button>
      </div>
    `).join('');
  }

  // --- Order Tracker ---
  function renderTracker(orderToShow) {
    const container = document.getElementById('active-order-view');
    const order = orderToShow || state.orders[0];

    if (!order) {
      container.innerHTML = `
        <p class="muted-small">No active orders yet. Place an order from the menu above to watch live grill-to-door tracking here!</p>
      `;
      return;
    }

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center;">
        <div>
          <strong style="color:var(--amber);font-size:1.08rem;">Order #${escapeHTML(order.id)}</strong>
          <span class="muted-small" style="margin-left:10px;">${escapeHTML(order.customerName)} &bull; ${order.fulfillment === 'delivery' ? '🛵 Delivery' : '🏪 Pickup'}</span>
        </div>
        <strong style="color:var(--text);">${formatRs(order.total)}</strong>
      </div>

      <div class="tracker-steps">
        ${ORDER_STAGES.map((st, idx) => `
          <div class="tracker-step ${idx < order.stage ? 'done' : ''} ${idx === order.stage ? 'current' : ''}">
            <small style="color:var(--amber);font-weight:700;">Step ${idx + 1}</small>
            <strong>${st.title}</strong>
            <span>${st.desc}</span>
          </div>
        `).join('')}
      </div>

      <div class="tracker-meta-row">
        <span class="muted-small">Items: ${order.items.map((i) => `${i.qty}x ${escapeHTML(i.name)}`).join(', ')}</span>
        <button type="button" class="btn btn-outline btn-sm" id="advance-stage-btn" data-order-id="${order.id}">
          ${order.stage < 3 ? 'Simulate Next Kitchen Stage →' : 'Order Delivered ✓'}
        </button>
      </div>
    `;
  }

  // --- Event Listeners ---
  function bindEvents() {
    // Promo chip copy/apply
    document.querySelectorAll('.promo-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.promoCode = chip.dataset.promo;
        saveState();
        renderCart();
        document.getElementById('promo-input').value = state.promoCode;
        document.getElementById('promo-feedback').textContent = `✓ ${PROMO_CODES[state.promoCode].label}`;
        document.getElementById('promo-feedback').style.color = 'var(--success)';
        showToast(`Promo code ${state.promoCode} applied!`);
      });
    });

    // Mobile drawer
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    });
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Hero quick add
    document.querySelectorAll('.quick-add-hero').forEach((btn) => {
      btn.addEventListener('click', () => quickAddById(btn.dataset.itemId));
    });

    // Combos delegation
    combosGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.add-combo-btn');
      if (btn) addComboById(btn.dataset.comboId);
    });

    // Menu category tabs
    document.getElementById('category-tabs').addEventListener('click', (e) => {
      const tab = e.target.closest('.tab-btn');
      if (!tab) return;
      document.querySelectorAll('.tab-btn').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      state.activeCategory = tab.dataset.category;
      renderMenu();
    });

    // Menu tag pills
    document.getElementById('tag-filters').addEventListener('click', (e) => {
      const pill = e.target.closest('.tag-pill');
      if (!pill) return;
      document.querySelectorAll('.tag-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      state.activeTag = pill.dataset.tag;
      renderMenu();
    });

    // Search & Sort
    document.getElementById('menu-search').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderMenu();
    });
    document.getElementById('menu-sort').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderMenu();
    });
    document.getElementById('reset-filters-btn').addEventListener('click', () => {
      state.activeCategory = 'all';
      state.activeTag = 'all';
      state.searchQuery = '';
      document.getElementById('menu-search').value = '';
      document.querySelectorAll('.tab-btn').forEach((t, i) => t.classList.toggle('active', i === 0));
      document.querySelectorAll('.tag-pill').forEach((p, i) => p.classList.toggle('active', i === 0));
      renderMenu();
    });

    // Menu card buttons
    menuGrid.addEventListener('click', (e) => {
      const addBtn = e.target.closest('.quick-add-btn');
      const custBtn = e.target.closest('.customize-btn');
      if (addBtn) quickAddById(addBtn.dataset.id);
      if (custBtn) openCustomizer(custBtn.dataset.id);
    });

    // Cart Drawer open/close
    document.getElementById('open-cart-btn').addEventListener('click', openCart);
    floatingCartBar.addEventListener('click', openCart);
    document.getElementById('close-cart-btn').addEventListener('click', closeCart);
    cartBackdrop.addEventListener('click', closeCart);

    // Cart fulfillment toggle
    document.querySelectorAll('.fulfill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fulfillment = btn.dataset.type;
        saveState();
        renderCart();
      });
    });

    // Cart item quantity & remove
    cartItemsContainer.addEventListener('click', (e) => {
      const dec = e.target.closest('.cart-dec');
      const inc = e.target.closest('.cart-inc');
      const rem = e.target.closest('.remove-item-btn');

      if (dec) {
        const idx = Number(dec.dataset.index);
        if (state.cart[idx].qty > 1) {
          state.cart[idx].qty -= 1;
        } else {
          state.cart.splice(idx, 1);
        }
        saveState();
        renderCart();
      } else if (inc) {
        const idx = Number(inc.dataset.index);
        state.cart[idx].qty += 1;
        saveState();
        renderCart();
      } else if (rem) {
        const idx = Number(rem.dataset.index);
        state.cart.splice(idx, 1);
        saveState();
        renderCart();
      }
    });

    // Promo form
    document.getElementById('promo-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('promo-input').value.trim().toUpperCase();
      const fb = document.getElementById('promo-feedback');
      if (PROMO_CODES[code]) {
        state.promoCode = code;
        saveState();
        renderCart();
        fb.textContent = `✓ ${PROMO_CODES[code].label}`;
        fb.style.color = 'var(--success)';
      } else {
        fb.textContent = 'Invalid promo code. Try HUNT15 or FREEDEL.';
        fb.style.color = 'var(--danger)';
      }
    });

    // Customizer modal controls
    document.getElementById('close-customizer-btn').addEventListener('click', closeCustomizer);
    customizerModal.addEventListener('click', (e) => {
      if (e.target === customizerModal) closeCustomizer();
    });

    document.getElementById('cust-size-options').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-size-idx]');
      if (!btn) return;
      state.customizerState.sizeIdx = Number(btn.dataset.sizeIdx);
      renderCustomizerOptions();
    });

    document.getElementById('cust-spice-options').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-spice-idx]');
      if (!btn) return;
      state.customizerState.spiceIdx = Number(btn.dataset.spiceIdx);
      renderCustomizerOptions();
    });

    document.getElementById('cust-addons-options').addEventListener('change', (e) => {
      if (!e.target.classList.contains('addon-check')) return;
      if (e.target.checked) {
        state.customizerState.addons.add(e.target.value);
      } else {
        state.customizerState.addons.delete(e.target.value);
      }
      updateCustomizerPrice();
    });

    document.getElementById('cust-qty-dec').addEventListener('click', () => {
      if (state.customizerState.qty > 1) {
        state.customizerState.qty -= 1;
        updateCustomizerPrice();
      }
    });
    document.getElementById('cust-qty-inc').addEventListener('click', () => {
      state.customizerState.qty += 1;
      updateCustomizerPrice();
    });

    document.getElementById('customizer-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const item = state.customizingItem;
      if (!item) return;
      const sizeObj = CUSTOMIZER_CONFIG.sizes[state.customizerState.sizeIdx];
      const spice = CUSTOMIZER_CONFIG.spices[state.customizerState.spiceIdx];
      const addonNames = [];
      let addonsSum = 0;

      state.customizerState.addons.forEach((aid) => {
        const found = CUSTOMIZER_CONFIG.addons.find((a) => a.id === aid);
        if (found) {
          addonsSum += found.price;
          addonNames.push(found.label);
        }
      });

      const notes = document.getElementById('cust-notes').value.trim();
      const optionsParts = [sizeObj.label, spice, ...addonNames];
      if (notes) optionsParts.push(`Note: ${notes}`);
      const optionsText = optionsParts.join(' • ');

      addToCart({
        key: `${item.id}::${optionsText}`,
        id: item.id,
        name: item.name,
        image: item.image,
        unitPrice: item.price + sizeObj.delta + addonsSum,
        qty: state.customizerState.qty,
        optionsText
      });

      closeCustomizer();
    });

    // Checkout Modal
    document.getElementById('proceed-checkout-btn').addEventListener('click', openCheckout);
    document.getElementById('close-checkout-btn').addEventListener('click', closeCheckout);
    checkoutModal.addEventListener('click', (e) => {
      if (e.target === checkoutModal) closeCheckout();
    });

    document.getElementById('payment-pills').addEventListener('click', (e) => {
      const btn = e.target.closest('.sel-pill');
      if (!btn) return;
      document.querySelectorAll('#payment-pills .sel-pill').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('chk-payment').value = btn.dataset.payment;
    });

    document.getElementById('checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('chk-name').value.trim();
      const phone = document.getElementById('chk-phone').value.trim();
      const address = document.getElementById('chk-address').value.trim();
      const payment = document.getElementById('chk-payment').value;

      if (!name || !phone || (state.fulfillment === 'delivery' && !address)) {
        showToast('Please fill all required delivery details.');
        return;
      }

      const totals = calculateTotals();
      const orderId = `BH-${Math.floor(1000 + Math.random() * 9000)}`;
      const newOrder = {
        id: orderId,
        customerName: name,
        phone,
        address: state.fulfillment === 'delivery' ? address : 'Self Pickup at Burger Hunt',
        payment,
        fulfillment: state.fulfillment,
        items: state.cart.map((c) => ({ ...c })),
        total: totals.total,
        stage: 0,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      state.orders.unshift(newOrder);
      state.cart = [];
      state.promoCode = '';
      saveState();
      renderCart();
      renderTracker(newOrder);
      closeCheckout();
      e.target.reset();

      showTicketModal(`
        <div class="ticket-box">
          <div class="ticket-check">✓</div>
          <h3>Order Placed Successfully!</h3>
          <p class="muted-small">Your burgers are hitting the cast iron grill now.</p>
          <span class="ticket-id">#${orderId}</span>
          <div class="ticket-details">
            <div><strong>Customer:</strong> ${escapeHTML(name)} (${escapeHTML(phone)})</div>
            <div><strong>Type:</strong> ${newOrder.fulfillment === 'delivery' ? '🛵 Delivery (~25 mins)' : '🏪 Self Pickup (~15 mins)'}</div>
            <div><strong>Destination:</strong> ${escapeHTML(newOrder.address)}</div>
            <div><strong>Payment:</strong> ${escapeHTML(payment)}</div>
            <div><strong>Total Paid:</strong> ${formatRs(newOrder.total)}</div>
          </div>
          <a href="#track-order" class="btn btn-primary btn-block" id="ticket-track-jump">Track Live Status</a>
        </div>
      `);

      document.getElementById('ticket-track-jump').addEventListener('click', closeTicketModal);
    });

    // Table Booking Controls
    const dateInput = document.getElementById('book-date');
    const todayISO = new Date().toISOString().split('T')[0];
    dateInput.min = todayISO;
    dateInput.value = todayISO;

    document.getElementById('guest-pills').addEventListener('click', (e) => {
      const btn = e.target.closest('.sel-pill');
      if (!btn) return;
      document.querySelectorAll('#guest-pills .sel-pill').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('book-guests').value = btn.dataset.guests;
    });

    document.getElementById('time-slots').addEventListener('click', (e) => {
      const btn = e.target.closest('.slot-btn');
      if (!btn) return;
      document.querySelectorAll('#time-slots .slot-btn').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('book-time').value = btn.dataset.time;
    });

    document.getElementById('zone-pills').addEventListener('click', (e) => {
      const btn = e.target.closest('.sel-pill');
      if (!btn) return;
      document.querySelectorAll('#zone-pills .sel-pill').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('book-zone').value = btn.dataset.zone;
    });

    document.getElementById('booking-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('book-name').value.trim();
      const phone = document.getElementById('book-phone').value.trim();
      const date = document.getElementById('book-date').value;
      const time = document.getElementById('book-time').value;
      const guests = document.getElementById('book-guests').value;
      const zone = document.getElementById('book-zone').value;
      const occasion = document.getElementById('book-occasion').value;
      const notes = document.getElementById('book-notes').value.trim();

      if (!name || !phone || !date) {
        showToast('Please enter your name, phone number, and date.');
        return;
      }

      const bookingId = `TBL-${Math.floor(1000 + Math.random() * 9000)}`;
      const booking = { id: bookingId, name, phone, date, time, guests, zone, occasion, notes };
      state.bookings.unshift(booking);
      saveState();
      renderBookings();
      e.target.reset();
      dateInput.value = todayISO;

      showTicketModal(`
        <div class="ticket-box">
          <div class="ticket-check">🍽️</div>
          <h3>Table Reserved!</h3>
          <p class="muted-small">Show this pass at the Burger Hunt host desk.</p>
          <span class="ticket-id">${bookingId}</span>
          <div class="ticket-details">
            <div><strong>Guest Name:</strong> ${escapeHTML(name)}</div>
            <div><strong>Date &amp; Time:</strong> ${escapeHTML(date)} at ${escapeHTML(time)}</div>
            <div><strong>Party Size:</strong> ${escapeHTML(guests)} Guests</div>
            <div><strong>Seating Zone:</strong> ${escapeHTML(zone)}</div>
            <div><strong>Occasion:</strong> ${escapeHTML(occasion)}</div>
          </div>
          <button type="button" class="btn btn-primary btn-block" id="ticket-ok-btn">Done</button>
        </div>
      `);
      document.getElementById('ticket-ok-btn').addEventListener('click', closeTicketModal);
      showToast(`Table ${bookingId} confirmed for ${time}!`);
    });

    document.getElementById('saved-bookings-list').addEventListener('click', (e) => {
      const cancelBtn = e.target.closest('.cancel-booking-btn');
      if (!cancelBtn) return;
      const bid = cancelBtn.dataset.bookingId;
      state.bookings = state.bookings.filter((b) => b.id !== bid);
      saveState();
      renderBookings();
      showToast(`Reservation ${bid} cancelled.`);
    });

    // Tracker Lookup & Stage Simulator
    document.getElementById('track-lookup-btn').addEventListener('click', () => {
      const query = document.getElementById('track-input').value.trim().toUpperCase().replace('#', '');
      const found = state.orders.find((o) => o.id.toUpperCase() === query);
      if (found) {
        renderTracker(found);
      } else {
        showToast('Order ID not found in your recent orders.');
      }
    });

    document.getElementById('active-order-view').addEventListener('click', (e) => {
      const btn = e.target.closest('#advance-stage-btn');
      if (!btn) return;
      const order = state.orders.find((o) => o.id === btn.dataset.orderId);
      if (order && order.stage < 3) {
        order.stage += 1;
        saveState();
        renderTracker(order);
        showToast(`Order #${order.id}: ${ORDER_STAGES[order.stage].title}`);
      }
    });

    // Ticket modal close
    document.getElementById('close-ticket-btn').addEventListener('click', closeTicketModal);
    ticketModal.addEventListener('click', (e) => {
      if (e.target === ticketModal) closeTicketModal();
    });

    // Newsletter form
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      showToast('Welcome to the Hunt Club! Check your inbox for 15% OFF.');
    });

    // Escape closes modals/drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCart();
        closeCustomizer();
        closeCheckout();
        closeTicketModal();
      }
    });
  }

  // --- Init ---
  document.getElementById('year-span').textContent = new Date().getFullYear();
  renderCombos();
  renderMenu();
  renderCart();
  renderBookings();
  renderTracker();
  bindEvents();
})();
