// Начальные данные каталога и подготовка localStorage.
// Базовый каталог загружается при первом запуске и служит дефолтом.
const seededProducts = [
    {
        id: 1,
        name: 'Стул "Эко"',
        category: 'Стулья',
        price: 4500,
        lead: 'Лаконичный стул из массива ясеня для кухни и столовой.',
        desc: 'Удобный деревянный стул для ежедневного использования с мягкой посадкой и устойчивой конструкцией.',
        details: ['Массив ясеня', 'Ручная шлифовка', 'Покрытие маслом и воском'],
        specs: { material: 'Ясень, масло', dimensions: '48 x 52 x 84 см', production: '10-14 дней' },
        img: 'img/chair.jpg'
    },
    {
        id: 2,
        name: 'Стол "Лофт"',
        category: 'Столы',
        price: 15000,
        lead: 'Обеденный стол с выразительной фактурой дерева.',
        desc: 'Прочный стол из дуба для семейных ужинов и рабочих встреч.',
        details: ['Столешница из дуба', 'Надежное основание', 'Подходит для кухни-гостиной'],
        specs: { material: 'Дуб, металл', dimensions: '180 x 90 x 76 см', production: '14-18 дней' },
        img: 'img/table.jpg'
    },
    {
        id: 3,
        name: 'Тумба "Минимал"',
        category: 'Тумбы',
        price: 8000,
        lead: 'Компактная прикроватная тумба со скрытым хранением.',
        desc: 'Практичная тумба для спальни с выдвижным ящиком и аккуратной геометрией.',
        details: ['Компактный формат', 'Точная сборка', 'Скрытый ящик'],
        specs: { material: 'Береза, шпон дуба', dimensions: '45 x 38 x 54 см', production: '7-10 дней' },
        img: 'img/pedestal.jpg'
    },
    {
        id: 4,
        name: 'Кресло "Комфорт"',
        category: 'Кресла',
        price: 12000,
        lead: 'Мягкое кресло для отдыха и чтения.',
        desc: 'Глубокая посадка и приятная обивка делают кресло удобным на каждый день.',
        details: ['Эргономичная спинка', 'Износостойкая ткань', 'Усиленный каркас'],
        specs: { material: 'Бук, мебельная ткань', dimensions: '78 x 84 x 96 см', production: '12-16 дней' },
        img: 'img/armchair.jpg'
    },
    {
        id: 5,
        name: 'Диван "Сканди"',
        category: 'Диваны',
        price: 32000,
        lead: 'Прямой диван со спокойным северным силуэтом.',
        desc: 'Универсальный диван для гостиной, рассчитанный на ежедневную эксплуатацию.',
        details: ['Износостойкая ткань', 'Упругий наполнитель', 'Съемные подушки'],
        specs: { material: 'Брус, ткань, ППУ', dimensions: '220 x 96 x 88 см', production: '18-24 дней' },
        img: 'img/sofa.jpg'
    },
    {
        id: 6,
        name: 'Комод "Линия"',
        category: 'Хранение',
        price: 18500,
        lead: 'Вместительный комод с выразительным фасадом.',
        desc: 'Удобное решение для хранения в спальне, прихожей или гостиной.',
        details: ['4 глубоких ящика', 'Плавный ход направляющих', 'Компактная глубина'],
        specs: { material: 'МДФ, шпон дуба', dimensions: '90 x 45 x 110 см', production: '14-18 дней' },
        img: 'img/chest.jpg'
    },
    {
        id: 7,
        name: 'Стеллаж "Модуль"',
        category: 'Хранение',
        price: 21000,
        lead: 'Открытый стеллаж для книг и декора.',
        desc: 'Подходит как для стены, так и для зонирования пространства.',
        details: ['Усиленные полки', 'Стабильный каркас', 'Гибкое применение'],
        specs: { material: 'Металл, дубовый шпон', dimensions: '120 x 36 x 200 см', production: '12-16 дней' },
        img: 'img/shelf.jpg'
    },
    {
        id: 8,
        name: 'Консоль "Галерея"',
        category: 'Консоли',
        price: 12800,
        lead: 'Узкая консоль для прихожей и гостиной.',
        desc: 'Компактная модель для декора и повседневных мелочей.',
        details: ['Малая глубина', 'Удобная высота', 'Сбалансированная геометрия'],
        specs: { material: 'Дуб, сталь', dimensions: '110 x 32 x 82 см', production: '10-12 дней' },
        img: 'img/console.jpg'
    },
    {
        id: 9,
        name: 'Кровать "Тихий дом"',
        category: 'Кровати',
        price: 41000,
        lead: 'Кровать с мягким изголовьем для спокойной спальни.',
        desc: 'Надежная модель с акцентом на комфорт сна и лаконичный внешний вид.',
        details: ['Высокое изголовье', 'Надежное основание', 'Чистый силуэт'],
        specs: { material: 'Бук, ткань, ламели', dimensions: '212 x 172 x 110 см', production: '16-22 дней' },
        img: 'img/bed.jpg'
    },
    {
        id: 10,
        name: 'Торшер "Норд"',
        category: 'Освещение',
        price: 9600,
        lead: 'Напольный светильник для уютного вечернего света.',
        desc: 'Добавляет мягкое освещение в зону отдыха и подчеркивает интерьер.',
        details: ['Мягкий рассеянный свет', 'Устойчивое основание', 'Подходит для спальни и гостиной'],
        specs: { material: 'Металл, текстиль, дерево', dimensions: '45 x 45 x 162 см', production: '5-7 дней' },
        img: 'img/floorlamp.jpg'
    }
];
// Определяем уровень вложенности текущей страницы для корректных относительных путей.
// Проверяем, из какого уровня открыт файл, чтобы правильно собрать относительные ссылки.
const isAssetsPage = window.location.pathname.includes('/assets/');
const isAssetsSubPage = window.location.pathname.includes('/assets/pages/');

