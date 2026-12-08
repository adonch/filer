import { resolve } from 'path';
import fs from 'fs';
import { defineConfig } from 'vite';
import handlebars from 'vite-plugin-handlebars';
import siteConfig from './site.config.js';

const locales = {
    uk: JSON.parse(fs.readFileSync(resolve(__dirname, 'locales/uk.json'), 'utf-8')),
    en: JSON.parse(fs.readFileSync(resolve(__dirname, 'locales/en.json'), 'utf-8')),
    ru: JSON.parse(fs.readFileSync(resolve(__dirname, 'locales/ru.json'), 'utf-8')),
};

function getPageContext(pagePath) {
    const normalized = pagePath.replace(/\\/g, '/');
    let lang = 'uk';
    if (normalized.includes('/en/') || normalized.endsWith('/en') || normalized === 'en/index.html') {
        lang = 'en';
    } else if (normalized.includes('/ru/') || normalized.endsWith('/ru') || normalized === 'ru/index.html') {
        lang = 'ru';
    }

    const t = locales[lang];
    const langRule = siteConfig.languages[lang];

    // Формуємо список перемикача мов
    const availableLangs = langRule.switcher.map((code) => {
        const item = siteConfig.languages[code];
        const targetLocale = locales[code];
        return {
            code,
            label: targetLocale.switchLabel,
            path: item.path,
            isActive: code === lang,
        };
    });

    // Підготовка переваг (додаємо іконки та затримки)
    const advantages = t.advantages.items.map((item, idx) => ({
        ...item,
        icon: siteConfig.advantageIcons[idx] || 'fa-shield-halved',
        delayClass: `delay-${idx + 1}`,
    }));

    // Підготовка послуг (додаємо іконки та затримки)
    const services = t.services.items.map((item, idx) => ({
        ...item,
        icon: siteConfig.serviceIcons[idx] || 'fa-file-signature',
        delayClass: idx % 3 === 0 ? '' : `delay-${idx % 3}`,
    }));

    // Опції для форми
    const formServiceOptions = t.services.items.map((item, idx) => ({
        value: siteConfig.serviceKeys[idx] || `service_${idx}`,
        label: item.title,
    }));

    // Поточна адреса сторінки
    const currentCanonicalUrl = `${siteConfig.siteUrl}${langRule.path === '/' ? '' : langRule.path}`;

    return {
        ...t,
        site: siteConfig,
        lang,
        canonicalUrl: currentCanonicalUrl,
        availableLangs,
        advantages,
        services,
        formServiceOptions,
    };
}

export default defineConfig({
    plugins: [
        handlebars({
            partialDirectory: resolve(__dirname, 'partials'),
            context: (pagePath) => getPageContext(pagePath),
            helpers: {
                json: (context) => JSON.stringify(context),
            },
        }),
    ],
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                en: resolve(__dirname, 'en/index.html'),
                ru: resolve(__dirname, 'ru/index.html'),
            },
        },
    },
    server: {
        proxy: {
            '/api': {
                target: 'http://localhost:3000',
                changeOrigin: true,
            },
        },
    },
});
