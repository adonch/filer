import express from 'express';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { handleLeadSubmission } from './lead.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const app = express();
const PORT = process.env.PORT || 3000;

// Hostinger / Cloudflare proxy support
app.set('trust proxy', 1);

// Gzip / Brotli compression
app.use(compression());

// JSON body parser
app.use(express.json());

// Антиспам: ліміт запитів до форми з одного IP (максимум 5 заявок за 15 хвилин)
const leadLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { ok: false, error: 'Забагато заявок з вашої IP-адреси. Спробуйте пізніше або зателефонуйте нам.' },
});

// API endpoint для форми
app.post('/api/lead', leadLimiter, handleLeadSubmission);

// Перевірка стану сервера (health check)
app.get('/api/health', (req, res) => {
    res.json({ ok: true, uptime: process.uptime() });
});

// Роздача статичних файлів продакшн збірки
if (fs.existsSync(distDir)) {
    // Кешування ассетів (JS, CSS, WebP, зображення) на 1 рік, крім HTML
    app.use(express.static(distDir, {
        maxAge: '1y',
        setHeaders: (res, filePath) => {
            if (filePath.endsWith('.html')) {
                res.setHeader('Cache-Control', 'no-cache');
            }
        },
    }));

    // 404 сторінка для невідомих маршрутів
    app.use((req, res) => {
        const errorPage = path.join(distDir, 'index.html');
        if (fs.existsSync(errorPage)) {
            res.status(404).sendFile(errorPage);
        } else {
            res.status(404).send('Сторінку не знайдено');
        }
    });
} else {
    app.get('/', (req, res) => {
        res.send('Сервер працює в режимі розробки. Для перегляду сайту запустіть "npm run dev".');
    });
}

app.listen(PORT, () => {
    console.log(`🚀 Сервер нотаріуса запущено на порті ${PORT} (http://localhost:${PORT})`);
});