// Формирует корректный путь к html с учетом запуска из корня или из /assets.
const pageUrl = page => {
    if (page === 'index.html') {
        if (isAssetsSubPage) return '../../index.html';
        return isAssetsPage ? '../index.html' : './index.html';
    }

    if (isAssetsSubPage) return `./${page}`;
    return isAssetsPage ? `./${page}` : `./assets/pages/${page}`;
};

const assetUrl = path => {
    if (!path) {
        return '';
    }

    if (/^(https?:|data:|blob:|#)/i.test(path)) {
        return path;
    }

    // Нормализуем путь: убираем ../ и приводим images/ к каталогу img/.
    const normalizedPath = String(path)
        .replace(/\\/g, '/')
        .replace(/^\.\//, '')
        .replace(/^\.\.\//, '')
        .replace(/^images\//, 'img/');

    if (isAssetsSubPage) return `../${normalizedPath}`;
    return isAssetsPage ? `./${normalizedPath}` : `./assets/${normalizedPath}`;
};

const mergeSeededProducts = existingProducts => {
    // Базовые товары считаем эталоном и не заменяем пустыми данными.
    if (!Array.isArray(existingProducts) || existingProducts.length === 0) {
        return seededProducts;
    }

    // Кастомные товары пользователя не теряем, добавляем после базового каталога.
    const seededIds = new Set(seededProducts.map(product => product.id));
    const customProducts = existingProducts.filter(product => !seededIds.has(product.id));
    return [...seededProducts, ...customProducts];
};

const normalizeStoredOrders = (orders, users = []) => {
    // Нормализуем старые заказы из localStorage, чтобы структура была полной.
    if (!Array.isArray(orders)) {
        return [];
    }

    return orders.map(order => {
        const matchedUser = users.find(user => user.id === order?.userId);
        const items = Array.isArray(order?.items) ? order.items : [];
        const calculatedTotal = items.reduce((sum, item) => sum + ((Number(item?.price) || 0) * (Number(item?.qty) || 0)), 0);

        return {
            ...order,
            id: order?.id || Date.now() + Math.floor(Math.random() * 1000),
            userName: order?.userName || matchedUser?.name || 'Клиент не указан',
            items,
            total: Number(order?.total) || calculatedTotal,
            status: order?.status || 'Новый'
        };
    });
};

const initData = () => {
    // Синхронизируем localStorage: товары, отзывы, заказы и корзину.
    const storedProducts = JSON.parse(localStorage.getItem('products'));
    localStorage.setItem('products', JSON.stringify(mergeSeededProducts(storedProducts)));

    // Заполняем localStorage начальными данными только при первом запуске.
    if (!localStorage.getItem('reviews')) {
        localStorage.setItem('reviews', JSON.stringify([
            { id: 1, name: 'Иван', text: 'Отличное качество!', rating: 5 }
        ]));
    }

    const storedOrders = JSON.parse(localStorage.getItem('orders'));
    localStorage.setItem('orders', JSON.stringify(normalizeStoredOrders(storedOrders, [])));

    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
};

// Работа с localStorage
// Унифицированные геттер/сеттер для JSON-данных.
const getStr = key => JSON.parse(localStorage.getItem(key)) || [];
const setStr = (key, val) => localStorage.setItem(key, JSON.stringify(val));

const escapeHtml = value => String(value ?? '')
    // Экранируем пользовательский текст перед вставкой в HTML.
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const normalizeText = value => String(value ?? '')
    .toLowerCase()
    .replace(/"/g, '')
    .replace(/ё/g, 'е')
    .trim();

const getFallbackImageByCategory = category => {
    // Резервная картинка по категории, если основное изображение отсутствует.
    const normalizedCategory = normalizeText(category);

    if (normalizedCategory.includes('стул')) return 'img/chair.jpg';
    if (normalizedCategory.includes('стол')) return 'img/table.jpg';
    if (normalizedCategory.includes('тумб')) return 'img/pedestal.jpg';
    if (normalizedCategory.includes('кресл')) return 'img/armchair.jpg';
    if (normalizedCategory.includes('диван')) return 'img/sofa.jpg';
    if (normalizedCategory.includes('кроват')) return 'img/bed.jpg';
    if (normalizedCategory.includes('консол')) return 'img/console.jpg';
    if (normalizedCategory.includes('освещ') || normalizedCategory.includes('торшер') || normalizedCategory.includes('свет')) return 'img/floorlamp.jpg';
    if (normalizedCategory.includes('хранен')) return 'img/chest.jpg';

    return 'img/chair.jpg';
};

const getFallbackImageByName = name => {
    // Более точный резерв: сначала пытаемся подобрать картинку по названию.
    const normalizedName = normalizeText(name);

    const knownModels = [
        { match: ['стул', 'эко'], img: 'img/chair.jpg' },
        { match: ['стол', 'лофт'], img: 'img/table.jpg' },
        { match: ['тумба', 'минимал'], img: 'img/pedestal.jpg' },
        { match: ['кресло', 'комфорт'], img: 'img/armchair.jpg' },
        { match: ['диван', 'сканди'], img: 'img/sofa.jpg' },
        { match: ['комод', 'линия'], img: 'img/chest.jpg' },
        { match: ['стеллаж', 'модуль'], img: 'img/shelf.jpg' },
        { match: ['консоль', 'галерея'], img: 'img/console.jpg' },
        { match: ['кровать', 'тихий дом'], img: 'img/bed.jpg' },
        { match: ['торшер', 'норд'], img: 'img/floorlamp.jpg' }
    ];

    const exactModel = knownModels.find(model => model.match.every(part => normalizedName.includes(part)));
    if (exactModel) {
        return exactModel.img;
    }

    if (normalizedName.includes('стул')) return 'img/chair.jpg';
    if (normalizedName.includes('стол')) return 'img/table.jpg';
    if (normalizedName.includes('тумб')) return 'img/pedestal.jpg';
    if (normalizedName.includes('кресл')) return 'img/armchair.jpg';
    if (normalizedName.includes('диван')) return 'img/sofa.jpg';
    if (normalizedName.includes('кроват')) return 'img/bed.jpg';
    if (normalizedName.includes('стеллаж')) return 'img/shelf.jpg';
    if (normalizedName.includes('комод')) return 'img/chest.jpg';
    if (normalizedName.includes('консол')) return 'img/console.jpg';
    if (normalizedName.includes('торшер') || normalizedName.includes('свет')) return 'img/floorlamp.jpg';

    return '';
};

const resolveProductImage = (item, products = []) => {
    // Ищем изображение по приоритету: id -> item.img -> имя/категория.
    const normalizedName = normalizeText(item?.name);
    const normalizedCategory = normalizeText(item?.category);

    // Пытаемся найти картинку по id, имени или категории, чтобы не было "пустых" карточек.
    const matchedProduct = products.find(product => product.id === item?.id)
        || products.find(product => normalizeText(product.name) === normalizedName)
        || products.find(product => normalizedName && (normalizedName.includes(normalizeText(product.name)) || normalizeText(product.name).includes(normalizedName)))
        || products.find(product => normalizeText(product.category) === normalizedCategory);

    if (matchedProduct?.img) {
        return matchedProduct.img;
    }

    if (item?.img) {
        return item.img;
    }

    const imageByName = getFallbackImageByName(item?.name);
    if (imageByName) {
        return imageByName;
    }

    return getFallbackImageByCategory(item?.category);
};

const loadExternalScript = src => new Promise((resolve, reject) => {
    const existingScript = document.querySelector(`script[src="${src}"]`);
    if (existingScript) {
        if (existingScript.dataset.loaded === 'true') {
            resolve();
            return;
        }

        existingScript.addEventListener('load', () => resolve(), { once: true });
        existingScript.addEventListener('error', () => reject(new Error(`Не удалось загрузить скрипт: ${src}`)), { once: true });
        return;
    }

    // Динамически подключаем внешний скрипт, если его еще нет на странице.
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.addEventListener('load', () => {
        script.dataset.loaded = 'true';
        resolve();
    }, { once: true });
    script.addEventListener('error', () => reject(new Error(`Не удалось загрузить скрипт: ${src}`)), { once: true });
    document.body.appendChild(script);
});

const ensureSiteDialog = () => {
    let dialog = document.getElementById('site-dialog');
    if (dialog) {
        return dialog;
    }

    // Создаем DOM-разметку диалога один раз и переиспользуем.
    dialog = document.createElement('div');
    dialog.id = 'site-dialog';
    dialog.className = 'site-dialog';
    dialog.innerHTML = `
        <div class="site-dialog__backdrop"></div>
        <div class="site-dialog__panel" role="dialog" aria-modal="true" aria-labelledby="site-dialog-title" aria-describedby="site-dialog-message">
            <span class="site-dialog__eyebrow">HandCraft</span>
            <h3 class="site-dialog__title" id="site-dialog-title">Подтвердите действие</h3>
            <p class="site-dialog__message" id="site-dialog-message"></p>
            <div class="site-dialog__actions"></div>
        </div>
    `;

    document.body.appendChild(dialog);
    return dialog;
};

const closeSiteDialog = dialog => {
    dialog.classList.remove('is-visible');
    syncDialogOpenState();
};

const syncDialogOpenState = () => {
    const hasVisibleOverlay = document.querySelector('.site-dialog.is-visible, .cart-modal.is-visible');
    document.body.classList.toggle('dialog-open', Boolean(hasVisibleOverlay));
};

const showSiteDialog = ({ title = 'Подтвердите действие', message = '', confirmText = 'OK', cancelText = '', tone = 'default' } = {}) => new Promise(resolve => {
    const dialog = ensureSiteDialog();
    const titleEl = dialog.querySelector('.site-dialog__title');
    const messageEl = dialog.querySelector('.site-dialog__message');
    const actionsEl = dialog.querySelector('.site-dialog__actions');
    const panel = dialog.querySelector('.site-dialog__panel');

    titleEl.textContent = String(title ?? '');
    messageEl.textContent = String(message ?? '');
    actionsEl.innerHTML = '';
    panel.dataset.tone = tone;

    // Возвращаем промис: true для подтверждения, false для отмены.
    const cleanup = value => {
        closeSiteDialog(dialog);
        document.removeEventListener('keydown', handleKeydown);
        resolve(value);
    };

    const confirmButton = document.createElement('button');
    confirmButton.type = 'button';
    confirmButton.className = 'btn site-dialog__button';
    confirmButton.textContent = String(confirmText ?? 'OK');
    confirmButton.addEventListener('click', () => cleanup(true));
    actionsEl.appendChild(confirmButton);

    if (cancelText) {
        const cancelButton = document.createElement('button');
        cancelButton.type = 'button';
        cancelButton.className = 'btn btn-secondary site-dialog__button';
        cancelButton.textContent = String(cancelText ?? '');
        cancelButton.addEventListener('click', () => cleanup(false));
        actionsEl.appendChild(cancelButton);
    }

    const handleKeydown = event => {
        if (event.key === 'Escape') {
            cleanup(false);
        }
        if (event.key === 'Enter') {
            cleanup(true);
        }
    };

    dialog.querySelector('.site-dialog__backdrop').onclick = () => cleanup(false);
    document.addEventListener('keydown', handleKeydown);
    dialog.classList.add('is-visible');
    syncDialogOpenState();
    confirmButton.focus();
});

window.showSiteDialog = showSiteDialog;
window.alert = message => showSiteDialog({ message: String(message ?? '') });
window.confirm = message => showSiteDialog({ message: String(message ?? ''), confirmText: 'Подтвердить', cancelText: 'Отмена' });

const renderFooter = () => {
    if (document.querySelector('.site-footer')) return;

    // Футер рендерим через JS, чтобы не дублировать его в каждом HTML.
    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML = `
        <div class="footer-shell">
            <div class="footer-brand">
                <span class="footer-kicker">HandCraft Furniture</span>
                <h3>Авторская мебель для интерьеров, где хочется жить медленнее.</h3>
                <p>Проектируем и изготавливаем мебель вручную: от столов и кресел до компактных тумб и акцентных предметов.</p>
            </div>
            <div class="footer-column">
                <h4>Навигация</h4>
                <a href="${pageUrl('index.html')}">Главная</a>
                <a href="${pageUrl('catalog.html')}">Каталог</a>
                <a href="${pageUrl('reviews.html')}">Отзывы</a>
            </div>
            <div class="footer-column">
                <h4>Контакты</h4>
                <p>Казань, студия ручной мебели</p>
                <a href="tel:+74951234567">+7 (495) 123-45-67</a>
                <a href="mailto:hello@handcraft.local">hello@handcraft.local</a>
            </div>
            <div class="footer-column">
                <h4>Почему мы</h4>
                <p>Натуральные материалы</p>
                <p>Малые тиражи</p>
                <p>Индивидуальная отделка</p>
            </div>
        </div>
        <div class="footer-bottom">
            <p>© 2026 HandCraft Furniture. Ручная работа, честные материалы, спокойный дизайн.</p>
        </div>
    `;

    document.body.appendChild(footer);
};

// Навигация и бургер-меню
// Управляем открытием мобильного меню и выпадающих пунктов.
const setupNav = () => {
    const nav = document.getElementById('nav-links');
    const burger = document.getElementById('burger');
    if (!nav || !burger) return;

    const setMenuState = isOpen => {
        // Синхронизируем CSS-классы и aria-атрибуты состояния меню.
        nav.classList.toggle('active', isOpen);
        burger.classList.toggle('active', isOpen);
        burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };

    burger.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        setMenuState(!nav.classList.contains('active'));
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            setMenuState(false);
            nav.querySelectorAll('.nav-dropdown').forEach(dropdown => dropdown.classList.remove('open'));
        });
    });

    const dropdowns = nav.querySelectorAll('.nav-dropdown');
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.nav-dropdown-toggle');
        if (!toggle) return;

        toggle.addEventListener('click', event => {
            event.stopPropagation();
            const willOpen = !dropdown.classList.contains('open');

            dropdowns.forEach(item => {
                item.classList.remove('open');
                const button = item.querySelector('.nav-dropdown-toggle');
                if (button) button.setAttribute('aria-expanded', 'false');
            });

            dropdown.classList.toggle('open', willOpen);
            toggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
    });

    document.addEventListener('click', event => {
        if (event.target.closest('#burger')) return;

        if (!event.target.closest('nav')) {
            setMenuState(false);
        }

        if (event.target.closest('.nav-dropdown')) return;

        dropdowns.forEach(dropdown => {
            dropdown.classList.remove('open');
            const toggle = dropdown.querySelector('.nav-dropdown-toggle');
            if (toggle) toggle.setAttribute('aria-expanded', 'false');
        });
    });
};

const setupThemeToggle = () => {
    // Тему сохраняем в localStorage.
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    // Восстанавливаем выбранную тему между перезагрузками страницы.
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }

    const updateThemeIcon = () => {
        // Обновляем иконку переключателя в зависимости от текущей темы.
        themeToggle.textContent = document.body.classList.contains('dark-theme') ? '\u2600' : '\uD83C\uDF19';
    };

    updateThemeIcon();
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
        updateThemeIcon();
    });
};

