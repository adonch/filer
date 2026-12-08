import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function processImages() {
    console.log('🖼️  Оптимізація зображень...');

    // 1. themis.jpg -> themis.webp
    const themisSrc = path.join(rootDir, 'assets/themis.jpg');
    if (fs.existsSync(themisSrc)) {
        await sharp(themisSrc)
            .resize({ width: 1400, withoutEnlargement: true })
            .webp({ quality: 82 })
            .toFile(path.join(rootDir, 'assets/themis.webp'));
        console.log('✅ assets/themis.webp створено');
    }

    // 2. about_legal.jpg -> about_legal.webp
    const aboutSrc = path.join(rootDir, 'assets/about_legal.jpg');
    if (fs.existsSync(aboutSrc)) {
        await sharp(aboutSrc)
            .resize({ width: 1000, withoutEnlargement: true })
            .webp({ quality: 82 })
            .toFile(path.join(rootDir, 'assets/about_legal.webp'));
        console.log('✅ assets/about_legal.webp створено');
    }

    // 3. Apple Touch Icon (180x180)
    const faviconSvg = path.join(rootDir, 'public/favicon.svg');
    if (fs.existsSync(faviconSvg)) {
        await sharp(faviconSvg)
            .resize(180, 180)
            .png()
            .toFile(path.join(rootDir, 'public/apple-touch-icon.png'));
        console.log('✅ public/apple-touch-icon.png створено');
    }

    // 4. OpenGraph Image (1200x630)
    const ogSvg = `
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1F0A10" />
          <stop offset="50%" stop-color="#3D121D" />
          <stop offset="100%" stop-color="#120609" />
        </linearGradient>
        <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E8B07A" />
          <stop offset="100%" stop-color="#C58547" />
        </linearGradient>
      </defs>
      
      <rect width="1200" height="630" fill="url(#bg)"/>
      
      <!-- Декоративна рамка -->
      <rect x="30" y="30" width="1140" height="570" rx="20" fill="none" stroke="#7A263A" stroke-width="2" stroke-opacity="0.4"/>
      <rect x="45" y="45" width="1110" height="540" rx="14" fill="none" stroke="#E8DDDF" stroke-width="1" stroke-opacity="0.1"/>

      <!-- Терези -->
      <g transform="translate(140, 200) scale(3.5)" stroke="#FFFFFF" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="32" y1="14" x2="32" y2="48" stroke-width="2.5" />
        <line x1="20" y1="48" x2="44" y2="48" stroke-width="3" />
        <circle cx="32" cy="14" r="2.5" fill="#FFFFFF" />
        <line x1="16" y1="20" x2="48" y2="20" stroke-width="2.5" />
        <line x1="16" y1="20" x2="10" y2="33" />
        <line x1="16" y1="20" x2="22" y2="33" />
        <path d="M 8 33 Q 16 39 24 33 Z" fill="#FFFFFF" fill-opacity="0.25" stroke="#FFFFFF" />
        <line x1="48" y1="20" x2="42" y2="33" />
        <line x1="48" y1="20" x2="54" y2="33" />
        <path d="M 40 33 Q 48 39 56 33 Z" fill="#FFFFFF" fill-opacity="0.25" stroke="#FFFFFF" />
      </g>

      <!-- Текстова частина -->
      <g transform="translate(420, 210)">
        <text x="0" y="0" font-family="sans-serif" font-size="20" font-weight="600" fill="#E8B07A" letter-spacing="4">ПРИВАТНИЙ НОТАРІУС</text>
        <text x="0" y="65" font-family="serif" font-size="56" font-weight="700" fill="#FFFFFF">Щадко Оксана Іларіївна</text>
        <text x="0" y="125" font-family="sans-serif" font-size="28" font-weight="400" fill="#E8DDDF">Професійні нотаріальні послуги у Києві</text>
        
        <line x1="0" y1="160" x2="680" y2="160" stroke="#7A263A" stroke-width="2" />
        
        <text x="0" y="210" font-family="sans-serif" font-size="22" fill="#E8DDDF" fill-opacity="0.85">📍 просп. Берестейський, 16, Київ   •   ⚡️ Швидко та конфіденційно</text>
      </g>
    </svg>
    `;

    await sharp(Buffer.from(ogSvg))
        .jpeg({ quality: 90 })
        .toFile(path.join(rootDir, 'public/og-image.jpg'));
    console.log('✅ public/og-image.jpg створено');

    console.log('🎉 Всі зображення оптимізовано!');
}

processImages().catch((err) => {
    console.error('Помилка обробки зображень:', err);
    process.exit(1);
});
