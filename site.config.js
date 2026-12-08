// Єдине місце для змінних сайту. Змінюйте тут, а не в розмітці.
export default {
    // Тимчасовий домен — замініть на справжній, коли оберете (без слеша в кінці)
    siteUrl: 'https://notarius-kyiv.com.ua',

    phone: '+38 (000) 000-00-00',
    phoneHref: '+380000000000',
    email: 'info@notary.com',

    // Google Search Console: вставте код з тега верифікації (content="...")
    googleSiteVerification: '',

    workingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },

    // Іконки секцій (Font Awesome), у тому ж порядку, що й елементи в locales/*.json
    advantageIcons: ['fa-shield-halved', 'fa-user-lock', 'fa-bolt'],
    serviceIcons: [
        'fa-file-signature', 'fa-house-chimney', 'fa-scroll',
        'fa-briefcase', 'fa-copy', 'fa-people-roof',
    ],
    // Значення <option> форми, у тому ж порядку, що й послуги (+ "other" в кінці)
    serviceKeys: ['attorney', 'realestate', 'inheritance', 'corporate', 'copies', 'family'],

    // Мови: шлях сторінки та мови, які показує її перемикач.
    // Російська доступна тільки з російської сторінки (за вимогою замовника).
    languages: {
        uk: { path: '/', file: 'index.html', switcher: ['uk', 'en'] },
        en: { path: '/en/', file: 'en/index.html', switcher: ['uk', 'en'] },
        ru: { path: '/ru/', file: 'ru/index.html', switcher: ['uk', 'en', 'ru'] },
    },
    defaultLanguage: 'uk',
};