const setupAboutTabs = () => {
    const tabsRoot = document.getElementById('about-tabs');
    if (!tabsRoot) return;

    const buttons = tabsRoot.querySelectorAll('.about-tab-btn');
    const panels = tabsRoot.querySelectorAll('.about-tab-panel');

    // Вкладки: активируем выбранную кнопку и связанный контент.
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const key = button.dataset.tab;

            buttons.forEach(btn => {
                const isActive = btn === button;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });

            panels.forEach(panel => {
                panel.classList.toggle('active', panel.dataset.panel === key);
            });
        });
    });
};

const setupAccordion = () => {
    const accordion = document.getElementById('faq-accordion');
    if (!accordion) return;

    // Аккордеон: одновременно открыт только один пункт.
    accordion.querySelectorAll('.accordion-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.accordion-item');
            if (!item) return;

            accordion.querySelectorAll('.accordion-item').forEach(entry => {
                if (entry !== item) {
                    entry.classList.remove('active');
                }
            });

            item.classList.toggle('active');
        });
    });
};

const setupFurnitureOrderForm = () => {
    const orderForm = document.getElementById('furniture-order-form');
    if (!orderForm) return;

    orderForm.addEventListener('submit', event => {
        event.preventDefault();

        const formData = new FormData(orderForm);
        const name = String(formData.get('name') || '').trim();
        const phone = String(formData.get('phone') || '').trim();
        const address = String(formData.get('address') || '').trim();
        const item = String(formData.get('item') || '').trim();
        const comment = String(formData.get('comment') || '').trim();

        // Минимальная валидация: без этих полей заявку не отправляем.
        if (!name || !phone || !item) {
            showSiteDialog({ title: 'Проверьте форму', message: 'Заполните имя, телефон и тип мебели.' });
            return;
        }

        // Сохраняем заявку в localStorage как простой список запросов.
        const requests = getStr('furnitureRequests');
        requests.push({
            id: Date.now(),
            name,
            phone,
            address,
            item,
            comment,
            createdAt: new Date().toISOString()
        });
        setStr('furnitureRequests', requests);
        orderForm.reset();
        showSiteDialog({ title: 'Заявка отправлена', message: 'Спасибо! Мы свяжемся с вами для уточнения деталей заказа.' });
    });
};

