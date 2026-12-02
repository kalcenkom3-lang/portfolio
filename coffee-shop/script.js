(() => {
  'use strict';

  const MILK_OPTIONS = [
    { id: 'classic', label: 'Классическое', extra: 0 },
    { id: 'oat', label: 'Овсяное', extra: 60 },
    { id: 'almond', label: 'Миндальное', extra: 70 },
  ];

  const MENU_ITEMS = [
    {
      id: 'cappuccino',
      name: 'Капучино на зерне Эфиопия',
      category: 'coffee',
      price: 290,
      portion: '300 мл',
      desc: 'Шелковистая молочная пенка и сбалансированный вкус с нотами молочного шоколада и персика.',
      badge: 'Классика',
      artBg: 'art-cream',
      artType: 'cup',
      hasMilk: true,
      traits: ['hit', 'plant', 'sugarfree'],
      tags: ['Спешелти 100% арабика', 'Без сахара'],
    },
    {
      id: 'flat-white',
      name: 'Флэт Уайт',
      category: 'coffee',
      price: 310,
      portion: '220 мл',
      desc: 'Двойной эспрессо на светлой обжарке и тонкий слой глянцевого молока — насыщенно и мягко.',
      badge: '',
      artBg: 'art-butter',
      artType: 'cup',
      hasMilk: true,
      traits: ['plant', 'sugarfree'],
      tags: ['Двойной эспрессо'],
    },
    {
      id: 'filter-coffee',
      name: 'Фильтр-кофе дня',
      category: 'coffee',
      price: 240,
      portion: '250 мл',
      desc: 'Чистая чашка с ягодной кислинкой шиповника и карамельным послевкусием. Меняем лот каждые 3 дня.',
      badge: '',
      artBg: 'art-sage',
      artType: 'cup',
      hasMilk: false,
      traits: ['sugarfree'],
      tags: ['Эфиопия Гуджи', 'Без молока'],
    },
    {
      id: 'lavender-raf',
      name: 'Лавандовый раф на сливках',
      category: 'seasonal',
      price: 370,
      portion: '300 мл',
      desc: 'Фирменный сливочный раф с сиропом крымской лаванды и щепоткой ванильного сахара.',
      badge: 'Хит сезона',
      artBg: 'art-lavender',
      artType: 'cup',
      hasMilk: true,
      traits: ['hit', 'plant'],
      tags: ['Хит витрины', 'Сливочный'],
    },
    {
      id: 'pistachio-matcha',
      name: 'Айс фисташковая матча',
      category: 'seasonal',
      price: 390,
      portion: '330 мл',
      desc: 'Японская матча церемониального грейда, нежный фисташковый крем и лёгкие кубики льда.',
      badge: 'Новинка',
      artBg: 'art-sage',
      artType: 'iced',
      hasMilk: true,
      traits: ['hit', 'plant'],
      tags: ['Охлаждённый', 'Фисташка'],
    },
    {
      id: 'sea-buckthorn-tea',
      name: 'Тёплый чай облепиха-груша',
      category: 'seasonal',
      price: 330,
      portion: '350 мл',
      desc: 'Пюре спелой облепихи, пряная груша, бадьян и капля цветочного мёда — без кофеина.',
      badge: '',
      artBg: 'art-butter',
      artType: 'iced',
      hasMilk: false,
      traits: ['warm', 'sugarfree'],
      tags: ['Без кофеина', 'Витаминный'],
    },
    {
      id: 'almond-croissant',
      name: 'Миндальный круассан',
      category: 'pastry',
      price: 290,
      portion: '125 г',
      desc: 'Хрустящее слоёное тесто на масле 82,5%, нежный франжипан и обжаренные лепестки миндаля.',
      badge: 'Хит утра',
      artBg: 'art-butter',
      artType: 'croissant',
      hasMilk: false,
      traits: ['hit', 'warm'],
      tags: ['Франжипан', 'Тёплый из печи'],
    },
    {
      id: 'classic-croissant',
      name: 'Классический круассан',
      category: 'pastry',
      price: 220,
      portion: '95 г',
      desc: 'Воздушный пчелиный мякиш, золотистая корочка и чистый вкус фермерского сливочного масла.',
      badge: '',
      artBg: 'art-cream',
      artType: 'croissant',
      hasMilk: false,
      traits: ['warm'],
      tags: ['Масло 82,5%', '27 слоёв'],
    },
    {
      id: 'cardamom-bun',
      name: 'Булочка-улитка с кардамоном',
      category: 'pastry',
      price: 250,
      portion: '115 г',
      desc: 'Сдобная скандинавская булочка со свежемолотым зелёным кардамоном и лёгким сахарным сиропом.',
      badge: 'Из печи',
      artBg: 'art-rose',
      artType: 'madeleine',
      hasMilk: false,
      traits: ['warm'],
      tags: ['Тёплая выпечка', 'Скандинавия'],
    },
    {
      id: 'madeleine-trio',
      name: 'Трио ванильных мадленок',
      category: 'pastry',
      price: 260,
      portion: '3 шт • 105 г',
      desc: 'Фирменные бисквитные ракушки с бурбонской ванилью и тонким ароматом лимонной цедры.',
      badge: 'Фирменное',
      artBg: 'art-rose',
      artType: 'madeleine',
      hasMilk: false,
      traits: ['hit', 'warm'],
      tags: ['Фирменный рецепт'],
    },
    {
      id: 'pistachio-eclair',
      name: 'Фисташковый эклер с малиной',
      category: 'dessert',
      price: 340,
      portion: '110 г',
      desc: 'Заварное тесто, заварной крем на сицилийской фисташковой пасте и сублимированная малина.',
      badge: 'Хит витрины',
      artBg: 'art-sage',
      artType: 'eclair',
      hasMilk: false,
      traits: ['hit'],
      tags: ['Фисташка', 'Заварной крем'],
    },
    {
      id: 'berry-tart',
      name: 'Тарталетка с клубникой и кремом',
      category: 'dessert',
      price: 380,
      portion: '130 г',
      desc: 'Хрустящая песочная основа сабле, лёгкий крем дипломат и свежие сезонные ягоды.',
      badge: '',
      artBg: 'art-rose',
      artType: 'tart',
      hasMilk: false,
      traits: ['hit'],
      tags: ['Свежие ягоды', 'Ручная работа'],
    },
    {
      id: 'san-sebastian',
      name: 'Баскский чизкейк Сан-Себастьян',
      category: 'dessert',
      price: 410,
      portion: '160 г',
      desc: 'Нежная кремовая серединка и карамелизированная корочка. Подаём с ягодным или шоколадным соусом.',
      badge: 'Без сахара*',
      artBg: 'art-lavender',
      artType: 'cheesecake',
      hasMilk: false,
      traits: ['hit', 'sugarfree'],
      tags: ['На эритрите', 'Сливочный'],
    },
    {
      id: 'salmon-brioche',
      name: 'Тёплая бриошь с лососем и авокадо',
      category: 'breakfast',
      price: 540,
      portion: '240 г',
      desc: 'Подрумяненная булочка бриошь, сливочный сыр, слабосолёный лосось, авокадо и яйцо пашот.',
      badge: 'Завтрак весь день',
      artBg: 'art-sage',
      artType: 'breakfast',
      hasMilk: false,
      traits: ['hit', 'warm', 'sugarfree'],
      tags: ['Завтрак до 21:00'],
    },
    {
      id: 'cheese-syrniki',
      name: 'Творожные сырники с ягодным кули',
      category: 'breakfast',
      price: 430,
      portion: '220 г',
      desc: 'Нежные сырники из фермерского творога с рисовой мукой, сметаной и домашним малиновым соусом.',
      badge: '',
      artBg: 'art-butter',
      artType: 'breakfast',
      hasMilk: false,
      traits: ['warm', 'sugarfree'],
      tags: ['Без пшеничной муки'],
    },
  ];

  const EXTRA_ITEMS = {
    'combo-morning': {
      id: 'combo-morning',
      name: 'Сет «Нежное утро» (Капучино + Миндальный круассан)',
      price: 493,
      portion: '300 мл + 125 г',
      hasMilk: true,
    },
  };

  const STORAGE_KEY = 'madlen_cart_v1';

  const state = {
    category: 'all',
    traits: new Set(),
    search: '',
    selectedMilk: {},
    cart: loadCart(),
    promo: null,
    pickupMode: 'С собой',
    bookingTime: '11:00',
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage quota errors
    }
  }

  function formatPrice(value) {
    return `${value.toLocaleString('ru-RU')} ₽`;
  }

  function getArtSvg(type) {
    switch (type) {
      case 'cup':
        return `
          <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="46" cy="74" rx="28" ry="6.5" fill="#FFFDF9" stroke="#6E5242" stroke-width="2"/>
            <path d="M24 34H68V52C68 63 59 71 46 71C33 71 24 63 24 52V34Z" fill="#FFFDF9" stroke="#6E5242" stroke-width="2"/>
            <path d="M68 40H74C78.5 40 81 43.5 81 48C81 52.5 78.5 56 74 56H68" stroke="#6E5242" stroke-width="2" stroke-linecap="round"/>
            <ellipse cx="46" cy="34" rx="22" ry="6.5" fill="#C9966B" stroke="#6E5242" stroke-width="1.8"/>
            <path d="M46 37.5C46 37.5 39 33.5 41.5 30.8C43.2 29 46 31.2 46 31.2C46 31.2 48.8 29 50.5 30.8C53 33.5 46 37.5 46 37.5Z" fill="#FFFDF9"/>
            <path d="M36 22C36 18 39 17 38 13M47 20C47 16 50 15 49 11M57 22C57 18 60 17 59 13" stroke="#9C7A65" stroke-width="1.8" stroke-linecap="round"/>
          </svg>`;
      case 'iced':
        return `
          <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M31 28H65L60 76H36L31 28Z" fill="#FFFDF9" stroke="#6E5242" stroke-width="2"/>
            <path d="M33.5 42H62.5L59.5 74H36.5L33.5 42Z" fill="#B7CEAA"/>
            <path d="M35 55H61L59.5 74H36.5L35 55Z" fill="#F2E7D8"/>
            <rect x="38" y="34" width="10" height="10" rx="2.5" transform="rotate(-10 38 34)" fill="#FFFFFF" fill-opacity="0.75"/>
            <rect x="50" y="36" width="9" height="9" rx="2.5" transform="rotate(14 50 36)" fill="#FFFFFF" fill-opacity="0.75"/>
            <path d="M54 14L49 52" stroke="#C86D78" stroke-width="3" stroke-linecap="round"/>
          </svg>`;
      case 'croissant':
        return `
          <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M18 57C18 42 32 30 48 30C64 30 78 42 78 57C78 63 72 67 66 64C60 61 55 59 48 59C41 59 36 61 30 64C24 67 18 63 18 57Z" fill="#E6B274" stroke="#6E5242" stroke-width="2"/>
            <path d="M34 33C36 42 36 52 34 62M62 33C60 42 60 52 62 62M48 30V59" stroke="#6E5242" stroke-width="1.6" stroke-linecap="round"/>
            <ellipse cx="42" cy="40" rx="4" ry="2.2" transform="rotate(-20 42 40)" fill="#FFFDF9"/>
            <ellipse cx="55" cy="42" rx="4" ry="2.2" transform="rotate(24 55 42)" fill="#FFFDF9"/>
            <ellipse cx="48" cy="49" rx="3.8" ry="2" fill="#FFFDF9"/>
          </svg>`;
      case 'madeleine':
        return `
          <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M48 20C34 20 24 31 24 45C24 58 34 73 48 73C62 73 72 58 72 45C72 31 62 20 48 20Z" fill="#E8BA80" stroke="#6E5242" stroke-width="2"/>
            <path d="M48 25V70M37 29L42 69M59 29L54 69M29 38L37 65M67 38L59 65" stroke="#6E5242" stroke-width="1.5" stroke-linecap="round"/>
            <circle cx="48" cy="24" r="3" fill="#FFF8EE"/>
          </svg>`;
      case 'eclair':
        return `
          <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="16" y="38" width="64" height="24" rx="12" fill="#E5B782" stroke="#6E5242" stroke-width="2"/>
            <path d="M18 46C18 39 24 36 32 36H64C72 36 78 39 78 46C72 49 66 45 60 48C54 51 48 45 42 48C36 51 28 45 18 46Z" fill="#B5D1A4" stroke="#6E5242" stroke-width="1.6"/>
            <circle cx="35" cy="41" r="2.2" fill="#C86D78"/>
            <circle cx="49" cy="42" r="2.2" fill="#C86D78"/>
            <circle cx="63" cy="41" r="2.2" fill="#C86D78"/>
          </svg>`;
      case 'tart':
        return `
          <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M22 48H74L68 70H28L22 48Z" fill="#DFAD72" stroke="#6E5242" stroke-width="2" stroke-linejoin="round"/>
            <path d="M24 48C28 40 36 39 48 39C60 39 68 40 72 48H24Z" fill="#FFFDF9" stroke="#6E5242" stroke-width="1.8"/>
            <circle cx="38" cy="39" r="7" fill="#D96B78" stroke="#6E5242" stroke-width="1.5"/>
            <circle cx="51" cy="36" r="7.5" fill="#E67A87" stroke="#6E5242" stroke-width="1.5"/>
            <circle cx="62" cy="40" r="6" fill="#6F7AA8" stroke="#6E5242" stroke-width="1.5"/>
          </svg>`;
      case 'cheesecake':
        return `
          <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M22 46L68 30L74 64H22V46Z" fill="#FFF8EC" stroke="#6E5242" stroke-width="2" stroke-linejoin="round"/>
            <path d="M22 46L68 30L71 36L22 51V46Z" fill="#B67647"/>
            <path d="M22 64H74V69H22V64Z" fill="#C86D78"/>
            <ellipse cx="48" cy="72" rx="32" ry="6" fill="#FFFDF9" stroke="#6E5242" stroke-width="1.8"/>
          </svg>`;
      default:
        return `
          <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="48" cy="50" r="26" fill="#FFFDF9" stroke="#6E5242" stroke-width="2"/>
            <circle cx="48" cy="50" r="19" fill="#F9EFE4"/>
            <ellipse cx="42" cy="52" rx="11" ry="8" fill="#E4B37B" stroke="#6E5242" stroke-width="1.5"/>
            <circle cx="55" cy="46" r="7" fill="#9EC18F" stroke="#6E5242" stroke-width="1.5"/>
            <circle cx="45" cy="43" r="5.5" fill="#F2C96B"/>
          </svg>`;
    }
  }

  function findCatalogItem(id) {
    return MENU_ITEMS.find((item) => item.id === id) || EXTRA_ITEMS[id] || null;
  }

  function getSelectedMilk(item) {
    if (!item.hasMilk) return MILK_OPTIONS[0];
    const milkId = state.selectedMilk[item.id] || 'classic';
    return MILK_OPTIONS.find((m) => m.id === milkId) || MILK_OPTIONS[0];
  }

  function getCartKey(itemId, milkId) {
    return `${itemId}__${milkId || 'classic'}`;
  }

  function getCartQty(cartKey) {
    const found = state.cart.find((entry) => entry.key === cartKey);
    return found ? found.qty : 0;
  }

  function addToCart(itemId, milkId = 'classic') {
    const item = findCatalogItem(itemId);
    if (!item) return;

    const milk = item.hasMilk
      ? MILK_OPTIONS.find((m) => m.id === milkId) || MILK_OPTIONS[0]
      : MILK_OPTIONS[0];

    const key = getCartKey(item.id, milk.id);
    const unitPrice = item.price + (item.hasMilk ? milk.extra : 0);
    const existing = state.cart.find((entry) => entry.key === key);

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        id: item.id,
        name: item.name,
        milkLabel: item.hasMilk ? milk.label : '',
        unitPrice,
        qty: 1,
      });
    }

    saveCart();
    renderMenu();
    renderCart();
    showToast(`Добавлено: ${item.name}`);
  }

  function updateCartQty(cartKey, delta) {
    const index = state.cart.findIndex((entry) => entry.key === cartKey);
    if (index === -1) return;

    state.cart[index].qty += delta;
    if (state.cart[index].qty <= 0) {
      state.cart.splice(index, 1);
    }

    saveCart();
    renderMenu();
    renderCart();
  }

  // DOM References
  const menuGrid = document.getElementById('menu-grid');
  const menuEmpty = document.getElementById('menu-empty');
  const menuSearch = document.getElementById('menu-search');
  const categoryTabs = document.querySelectorAll('.tab-btn');
  const traitChips = document.querySelectorAll('.chip-btn');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  const cartOpenBtn = document.getElementById('cart-open-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartCount = document.getElementById('cart-count');
  const cartEmpty = document.getElementById('cart-empty');
  const cartFilled = document.getElementById('cart-filled');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartDiscountRow = document.getElementById('cart-discount-row');
  const cartDiscountVal = document.getElementById('cart-discount-val');
  const cartTotalEl = document.getElementById('cart-total');
  const promoInput = document.getElementById('promo-input');
  const applyPromoBtn = document.getElementById('apply-promo-btn');
  const promoFeedback = document.getElementById('promo-feedback');
  const checkoutForm = document.getElementById('checkout-form');
  const orderSuccess = document.getElementById('order-success');
  const orderRefEl = document.getElementById('order-ref');
  const orderSuccessDesc = document.getElementById('order-success-desc');
  const newOrderBtn = document.getElementById('new-order-btn');
  const cartBrowseBtn = document.getElementById('cart-browse-btn');

  const bookingForm = document.getElementById('booking-form');
  const bookingSuccess = document.getElementById('booking-success');
  const bookingSuccessTitle = document.getElementById('booking-success-title');
  const bookingSuccessDetails = document.getElementById('booking-success-details');
  const bookingRefEl = document.getElementById('booking-ref');
  const bookingAnotherBtn = document.getElementById('booking-another-btn');
  const bookDateInput = document.getElementById('book-date');

  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  let toastHideTimer = null;

  function getTodayIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function resetPromoState() {
    state.promo = null;
    if (promoInput) promoInput.value = '';
    if (promoFeedback) {
      promoFeedback.textContent = '';
      promoFeedback.classList.remove('is-error');
    }
  }

  function bindClearInvalidOnInput(inputs) {
    inputs.forEach((el) => {
      if (!el) return;
      const clearInvalid = () => el.classList.remove('is-invalid');
      el.addEventListener('input', clearInvalid);
      el.addEventListener('change', clearInvalid);
    });
  }

  function syncBookingDateMin(resetValue = false) {
    if (!bookDateInput) return getTodayIso();
    const todayIso = getTodayIso();
    bookDateInput.min = todayIso;
    if (resetValue) {
      bookDateInput.value = todayIso;
      bookDateInput.classList.remove('is-invalid');
    }
    return todayIso;
  }

  function hideToast() {
    if (!toastEl) return;
    toastEl.classList.remove('is-visible');
    clearTimeout(toastHideTimer);
    const finalizeHide = () => {
      if (!toastEl.classList.contains('is-visible')) {
        toastEl.hidden = true;
      }
    };
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      finalizeHide();
      return;
    }
    toastEl.addEventListener('transitionend', finalizeHide, { once: true });
    toastHideTimer = setTimeout(finalizeHide, 280);
  }

  function showToast(message) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    clearTimeout(toastHideTimer);
    toastEl.textContent = message;
    toastEl.hidden = false;
    void toastEl.offsetWidth;
    toastEl.classList.add('is-visible');
    toastTimer = setTimeout(hideToast, 2600);
  }

  function renderMenu() {
    if (!menuGrid) return;
    const query = state.search.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      if (state.category !== 'all' && item.category !== state.category) return false;
      for (const trait of state.traits) {
        if (!item.traits.includes(trait)) return false;
      }
      if (query) {
        const hay = `${item.name} ${item.desc} ${item.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    menuGrid.innerHTML = '';
    if (menuEmpty) menuEmpty.hidden = filtered.length > 0;

    filtered.forEach((item) => {
      const milk = getSelectedMilk(item);
      const activePrice = item.price + (item.hasMilk ? milk.extra : 0);
      const cartKey = getCartKey(item.id, milk.id);
      const qty = getCartQty(cartKey);

      const card = document.createElement('article');
      card.className = 'menu-card';

      const milkHtml = item.hasMilk
        ? `<div class="milk-picker" role="group" aria-label="Выбор молока для ${item.name}">
            ${MILK_OPTIONS.map(
              (m) => `
              <button type="button" class="milk-pill ${m.id === milk.id ? 'active' : ''}" data-item-id="${item.id}" data-milk-id="${m.id}">
                ${m.label}${m.extra ? ` +${m.extra} ₽` : ''}
              </button>`
            ).join('')}
          </div>`
        : '';

      const actionHtml =
        qty > 0
          ? `<div class="qty-stepper" aria-label="Количество в корзине">
              <button type="button" data-step-key="${cartKey}" data-delta="-1" aria-label="Уменьшить">−</button>
              <span>${qty}</span>
              <button type="button" data-step-key="${cartKey}" data-delta="1" aria-label="Увеличить">+</button>
            </div>`
          : `<button type="button" class="btn btn-soft btn-sm" data-add-id="${item.id}" data-milk-id="${milk.id}">+ В предзаказ</button>`;

      card.innerHTML = `
        <div>
          <div class="menu-card-art ${item.artBg}">
            ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
            ${getArtSvg(item.artType)}
            <span class="menu-portion">${item.portion}</span>
          </div>
          <h3>${item.name}</h3>
          <p class="menu-desc">${item.desc}</p>
          <div class="menu-tags">
            ${item.tags.map((tag) => `<span class="menu-tag">${tag}</span>`).join('')}
          </div>
          ${milkHtml}
        </div>
        <div class="menu-card-foot">
          <span class="menu-price">${formatPrice(activePrice)}</span>
          ${actionHtml}
        </div>
      `;

      menuGrid.appendChild(card);
    });
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCount) cartCount.textContent = String(totalCount);

    if (orderSuccess && orderSuccess.hidden === false && totalCount > 0) {
      orderSuccess.hidden = true;
    }

    const hasItems = state.cart.length > 0;
    if (!hasItems) {
      resetPromoState();
    }

    if (cartEmpty) cartEmpty.hidden = hasItems || (orderSuccess ? !orderSuccess.hidden : false);
    if (cartFilled) cartFilled.hidden = !hasItems;

    if (!hasItems || !cartItemsList) return;

    cartItemsList.innerHTML = '';
    let subtotal = 0;

    state.cart.forEach((item) => {
      const lineTotal = item.unitPrice * item.qty;
      subtotal += lineTotal;

      const li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML = `
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <div class="cart-item-meta">${item.milkLabel ? `Молоко: ${item.milkLabel} • ` : ''}${formatPrice(item.unitPrice)} / шт</div>
        </div>
        <div class="cart-item-right">
          <span class="cart-item-price">${formatPrice(lineTotal)}</span>
          <div class="qty-stepper">
            <button type="button" data-cart-key="${item.key}" data-delta="-1" aria-label="Убрать единицу">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-key="${item.key}" data-delta="1" aria-label="Добавить единицу">+</button>
          </div>
        </div>
      `;
      cartItemsList.appendChild(li);
    });

    const discount = state.promo === 'UTRO10' ? Math.round(subtotal * 0.1) : 0;
    const finalTotal = Math.max(0, subtotal - discount);

    if (cartSubtotalEl) cartSubtotalEl.textContent = formatPrice(subtotal);
    if (cartDiscountRow) cartDiscountRow.hidden = discount === 0;
    if (cartDiscountVal) cartDiscountVal.textContent = `−${formatPrice(discount)}`;
    if (cartTotalEl) cartTotalEl.textContent = formatPrice(finalTotal);
  }

  function openCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartBackdrop.hidden = false;
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  // Event Listeners: Menu filters & actions
  categoryTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      categoryTabs.forEach((tab) => {
        tab.classList.remove('active');
        tab.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      state.category = btn.dataset.category || 'all';
      renderMenu();
    });
  });

  traitChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const trait = chip.dataset.trait;
      if (!trait) return;
      if (state.traits.has(trait)) {
        state.traits.delete(trait);
        chip.classList.remove('active');
      } else {
        state.traits.add(trait);
        chip.classList.add('active');
      }
      renderMenu();
    });
  });

  if (menuSearch) {
    menuSearch.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderMenu();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      state.category = 'all';
      state.traits.clear();
      state.search = '';
      if (menuSearch) menuSearch.value = '';
      categoryTabs.forEach((tab) => {
        const isAll = tab.dataset.category === 'all';
        tab.classList.toggle('active', isAll);
        tab.setAttribute('aria-selected', isAll ? 'true' : 'false');
      });
      traitChips.forEach((chip) => chip.classList.remove('active'));
      renderMenu();
    });
  }

  if (menuGrid) {
    menuGrid.addEventListener('click', (e) => {
      const milkBtn = e.target.closest('.milk-pill');
      if (milkBtn) {
        state.selectedMilk[milkBtn.dataset.itemId] = milkBtn.dataset.milkId;
        renderMenu();
        return;
      }

      const addBtn = e.target.closest('[data-add-id]');
      if (addBtn) {
        addToCart(addBtn.dataset.addId, addBtn.dataset.milkId);
        return;
      }

      const stepBtn = e.target.closest('[data-step-key]');
      if (stepBtn) {
        updateCartQty(stepBtn.dataset.stepKey, Number(stepBtn.dataset.delta));
      }
    });
  }

  // Hero & Showcase quick adds
  document.querySelectorAll('[data-quick-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.quickAdd);
      openCart();
    });
  });

  const addComboBtn = document.getElementById('add-combo-btn');
  if (addComboBtn) {
    addComboBtn.addEventListener('click', () => {
      addToCart('combo-morning', 'classic');
      openCart();
    });
  }

  // Cart drawer events
  if (cartOpenBtn) cartOpenBtn.addEventListener('click', openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
  if (cartBrowseBtn) cartBrowseBtn.addEventListener('click', closeCart);

  if (cartItemsList) {
    cartItemsList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cart-key]');
      if (!btn) return;
      updateCartQty(btn.dataset.cartKey, Number(btn.dataset.delta));
    });
  }

  if (applyPromoBtn && promoInput && promoFeedback) {
    applyPromoBtn.addEventListener('click', () => {
      const code = promoInput.value.trim().toUpperCase();
      promoFeedback.classList.remove('is-error');
      if (code === 'UTRO10') {
        state.promo = 'UTRO10';
        promoFeedback.textContent = 'Промокод UTRO10 применён — скидка 10% активирована!';
        renderCart();
      } else if (!code) {
        state.promo = null;
        promoFeedback.textContent = '';
        renderCart();
      } else {
        state.promo = null;
        promoFeedback.classList.add('is-error');
        promoFeedback.textContent = 'Промокод не найден. Попробуйте UTRO10.';
        renderCart();
      }
    });
  }

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.pickupMode = btn.dataset.mode || 'С собой';
    });
  });

  const orderNameInput = document.getElementById('order-name');
  const orderPhoneInput = document.getElementById('order-phone');
  bindClearInvalidOnInput([orderNameInput, orderPhoneInput]);

  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const timeEl = document.getElementById('pickup-time');

      const name = orderNameInput ? orderNameInput.value.trim() : '';
      const phone = orderPhoneInput ? orderPhoneInput.value.trim() : '';

      if (orderNameInput) orderNameInput.classList.toggle('is-invalid', !name);
      if (orderPhoneInput) orderPhoneInput.classList.toggle('is-invalid', phone.length < 6);

      if (!name || phone.length < 6) {
        showToast('Укажите имя и телефон для подтверждения предзаказа');
        return;
      }

      const ref = `#M-${Math.floor(300 + Math.random() * 650)}`;
      const timeLabel = timeEl ? timeEl.value.toLowerCase() : 'в ближайшее время';
      if (orderRefEl) orderRefEl.textContent = ref;
      if (orderSuccessDesc) {
        orderSuccessDesc.textContent = `${name}, мы приготовим ваш заказ (${state.pickupMode.toLowerCase()}, ${timeLabel}) и отправим сообщение на ${phone}.`;
      }

      state.cart = [];
      resetPromoState();
      saveCart();
      renderMenu();

      if (cartFilled) cartFilled.hidden = true;
      if (cartEmpty) cartEmpty.hidden = true;
      if (orderSuccess) orderSuccess.hidden = false;
      if (cartCount) cartCount.textContent = '0';
      showToast(`Предзаказ ${ref} принят!`);
    });
  }

  if (newOrderBtn) {
    newOrderBtn.addEventListener('click', () => {
      if (orderSuccess) orderSuccess.hidden = true;
      renderCart();
      closeCart();
    });
  }

  // Table Booking
  const bookNameInput = document.getElementById('book-name');
  const bookPhoneInput = document.getElementById('book-phone');
  bindClearInvalidOnInput([bookNameInput, bookPhoneInput, bookDateInput]);
  syncBookingDateMin(true);

  document.querySelectorAll('.slot-btn').forEach((slot) => {
    slot.addEventListener('click', () => {
      document.querySelectorAll('.slot-btn').forEach((s) => s.classList.remove('active'));
      slot.classList.add('active');
      state.bookingTime = slot.dataset.time || '11:00';
    });
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const guestsEl = document.getElementById('book-guests');
      const zoneEl = document.getElementById('book-zone');

      const todayIso = syncBookingDateMin(false);
      const name = bookNameInput ? bookNameInput.value.trim() : '';
      const phone = bookPhoneInput ? bookPhoneInput.value.trim() : '';
      const dateVal = bookDateInput ? bookDateInput.value : '';
      const isDatePast = Boolean(dateVal) && dateVal < todayIso;
      const isDateValid = Boolean(dateVal) && !isDatePast;

      if (bookNameInput) bookNameInput.classList.toggle('is-invalid', !name);
      if (bookPhoneInput) bookPhoneInput.classList.toggle('is-invalid', phone.length < 6);
      if (bookDateInput) bookDateInput.classList.toggle('is-invalid', !isDateValid);

      if (!name || phone.length < 6 || !isDateValid) {
        showToast(
          isDatePast
            ? 'Выберите дату визита не раньше сегодняшнего дня'
            : 'Пожалуйста, заполните имя, телефон и дату визита'
        );
        return;
      }

      const formattedDate = new Date(`${dateVal}T00:00:00`).toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
      });

      const ref = `#ML-${Math.floor(100 + Math.random() * 890)}`;
      const zoneLabel = zoneEl ? zoneEl.value : 'Зал кофейни';
      const guestsLabel = guestsEl ? guestsEl.value : '2 гостя';
      if (bookingRefEl) bookingRefEl.textContent = ref;
      if (bookingSuccessTitle) bookingSuccessTitle.textContent = `${name}, ждём вас в «Мадлен»!`;
      if (bookingSuccessDetails) {
        bookingSuccessDetails.textContent = `Столик (${zoneLabel}, ${guestsLabel}) забронирован на ${formattedDate} в ${state.bookingTime}. Подтверждение отправлено на ${phone}.`;
      }

      bookingForm.hidden = true;
      if (bookingSuccess) bookingSuccess.hidden = false;
      showToast(`Столик забронирован (${ref})`);
    });
  }

  if (bookingAnotherBtn) {
    bookingAnotherBtn.addEventListener('click', () => {
      if (bookingSuccess) bookingSuccess.hidden = true;
      if (bookingForm) bookingForm.hidden = false;
      syncBookingDateMin(true);
    });
  }

  // Mobile Menu
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // Copy address & social toasts
  const copyAddressBtn = document.getElementById('copy-address-btn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', async () => {
      const address = 'ул. Большая Никитская, 24, стр. 2';
      try {
        await navigator.clipboard.writeText(address);
      } catch {
        // Clipboard fallback not needed for toast
      }
      showToast('Адрес скопирован в буфер обмена');
    });
  }

  document.querySelectorAll('[data-toast]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (el.dataset.toast) showToast(el.dataset.toast);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      if (mobileNav) mobileNav.hidden = true;
    }
  });

  // Init
  renderMenu();
  renderCart();
})();
