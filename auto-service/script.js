(() => {
  'use strict';

  /**
   * Безопасный поиск элемента по ID.
   * @param {string} id
   * @returns {HTMLElement | null}
   */
  const getEl = (id) => document.getElementById(id);

  /**
   * Форматирование суммы в рублях с неразрывными пробелами.
   * @param {number} amount
   * @returns {string}
   */
  const formatPrice = (amount) => `${Math.round(amount).toLocaleString('ru-RU')} ₽`;

  /**
   * Форматирование длительности в минутах в читаемый вид.
   * @param {number} totalMinutes
   * @returns {string}
   */
  const formatDuration = (totalMinutes) => {
    if (!totalMinutes || totalMinutes <= 0) return '0 мин';
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    if (hours === 0) return `${mins} мин`;
    if (mins === 0) return `${hours} ч`;
    return `${hours} ч ${mins} мин`;
  };

  /**
   * Возвращает сегодняшнюю локальную дату в формате YYYY-MM-DD.
   * @returns {string}
   */
  const getTodayISO = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  /**
   * Форматирует дату YYYY-MM-DD в DD.MM.YYYY.
   * @param {string} isoDate
   * @returns {string}
   */
  const formatDateRu = (isoDate) => {
    if (!isoDate || !isoDate.includes('-')) return isoDate;
    const [y, m, d] = isoDate.split('-');
    return `${d}.${m}.${y}`;
  };

  const VEHICLE_CLASSES = {
    sedan: { label: 'Седан / Хэтчбек', coef: 1.0 },
    crossover: { label: 'Кроссовер / Внедорожник', coef: 1.25 },
    commercial: { label: 'Микроавтобус / Коммерческий', coef: 1.45 },
  };

  const SERVICES = [
    {
      id: 'oil-change',
      category: 'to',
      categoryLabel: 'Плановое ТО',
      name: 'Замена масла и масляного фильтра',
      desc: 'Слив отработанного масла, замена фильтра, уплотнительного кольца пробки и сброс межсервисного интервала.',
      durationMin: 40,
      price: 1600,
      popular: true,
    },
    {
      id: 'filters-pack',
      category: 'to',
      categoryLabel: 'Плановое ТО',
      name: 'Замена воздушного и салонного фильтров',
      desc: 'Очистка корпуса воздушного фильтра, установка новых фильтрующих элементов и антибактериальная проверка.',
      durationMin: 30,
      price: 1100,
      popular: true,
    },
    {
      id: 'brake-fluid',
      category: 'to',
      categoryLabel: 'Плановое ТО',
      name: 'Аппаратная замена тормозной жидкости',
      desc: 'Полная прокачка контура под давлением с проверкой температуры кипения и герметичности магистралей.',
      durationMin: 50,
      price: 2200,
      popular: false,
    },
    {
      id: 'obd-scan',
      category: 'diagnostics',
      categoryLabel: 'Диагностика и электрика',
      name: 'Компьютерная диагностика OBD-II',
      desc: 'Чтение и расшифровка ошибок всех электронных блоков, анализ параметров датчиков в реальном времени.',
      durationMin: 35,
      price: 1500,
      popular: true,
    },
    {
      id: 'battery-gen',
      category: 'diagnostics',
      categoryLabel: 'Диагностика и электрика',
      name: 'Проверка АКБ, стартера и генератора',
      desc: 'Нагрузочное тестирование аккумулятора, замер токов утечки и стабильности напряжения под нагрузкой.',
      durationMin: 30,
      price: 1200,
      popular: false,
    },
    {
      id: 'ac-service',
      category: 'diagnostics',
      categoryLabel: 'Диагностика и электрика',
      name: 'Диагностика и заправка автокондиционера',
      desc: 'Вакуумирование системы, проверка на микроутечки, долив компрессорного масла и фреона R134a.',
      durationMin: 55,
      price: 2900,
      popular: false,
    },
    {
      id: 'chassis-check',
      category: 'chassis',
      categoryLabel: 'Ходовая и тормоза',
      name: 'Комплексная диагностика ходовой части',
      desc: 'Осмотр рычагов, шаровых опор, сайлентблоков, амортизаторов и тормозных шлангов на подъёмнике.',
      durationMin: 30,
      price: 900,
      popular: true,
    },
    {
      id: 'front-pads',
      category: 'chassis',
      categoryLabel: 'Ходовая и тормоза',
      name: 'Замена передних тормозных колодок',
      desc: 'Чистка и смазка направляющих суппорта, проверка состояния дисков и установка нового комплекта колодок.',
      durationMin: 50,
      price: 2100,
      popular: true,
    },
    {
      id: 'alignment-3d',
      category: 'chassis',
      categoryLabel: 'Ходовая и тормоза',
      name: 'Регулировка развал-схождения 3D',
      desc: 'Высокоточная калибровка углов установки колёс передней и задней осей на стенде Hunter.',
      durationMin: 60,
      price: 2800,
      popular: true,
    },
    {
      id: 'spark-plugs',
      category: 'engine',
      categoryLabel: 'Двигатель и КПП',
      name: 'Замена свечей зажигания (комплект)',
      desc: 'Демонтаж катушек, очистка колодцев сжатым воздухом, затяжка новых свечей динамометрическим ключом.',
      durationMin: 45,
      price: 1800,
      popular: false,
    },
    {
      id: 'timing-belt',
      category: 'engine',
      categoryLabel: 'Двигатель и КПП',
      name: 'Замена ремня ГРМ и роликов',
      desc: 'Выставление фаз по специнструменту, замена ремня, натяжных роликов и проверка состояния помпы.',
      durationMin: 210,
      price: 8900,
      popular: false,
    },
    {
      id: 'atf-change',
      category: 'engine',
      categoryLabel: 'Двигатель и КПП',
      name: 'Частичная замена масла в АКПП / DSG',
      desc: 'Снятие поддона, замена масляного фильтра коробки, выставление уровня трансмиссионной жидкости по температуре.',
      durationMin: 90,
      price: 3800,
      popular: false,
    },
    {
      id: 'tire-swap',
      category: 'tires',
      categoryLabel: 'Шиномонтаж',
      name: 'Сезонный шиномонтаж (4 колеса R15–R18)',
      desc: 'Снятие, перебортовка на станке с защитой дисков, высокоточная балансировка и затяжка болтов.',
      durationMin: 45,
      price: 2600,
      popular: false,
    },
    {
      id: 'wheel-balance',
      category: 'tires',
      categoryLabel: 'Шиномонтаж',
      name: 'Балансировка колёс и проверка геометрии дисков',
      desc: 'Устранение биения на руле, очистка посадочных плоскостей ступиц и подбор грузов.',
      durationMin: 35,
      price: 1500,
      popular: false,
    },
    {
      id: 'puncture-repair',
      category: 'tires',
      categoryLabel: 'Шиномонтаж',
      name: 'Ремонт прокола шины жгутом или грибком',
      desc: 'Поиск места прокола, герметизация внутренней заплатой-грибком с последующей балансировкой колеса.',
      durationMin: 25,
      price: 950,
      popular: false,
    },
  ];

  const state = {
    activeCategory: 'all',
    searchQuery: '',
    vehicleClass: 'sedan',
    selectedIds: new Set(),
    toastTimer: null,
  };

  // DOM-ссылки
  const els = {
    burgerBtn: getEl('burger-btn'),
    mobileDrawer: getEl('mobile-drawer'),
    headerBookBtn: getEl('header-book-btn'),
    categoryTabs: getEl('service-categories'),
    searchInput: getEl('service-search'),
    searchClearBtn: getEl('service-search-clear'),
    servicesGrid: getEl('services-grid'),
    servicesEmpty: getEl('services-empty'),
    servicesCountNum: getEl('services-count-num'),
    resetFiltersBtn: getEl('reset-filters-btn'),
    vehicleClassGroup: getEl('vehicle-class-group'),
    popularWorksList: getEl('popular-works-list'),
    selectedServicesList: getEl('selected-services-list'),
    selectedServicesEmpty: getEl('selected-services-empty'),
    clearCalcBtn: getEl('clear-calc-btn'),
    calcTotal: getEl('calc-total'),
    calcCoefBadge: getEl('calc-coef-badge'),
    calcItemsCount: getEl('calc-items-count'),
    calcDuration: getEl('calc-duration'),
    bookingForm: getEl('booking-form'),
    bookingSuccess: getEl('booking-success'),
    bookingResetBtn: getEl('booking-reset-btn'),
    successOrderId: getEl('success-order-id'),
    successDetails: getEl('success-details'),
    bookingName: getEl('booking-name'),
    bookingPhone: getEl('booking-phone'),
    bookingCar: getEl('booking-car'),
    bookingDate: getEl('booking-date'),
    bookingComment: getEl('booking-comment'),
    copyAddressBtn: getEl('copy-address-btn'),
    serviceAddress: getEl('service-address'),
    toast: getEl('toast'),
    toastMessage: getEl('toast-message'),
    footerYear: getEl('footer-year'),
  };

  /**
   * Получает текущий коэффициент класса автомобиля.
   * @returns {{ label: string, coef: number }}
   */
  const getVehicleInfo = () => VEHICLE_CLASSES[state.vehicleClass] || VEHICLE_CLASSES.sedan;

  /**
   * Вычисляет стоимость услуги с учётом коэффициента авто.
   * @param {number} basePrice
   * @returns {number}
   */
  const calcAdjustedPrice = (basePrice) => Math.round(basePrice * getVehicleInfo().coef);

  /**
   * Показывает toast-уведомление.
   * @param {string} message
   */
  const showToast = (message) => {
    if (!els.toast || !els.toastMessage) return;

    els.toastMessage.textContent = message;
    els.toast.hidden = false;

    window.requestAnimationFrame(() => {
      if (els.toast) {
        els.toast.classList.add('is-visible');
      }
    });

    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
    }

    state.toastTimer = window.setTimeout(() => {
      if (!els.toast) return;
      els.toast.classList.remove('is-visible');
      window.setTimeout(() => {
        if (els.toast && !els.toast.classList.contains('is-visible')) {
          els.toast.hidden = true;
        }
      }, 240);
    }, 2800);
  };

  /**
   * Создаёт SVG-иконку часов для карточки услуги.
   * @returns {SVGSVGElement}
   */
  const createClockIcon = () => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('aria-hidden', 'true');

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', '10');
    circle.setAttribute('cy', '10');
    circle.setAttribute('r', '7.5');

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M10 6v4.2l2.8 1.6');
    path.setAttribute('stroke-linecap', 'round');

    svg.append(circle, path);
    return svg;
  };

  /**
   * Рендерит отфильтрованный список карточек услуг.
   */
  const renderServices = () => {
    if (!els.servicesGrid) return;

    const query = state.searchQuery.trim().toLowerCase();
    const filtered = SERVICES.filter((service) => {
      const matchesCat = state.activeCategory === 'all' || service.category === state.activeCategory;
      const matchesQuery =
        query === '' ||
        service.name.toLowerCase().includes(query) ||
        service.desc.toLowerCase().includes(query) ||
        service.categoryLabel.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (els.servicesCountNum) {
      els.servicesCountNum.textContent = String(filtered.length);
    }

    if (els.servicesEmpty) {
      els.servicesEmpty.hidden = filtered.length > 0;
    }

    const fragment = document.createDocumentFragment();

    filtered.forEach((service) => {
      const isSelected = state.selectedIds.has(service.id);

      const card = document.createElement('article');
      card.className = isSelected ? 'service-card is-selected' : 'service-card';

      const body = document.createElement('div');

      const top = document.createElement('div');
      top.className = 'service-card-top';

      const badge = document.createElement('span');
      badge.className = 'service-cat-badge';
      badge.textContent = service.categoryLabel;

      const time = document.createElement('span');
      time.className = 'service-time';
      time.append(createClockIcon(), document.createTextNode(`~ ${formatDuration(service.durationMin)}`));

      top.append(badge, time);

      const title = document.createElement('h3');
      title.className = 'service-title';
      title.textContent = service.name;

      const desc = document.createElement('p');
      desc.className = 'service-desc';
      desc.textContent = service.desc;

      body.append(top, title, desc);

      const footer = document.createElement('div');
      footer.className = 'service-card-footer';

      const priceWrap = document.createElement('div');
      priceWrap.className = 'service-price';

      const priceLabel = document.createElement('span');
      priceLabel.className = 'service-price-label';
      priceLabel.textContent = 'Стоимость работ';

      const priceValue = document.createElement('span');
      priceValue.className = 'service-price-value';
      priceValue.textContent = `от ${formatPrice(service.price)}`;

      priceWrap.append(priceLabel, priceValue);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = isSelected ? 'add-service-btn is-added' : 'add-service-btn';
      btn.dataset.serviceId = service.id;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.textContent = isSelected ? 'В расчёте ✓' : 'Добавить в расчёт';

      footer.append(priceWrap, btn);
      card.append(body, footer);
      fragment.appendChild(card);
    });

    els.servicesGrid.replaceChildren(fragment);
  };

  /**
   * Рендерит чекбоксы популярных базовых работ в калькуляторе.
   */
  const renderPopularChecks = () => {
    if (!els.popularWorksList) return;

    const popularServices = SERVICES.filter((item) => item.popular);
    const fragment = document.createDocumentFragment();

    popularServices.forEach((service) => {
      const checked = state.selectedIds.has(service.id);

      const label = document.createElement('label');
      label.className = checked ? 'popular-check is-checked' : 'popular-check';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.value = service.id;
      checkbox.checked = checked;

      const info = document.createElement('span');
      info.className = 'popular-check-info';

      const name = document.createElement('span');
      name.className = 'popular-check-name';
      name.textContent = service.name;

      const meta = document.createElement('span');
      meta.className = 'popular-check-meta';
      meta.textContent = `от ${formatPrice(calcAdjustedPrice(service.price))} · ~${formatDuration(service.durationMin)}`;

      info.append(name, meta);
      label.append(checkbox, info);
      fragment.appendChild(label);
    });

    els.popularWorksList.replaceChildren(fragment);
  };

  /**
   * Рендерит список выбранных работ и обновляет итоги калькулятора.
   */
  const renderCalculatorSummary = () => {
    const vehicleInfo = getVehicleInfo();
    const selectedServices = SERVICES.filter((service) => state.selectedIds.has(service.id));

    let totalSum = 0;
    let totalDuration = 0;

    selectedServices.forEach((service) => {
      totalSum += calcAdjustedPrice(service.price);
      totalDuration += service.durationMin;
    });

    if (els.calcTotal) {
      els.calcTotal.textContent = `от ${formatPrice(totalSum)}`;
    }

    if (els.calcCoefBadge) {
      els.calcCoefBadge.textContent = `Коэф. ×${vehicleInfo.coef}`;
    }

    if (els.calcItemsCount) {
      els.calcItemsCount.textContent = String(selectedServices.length);
    }

    if (els.calcDuration) {
      els.calcDuration.textContent = formatDuration(totalDuration);
    }

    if (els.clearCalcBtn) {
      els.clearCalcBtn.hidden = selectedServices.length === 0;
    }

    if (els.selectedServicesEmpty) {
      els.selectedServicesEmpty.hidden = selectedServices.length > 0;
    }

    if (!els.selectedServicesList) return;

    const fragment = document.createDocumentFragment();

    selectedServices.forEach((service) => {
      const row = document.createElement('div');
      row.className = 'selected-work-row';

      const info = document.createElement('div');
      info.className = 'selected-work-info';

      const name = document.createElement('span');
      name.className = 'selected-work-name';
      name.textContent = service.name;

      const sub = document.createElement('span');
      sub.className = 'selected-work-sub';
      sub.textContent = `${service.categoryLabel} · ~ ${formatDuration(service.durationMin)}`;

      info.append(name, sub);

      const right = document.createElement('div');
      right.className = 'selected-work-right';

      const price = document.createElement('span');
      price.className = 'selected-work-price';
      price.textContent = `от ${formatPrice(calcAdjustedPrice(service.price))}`;

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'remove-work-btn';
      removeBtn.dataset.removeId = service.id;
      removeBtn.setAttribute('aria-label', `Удалить «${service.name}» из расчёта`);
      removeBtn.textContent = '×';

      right.append(price, removeBtn);
      row.append(info, right);
      fragment.appendChild(row);
    });

    els.selectedServicesList.replaceChildren(fragment);
  };

  /**
   * Синхронизирует все интерактивные представления после изменения выбора.
   */
  const syncAllViews = () => {
    renderServices();
    renderPopularChecks();
    renderCalculatorSummary();
  };

  /**
   * Переключает наличие услуги в калькуляторе.
   * @param {string} serviceId
   */
  const toggleService = (serviceId) => {
    if (!serviceId) return;
    if (state.selectedIds.has(serviceId)) {
      state.selectedIds.delete(serviceId);
    } else {
      state.selectedIds.add(serviceId);
    }
    syncAllViews();
  };

  /**
   * Управление мобильным меню.
   */
  const setupMobileMenu = () => {
    if (!els.burgerBtn || !els.mobileDrawer) return;

    const closeMenu = () => {
      if (!els.burgerBtn || !els.mobileDrawer) return;
      els.burgerBtn.setAttribute('aria-expanded', 'false');
      els.burgerBtn.setAttribute('aria-label', 'Открыть меню');
      els.mobileDrawer.hidden = true;
    };

    const openMenu = () => {
      if (!els.burgerBtn || !els.mobileDrawer) return;
      els.burgerBtn.setAttribute('aria-expanded', 'true');
      els.burgerBtn.setAttribute('aria-label', 'Закрыть меню');
      els.mobileDrawer.hidden = false;
    };

    els.burgerBtn.addEventListener('click', () => {
      const isExpanded = els.burgerBtn?.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    els.mobileDrawer.addEventListener('click', (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.closest('a')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && els.mobileDrawer && !els.mobileDrawer.hidden) {
        closeMenu();
        els.burgerBtn?.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1040) {
        closeMenu();
      }
    });
  };

  /**
   * Настройка фильтрации и поиска услуг.
   */
  const setupServicesEvents = () => {
    if (els.categoryTabs) {
      els.categoryTabs.addEventListener('click', (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;

        const tab = target.closest('.cat-tab');
        if (!(tab instanceof HTMLButtonElement)) return;

        const category = tab.dataset.category;
        if (!category || category === state.activeCategory) return;

        state.activeCategory = category;

        const tabs = els.categoryTabs?.querySelectorAll('.cat-tab') || [];
        tabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        renderServices();
      });
    }

    if (els.searchInput) {
      els.searchInput.addEventListener('input', (event) => {
        const input = event.target;
        if (!(input instanceof HTMLInputElement)) return;
        state.searchQuery = input.value;
        if (els.searchClearBtn) {
          els.searchClearBtn.hidden = input.value.trim().length === 0;
        }
        renderServices();
      });
    }

    if (els.searchClearBtn && els.searchInput) {
      els.searchClearBtn.addEventListener('click', () => {
        if (!els.searchInput) return;
        els.searchInput.value = '';
        state.searchQuery = '';
        if (els.searchClearBtn) {
          els.searchClearBtn.hidden = true;
        }
        renderServices();
        els.searchInput.focus();
      });
    }

    if (els.resetFiltersBtn) {
      els.resetFiltersBtn.addEventListener('click', () => {
        state.activeCategory = 'all';
        state.searchQuery = '';

        if (els.searchInput) {
          els.searchInput.value = '';
        }
        if (els.searchClearBtn) {
          els.searchClearBtn.hidden = true;
        }

        const tabs = els.categoryTabs?.querySelectorAll('.cat-tab') || [];
        tabs.forEach((btn) => {
          const isAll = btn.getAttribute('data-category') === 'all';
          btn.classList.toggle('is-active', isAll);
          btn.setAttribute('aria-selected', isAll ? 'true' : 'false');
        });

        renderServices();
      });
    }

    if (els.servicesGrid) {
      els.servicesGrid.addEventListener('click', (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;

        const btn = target.closest('.add-service-btn');
        if (!(btn instanceof HTMLButtonElement)) return;

        const serviceId = btn.dataset.serviceId;
        if (!serviceId) return;

        const wasSelected = state.selectedIds.has(serviceId);
        toggleService(serviceId);
        showToast(wasSelected ? 'Услуга удалена из расчёта' : 'Услуга добавлена в калькулятор');
      });
    }
  };

  /**
   * Настройка событий калькулятора (класс авто, чекбоксы, удаление).
   */
  const setupCalculatorEvents = () => {
    if (els.vehicleClassGroup) {
      els.vehicleClassGroup.addEventListener('change', (event) => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement) || target.name !== 'vehicleClass') return;

        state.vehicleClass = target.value;

        const options = els.vehicleClassGroup?.querySelectorAll('.class-option') || [];
        options.forEach((opt) => {
          const input = opt.querySelector('input[type="radio"]');
          opt.classList.toggle('is-selected', Boolean(input && input.checked));
        });

        renderPopularChecks();
        renderCalculatorSummary();
      });
    }

    if (els.popularWorksList) {
      els.popularWorksList.addEventListener('change', (event) => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement) || target.type !== 'checkbox') return;

        if (target.checked) {
          state.selectedIds.add(target.value);
        } else {
          state.selectedIds.delete(target.value);
        }
        syncAllViews();
      });
    }

    if (els.selectedServicesList) {
      els.selectedServicesList.addEventListener('click', (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;

        const btn = target.closest('.remove-work-btn');
        if (!(btn instanceof HTMLButtonElement)) return;

        const removeId = btn.dataset.removeId;
        if (removeId) {
          state.selectedIds.delete(removeId);
          syncAllViews();
        }
      });
    }

    if (els.clearCalcBtn) {
      els.clearCalcBtn.addEventListener('click', () => {
        state.selectedIds.clear();
        syncAllViews();
        showToast('Список работ очищен');
      });
    }
  };

  /**
   * Настройка формы записи и валидации.
   */
  const setupBookingForm = () => {
    if (!els.bookingForm) return;

    const todayISO = getTodayISO();
    if (els.bookingDate) {
      els.bookingDate.min = todayISO;
      els.bookingDate.value = todayISO;
    }

    const fieldConfigs = [
      {
        input: els.bookingName,
        errorEl: getEl('error-name'),
        validate: (val) => {
          if (val.trim().length < 2) return 'Введите имя (минимум 2 символа)';
          return '';
        },
      },
      {
        input: els.bookingPhone,
        errorEl: getEl('error-phone'),
        validate: (val) => {
          const digits = val.replace(/\D/g, '');
          if (digits.length < 10 || digits.length > 15) {
            return 'Укажите корректный номер телефона (от 10 цифр)';
          }
          return '';
        },
      },
      {
        input: els.bookingCar,
        errorEl: getEl('error-car'),
        validate: (val) => {
          if (val.trim().length < 2) return 'Укажите марку и модель автомобиля';
          return '';
        },
      },
      {
        input: els.bookingDate,
        errorEl: getEl('error-date'),
        validate: (val) => {
          if (!val) return 'Выберите желаемую дату визита';
          if (val < getTodayISO()) return 'Дата не может быть раньше сегодняшней';
          return '';
        },
      },
    ];

    /**
     * Сбрасывает ошибку конкретного поля.
     * @param {HTMLInputElement | null} input
     * @param {HTMLElement | null} errorEl
     */
    const clearFieldError = (input, errorEl) => {
      if (input) {
        input.classList.remove('is-error');
        input.removeAttribute('aria-invalid');
      }
      if (errorEl) {
        errorEl.textContent = '';
      }
    };

    /**
     * Показывает ошибку конкретного поля.
     * @param {HTMLInputElement | null} input
     * @param {HTMLElement | null} errorEl
     * @param {string} message
     */
    const setFieldError = (input, errorEl, message) => {
      if (input) {
        input.classList.add('is-error');
        input.setAttribute('aria-invalid', 'true');
      }
      if (errorEl) {
        errorEl.textContent = message;
      }
    };

    // Сброс подсветки ошибок при вводе / изменении
    fieldConfigs.forEach(({ input, errorEl }) => {
      if (!input) return;
      input.addEventListener('input', () => clearFieldError(input, errorEl));
      input.addEventListener('change', () => clearFieldError(input, errorEl));
    });

    els.bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalidInput = null;
      let hasErrors = false;

      fieldConfigs.forEach(({ input, errorEl, validate }) => {
        if (!input) return;
        const message = validate(input.value);
        if (message) {
          hasErrors = true;
          setFieldError(input, errorEl, message);
          if (!firstInvalidInput) {
            firstInvalidInput = input;
          }
        } else {
          clearFieldError(input, errorEl);
        }
      });

      if (hasErrors) {
        firstInvalidInput?.focus();
        return;
      }

      // Формируем номер заявки и сводку
      const year = new Date().getFullYear();
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const orderId = `GP-${year}-${randomNum}`;

      const selectedServices = SERVICES.filter((service) => state.selectedIds.has(service.id));
      const totalSum = selectedServices.reduce((acc, s) => acc + calcAdjustedPrice(s.price), 0);
      const vehicleInfo = getVehicleInfo();

      if (els.successOrderId) {
        els.successOrderId.textContent = orderId;
      }

      if (els.successDetails) {
        const rows = [
          { term: 'Клиент', val: els.bookingName ? els.bookingName.value.trim() : '' },
          { term: 'Телефон', val: els.bookingPhone ? els.bookingPhone.value.trim() : '' },
          { term: 'Автомобиль', val: els.bookingCar ? els.bookingCar.value.trim() : '' },
          { term: 'Класс авто', val: `${vehicleInfo.label} (×${vehicleInfo.coef})` },
          { term: 'Желаемая дата', val: els.bookingDate ? formatDateRu(els.bookingDate.value) : '' },
          {
            term: 'Выбранные работы',
            val:
              selectedServices.length > 0
                ? `${selectedServices.length} поз. · от ${formatPrice(totalSum)}`
                : 'Первичный осмотр / консультация',
          },
        ];

        const fragment = document.createDocumentFragment();
        rows.forEach(({ term, val }) => {
          const row = document.createElement('div');
          row.className = 'success-detail-row';

          const dt = document.createElement('dt');
          dt.textContent = term;

          const dd = document.createElement('dd');
          dd.textContent = val;

          row.append(dt, dd);
          fragment.appendChild(row);
        });

        els.successDetails.replaceChildren(fragment);
      }

      if (els.bookingForm) {
        els.bookingForm.hidden = true;
      }
      if (els.bookingSuccess) {
        els.bookingSuccess.hidden = false;
      }

      showToast(`Заявка ${orderId} успешно оформлена`);
    });

    if (els.bookingResetBtn) {
      els.bookingResetBtn.addEventListener('click', () => {
        if (els.bookingForm) {
          els.bookingForm.reset();
          els.bookingForm.hidden = false;
        }
        if (els.bookingDate) {
          const freshToday = getTodayISO();
          els.bookingDate.min = freshToday;
          els.bookingDate.value = freshToday;
        }
        fieldConfigs.forEach(({ input, errorEl }) => clearFieldError(input, errorEl));
        if (els.bookingSuccess) {
          els.bookingSuccess.hidden = true;
        }
        els.bookingName?.focus();
      });
    }

    if (els.headerBookBtn) {
      els.headerBookBtn.addEventListener('click', () => {
        window.setTimeout(() => {
          if (els.bookingForm && !els.bookingForm.hidden) {
            els.bookingName?.focus({ preventScroll: true });
          }
        }, 350);
      });
    }
  };

  /**
   * Настройка копирования адреса с toast-уведомлением.
   */
  const setupCopyAddress = () => {
    if (!els.copyAddressBtn || !els.serviceAddress) return;

    const fallbackCopy = (text) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
      return copied;
    };

    els.copyAddressBtn.addEventListener('click', async () => {
      const addressText = els.serviceAddress?.textContent?.replace(/\s+/g, ' ').trim();
      if (!addressText) return;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(addressText);
          showToast('Адрес скопирован в буфер обмена');
          return;
        } catch {
          // Падаем в fallback при ограничениях контекста file://
        }
      }

      if (fallbackCopy(addressText)) {
        showToast('Адрес скопирован в буфер обмена');
      } else {
        showToast('Не удалось скопировать адрес автоматически');
      }
    });
  };

  /**
   * Инициализация страницы.
   */
  const init = () => {
    if (els.footerYear) {
      els.footerYear.textContent = String(new Date().getFullYear());
    }

    setupMobileMenu();
    setupServicesEvents();
    setupCalculatorEvents();
    setupBookingForm();
    setupCopyAddress();
    syncAllViews();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