// Слайдер на главной
const setupSlider = () => {
    const slidesContainer = document.querySelector('.slides');
    if (!slidesContainer) return;

    const slides = Array.from(document.querySelectorAll('.slide'));
    let currentIndex = 0;
    const slidesCount = slides.length;

    const syncActiveSlideMedia = () => {
        slides.forEach((slide, index) => {
            const video = slide.querySelector('video');
            if (!video) return;

            if (index === currentIndex) {
                video.currentTime = 0;
                const playPromise = video.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                    playPromise.catch(() => {});
                }
            } else {
                video.pause();
                video.currentTime = 0;
            }
        });
    };

    const moveSlider = (dir) => {
        // Зацикливаем слайды и двигаем контейнер на ширину экрана.
        currentIndex = (currentIndex + dir + slidesCount) % slidesCount;
        slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
        syncActiveSlideMedia();
    };

    document.querySelector('.prev')?.addEventListener('click', () => moveSlider(-1));
    document.querySelector('.next')?.addEventListener('click', () => moveSlider(1));

    slides.forEach(slide => {
        const video = slide.querySelector('video');
        if (!video) return;

        video.addEventListener('ended', () => {
            if (slides[currentIndex] === slide) {
                moveSlider(1);
            }
        });
    });

    syncActiveSlideMedia();
};

