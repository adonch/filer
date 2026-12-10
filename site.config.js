// Єдине місце для змінних сайту. Змінюйте тут, а не в розмітці.
export default {
    // Тимчасовий домен — замініть на справжній, коли оберете (без слеша в кінці)
    siteUrl: 'https://notarius-kyiv.com.ua',

    phone: '+38 (000) 000-00-00',
    phoneHref: '+380000000000',
    email: 'info@notary.com',

    messengers: {
        telegram: 'https://t.me/+380000000000',
        viber: 'viber://chat?number=%2B380000000000',
        whatsapp: 'https://wa.me/380000000000',
    },
    mapDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=%D0%BF%D1%80%D0%BE%D1%81%D0%BF.+%D0%91%D0%B5%D1%80%D0%B5%D1%81%D1%82%D0%B5%D0%B9%D1%81%D1%8C%D0%BA%D0%B8%D0%B9,+16,+%D0%9A%D0%B8%D1%97%D0%B2',

    // Google Search Console: вставте код з тега верифікації (content="...")
    googleSiteVerification: '',

    workingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },

    // Іконки секцій (Font Awesome), у тому ж порядку, що й елементи в locales/*.json
    advantageIcons: ['fa-shield-halved', 'fa-user-lock', 'fa-bolt', 'fa-file-circle-check'],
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