// Рендер каталога
const renderCatalog = () => {
    // Пайплайн рендера: фильтр -> поиск -> сортировка -> вывод.
    // На главной используем "featured", на странице каталога — полную сетку.
    const grid = document.getElementById('catalog-grid');
    const featuredGrid = document.getElementById('featured-catalog-grid');
    const categoriesContainer = document.getElementById('catalog-categories');
    const searchInput = document.getElementById('catalog-search');
    const sortSelect = document.getElementById('catalog-sort');
    const products = getStr('products');
    const categories = ['Все', ...new Set(products.map(product => product.category || 'Другое'))];
    const selectedCategory = categoriesContainer?.dataset.activeCategory || 'Все';
    const searchQuery = (searchInput?.value || '').trim().toLowerCase();
    const sortMode = sortSelect?.value || 'default';

    let filteredProducts = selectedCategory === 'Все'
        ? products
        : products.filter(product => (product.category || 'Другое') === selectedCategory);

    // Поиск проверяет название, описание и категорию.
    if (searchQuery) {
        filteredProducts = filteredProducts.filter(product => {
            const inName = String(product.name || '').toLowerCase().includes(searchQuery);
            const inLead = String(product.lead || '').toLowerCase().includes(searchQuery);
            const inCategory = String(product.category || '').toLowerCase().includes(searchQuery);
            return inName || inLead || inCategory;
        });
    }

    // Сортируем копию массива, чтобы не мутировать исходные данные.
    if (sortMode === 'price-asc') {
        filteredProducts = [...filteredProducts].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortMode === 'price-desc') {
        filteredProducts = [...filteredProducts].sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortMode === 'name-asc') {
        filteredProducts = [...filteredProducts].sort((a, b) => String(a.name).localeCompare(String(b.name), 'ru'));
    } else if (sortMode === 'name-desc') {
        filteredProducts = [...filteredProducts].sort((a, b) => String(b.name).localeCompare(String(a.name), 'ru'));
    }

    if (categoriesContainer) {
        categoriesContainer.innerHTML = categories.map(category => `
            <button class="category-pill ${category === selectedCategory ? 'active' : ''}" data-category="${category}">${category}</button>
        `).join('');

        categoriesContainer.querySelectorAll('.category-pill').forEach(button => {
            button.addEventListener('click', () => {
                categoriesContainer.dataset.activeCategory = button.dataset.category;
                renderCatalog();
            });
        });
    }

    if (searchInput && !searchInput.dataset.bound) {
        searchInput.addEventListener('input', renderCatalog);
        searchInput.dataset.bound = 'true';
    }

    if (sortSelect && !sortSelect.dataset.bound) {
        sortSelect.addEventListener('change', renderCatalog);
        sortSelect.dataset.bound = 'true';
    }

    if (grid) {
        if (filteredProducts.length === 0) {
            grid.innerHTML = '<p>Ничего не найдено. Попробуйте изменить поиск или сортировку.</p>';
        } else {
            grid.innerHTML = filteredProducts.map(p => `
                <div class="card fade-in">
                    <img src="${assetUrl(p.img)}" alt="${p.name}">
                    <div class="card-body">
                        <span class="card-chip">${p.category || 'Ручная работа'}</span>
                        <h3 class="card-title">${p.name}</h3>
                        <p class="card-text">${p.lead || p.desc}</p>
                        <p class="card-price">${p.price} ₽</p>
                        <a href="${pageUrl('product.html')}?id=${p.id}" class="btn">Подробнее</a>
                    </div>
                </div>
            `).join('');
        }
    }

    if (featuredGrid) {
        featuredGrid.innerHTML = products.slice(0, 3).map(p => `
            <div class="card fade-in">
                <img src="${assetUrl(p.img)}" alt="${p.name}">
                <div class="card-body">
                    <span class="card-chip">${p.category || 'Ручная работа'}</span>
                    <h3 class="card-title">${p.name}</h3>
                    <p class="card-text">${p.lead || p.desc}</p>
                    <p class="card-price">${p.price} ₽</p>
                    <a href="${pageUrl('product.html')}?id=${p.id}" class="btn">Подробнее</a>
                </div>
            </div>
        `).join('');
    }

    triggerFadeIn();
};

// Рендер страницы товара
const renderProduct = () => {
    const container = document.getElementById('product-details');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'), 10);
    const product = getStr('products').find(p => p.id === id);

    if (!product) {
        container.innerHTML = '<p>Товар не найден.</p>';
        return;
    }

    container.innerHTML = `
        <div class="product-layout fade-in">
            <img src="${assetUrl(product.img)}" class="product-image" alt="${product.name}">
            <div class="product-content">
                <span class="product-badge">Мебель ручной работы</span>
                <h2>${product.name}</h2>
                <p class="product-lead">${product.lead || ''}</p>
                <h3 class="product-price">${product.price} ₽</h3>
                <p class="product-description">${product.desc || ''}</p>
                <div class="product-specs">
                    <div class="spec-item"><span>Материалы</span><strong>${product.specs?.material || 'Под заказ'}</strong></div>
                    <div class="spec-item"><span>Размер</span><strong>${product.specs?.dimensions || 'Уточняется'}</strong></div>
                    <div class="spec-item"><span>Изготовление</span><strong>${product.specs?.production || 'До 14 дней'}</strong></div>
                </div>
                <ul class="product-features">
                    ${(product.details || []).map(detail => `<li>${detail}</li>`).join('')}
                </ul>
                <div class="product-actions">
                    <button class="btn" data-action="add-to-cart" data-product-id="${product.id}">В корзину</button>
                </div>
            </div>
        </div>
    `;

    triggerFadeIn();
};

const addToCart = id => {
    // Если товар уже в корзине, увеличиваем количество, а не дублируем строку.
    const cart = getStr('cart');
    const existing = cart.find(item => item.id === id);
    // При повторном добавлении просто увеличиваем qty.
    if (existing) {
        existing.qty += 1;
    } else {
        const product = getStr('products').find(p => p.id === id);
        if (!product) return;
        cart.push({ ...product, qty: 1 });
    }

    setStr('cart', cart);
    openCartModal();
};

const ensureCartModal = () => {
    let cartModal = document.getElementById('cart-modal');
    if (cartModal) return cartModal;

    cartModal = document.createElement('div');
    cartModal.id = 'cart-modal';
    cartModal.className = 'cart-modal';
    cartModal.setAttribute('aria-hidden', 'true');
    cartModal.innerHTML = `
        <div class="cart-modal__backdrop" data-action="close-cart-modal"></div>
        <div class="cart-modal__panel" role="dialog" aria-modal="true" aria-labelledby="cart-modal-title">
            <div class="cart-modal__header">
                <h2 id="cart-modal-title">Корзина</h2>
                <button class="cart-modal__close" type="button" aria-label="Закрыть корзину" data-action="close-cart-modal">×</button>
            </div>
            <div id="cart-content" class="cart-list cart-modal__content"></div>
            <div class="cart-summary cart-modal__summary">
                <h3 id="cart-total">Итого: 0 ₽</h3>
                <button class="btn btn-secondary" id="clear-cart-btn" type="button">Очистить корзину</button>
                <button class="btn" id="checkout-btn" type="button">Оформить заказ</button>
            </div>
        </div>
    `;

    document.body.appendChild(cartModal);
    return cartModal;
};

const closeCartModal = () => {
    const cartModal = document.getElementById('cart-modal');
    if (!cartModal) return;

    cartModal.classList.remove('is-visible');
    cartModal.setAttribute('aria-hidden', 'true');
    syncDialogOpenState();
};

const openCartModal = () => {
    const cartModal = ensureCartModal();
    cartModal.classList.add('is-visible');
    cartModal.setAttribute('aria-hidden', 'false');
    renderCart();
    syncDialogOpenState();
    cartModal.querySelector('.cart-modal__close')?.focus();
};

const renderCart = () => {
    // После любых изменений корзины полностью перерисовываем блок.
    const container = document.getElementById('cart-content');
    const totalEl = document.getElementById('cart-total');
    if (!container || !totalEl) return;

    const cart = getStr('cart');
    if (cart.length === 0) {
        container.innerHTML = '<p>Ваша корзина пуста.</p>';
        totalEl.innerText = 'Итого: 0 ₽';
        return;
    }

    container.innerHTML = cart.map((item, index) => `
        <article class="cart-card">
            <img class="cart-card__image" src="${escapeHtml(assetUrl(item.img))}" alt="${escapeHtml(item.name)}">
            <div class="cart-card__content">
                <div class="cart-card__head">
                    <div>
                        <span class="card-chip">${escapeHtml(item.category || 'Мебель')}</span>
                        <h3 class="cart-card__title">${escapeHtml(item.name)}</h3>
                        <p class="cart-card__lead">${escapeHtml(item.lead || '')}</p>
                    </div>
                    <button class="btn btn-danger btn-small" data-action="remove-cart-item" data-cart-index="${index}">Удалить</button>
                </div>
                <div class="cart-card__meta">
                    <div class="cart-card__meta-item">
                        <span>Цена</span>
                        <strong>${item.price} ₽</strong>
                    </div>
                    <div class="cart-card__meta-item">
                        <span>Количество</span>
                        <input class="cart-qty-input" type="number" min="1" value="${item.qty}" data-action="update-cart-qty" data-cart-index="${index}">
                    </div>
                    <div class="cart-card__meta-item">
                        <span>Сумма</span>
                        <strong>${item.price * item.qty} ₽</strong>
                    </div>
                </div>
            </div>
        </article>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    totalEl.innerText = `Итого: ${total} ₽`;
};

const updateQty = (index, qty) => {
    // Количество ограничиваем целым числом не меньше 1.
    const cart = getStr('cart');
    if (!cart[index]) return;
    cart[index].qty = Math.max(1, parseInt(qty, 10) || 1);
    setStr('cart', cart);
    renderCart();
};

const removeCart = index => {
    const cart = getStr('cart');
    cart.splice(index, 1);
    setStr('cart', cart);
    renderCart();
};

const clearCart = () => {
    setStr('cart', []);
    renderCart();
};

const checkout = () => {
    // Превращаем текущее содержимое корзины в заказ.
    const cart = getStr('cart');
    if (cart.length === 0) {
        showSiteDialog({ title: 'Корзина', message: 'Корзина пуста!' });
        return;
    }

    const orders = getStr('orders');
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    orders.push({
        id: Date.now(),
        userId: null,
        userName: 'Гость',
        items: cart,
        total,
        status: 'Новый'
    });

    setStr('orders', orders);
    clearCart();
    showSiteDialog({
        title: 'Заказ оформлен',
        message: 'Заказ успешно оформлен. Менеджер свяжется с вами для подтверждения.'
    });
};

const renderReviews = () => {
    // Рендерим список отзывов и звезды рейтинга.
    const container = document.getElementById('reviews-list');
    if (!container) return;

    const reviews = getStr('reviews');
    container.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-card__head">
                <strong>${escapeHtml(review.name)}</strong>
                <span class="review-rating" aria-label="Оценка ${review.rating} из 5">
                    ${Array.from({ length: review.rating }, () => `<img src="${assetUrl('icon/star.svg')}" alt="" loading="lazy">`).join('')}
                </span>
            </div>
            <p>${escapeHtml(review.text)}</p>
        </div>
    `).join('');
};

const addReview = () => {
    const name = document.getElementById('rev-name')?.value.trim();
    const text = document.getElementById('rev-text')?.value.trim();
    const rating = parseInt(document.getElementById('rev-rating')?.value || '5', 10);

    if (!name || !text) {
        alert('Заполните имя и текст');
        return;
    }

    const reviews = getStr('reviews');
    reviews.push({ id: Date.now(), name, text, rating });
    setStr('reviews', reviews);

    document.getElementById('rev-name').value = '';
    document.getElementById('rev-text').value = '';
    document.getElementById('rev-rating').value = '5';
    renderReviewFormRating();
    renderReviews();
};

const renderReviewFormRating = () => {
    const select = document.getElementById('rev-rating');
    const starsContainer = document.getElementById('rev-rating-stars');
    if (!select || !starsContainer) return;

    const rating = parseInt(select.value || '5', 10);
    const safeRating = Number.isNaN(rating) ? 5 : Math.min(Math.max(rating, 1), 5);
    starsContainer.innerHTML = Array.from(
        { length: safeRating },
        () => `<img src="${assetUrl('icon/star.svg')}" alt="" loading="lazy">`
    ).join('');
};

const initReviewsMap = () => {
    // Не монтируем карту повторно при повторной инициализации.
    const mapContainer = document.getElementById('map');
    if (!mapContainer) return;

    // Вставляем iframe карты только один раз.
    if (mapContainer.dataset.mapReady === 'true') return;

    mapContainer.innerHTML = `
        <iframe
            title="HandCraft на Google Maps"
            src="https://www.google.com/maps?q=55.796127,49.106414&z=13&output=embed"
            width="100%"
            height="100%"
            style="border:0; display:block;"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen>
        </iframe>
    `;
    mapContainer.dataset.mapReady = 'true';
};

const initCartModal = () => {
    const cartModal = ensureCartModal();
    if (!cartModal) return;

    document.getElementById('clear-cart-btn')?.addEventListener('click', clearCart);
    document.getElementById('checkout-btn')?.addEventListener('click', checkout);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && cartModal.classList.contains('is-visible')) {
            closeCartModal();
        }
    });
    renderCart();
};

const initReviewsPage = () => {
    // Инициализируем отзывы только на странице отзывов.
    if (!document.getElementById('reviews-list')) return;

    document.getElementById('add-review-btn')?.addEventListener('click', addReview);
    document.getElementById('rev-rating')?.addEventListener('change', renderReviewFormRating);
    renderReviewFormRating();
    renderReviews();
    initReviewsMap();
};

const setupDelegatedActions = () => {
    // Один обработчик на документ: удобно для динамически перерисованных карточек.
    document.addEventListener('click', event => {
        const actionElement = event.target.closest('[data-action]');
        if (!actionElement) return;

        const productId = parseInt(actionElement.dataset.productId || '', 10);
        const cartIndex = parseInt(actionElement.dataset.cartIndex || '', 10);

        switch (actionElement.dataset.action) {
            case 'add-to-cart':
                addToCart(productId);
                break;
            case 'close-cart-modal':
                closeCartModal();
                break;
            case 'remove-cart-item':
                removeCart(cartIndex);
                break;
            default:
                break;
        }
    });

    document.addEventListener('change', event => {
        // Обрабатываем изменение количества в input[type=number].
        const actionElement = event.target.closest('[data-action]');
        if (!actionElement) return;

        if (actionElement.dataset.action === 'update-cart-qty') {
            updateQty(parseInt(actionElement.dataset.cartIndex || '', 10), event.target.value);
        }

    });
};

// Анимации появления при скролле
const triggerFadeIn = () => {
    const elements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    });
    elements.forEach(el => observer.observe(el));
};

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    // Инициализируем только те части интерфейса, которые есть на текущей странице.
    initData();
    setupNav();
    setupThemeToggle();
    setupAboutTabs();
    setupAccordion();
    setupFurnitureOrderForm();
    setupDelegatedActions();
    renderFooter();
    setupSlider();
    renderCatalog();
    renderProduct();
    initCartModal();
    initReviewsPage();
    triggerFadeIn();

});





