/**
 * Екранування спеціальних символів для HTML-режиму Telegram Bot API
 */
function escapeHtml(text = '') {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

const LANG_FLAGS = {
    uk: '🇺🇦 UK',
    en: '🇬🇧 EN',
    ru: '🇷🇺 RU',
};

/**
 * Відправляє заявку в Telegram-чат через Telegram Bot API
 */
export async function sendTelegramLead({ botToken, chatId, lead }) {
    if (!botToken || !chatId) {
        console.warn('⚠️  TELEGRAM_BOT_TOKEN або TELEGRAM_CHAT_ID не налаштовані в змінних середовища.');
        return { ok: false, error: 'Telegram credentials missing' };
    }

    const flag = LANG_FLAGS[lead.lang] || '🌐';
    const now = new Date().toLocaleString('uk-UA', { timeZone: 'Europe/Kyiv' });

    const messageHtml = [
        `<b>🆕 Нова заявка з сайту</b> (${flag})`,
        '',
        `👤 <b>Ім'я:</b> ${escapeHtml(lead.name)}`,
        `📞 <b>Телефон:</b> <code>${escapeHtml(lead.phone)}</code>`,
        `📋 <b>Послуга:</b> ${escapeHtml(lead.serviceLabel || lead.service || 'Не вказано')}`,
        lead.message ? `💬 <b>Повідомлення:</b>\n${escapeHtml(lead.message)}` : null,
        '',
        `🕒 <i>${now} (Київ)</i>`,
    ].filter(Boolean).join('\n');

    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: chatId,
            text: messageHtml,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
        }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data.ok) {
        console.error('Помилка відправки в Telegram Bot API:', data);
        throw new Error(data.description || 'Telegram API request failed');
    }

    return { ok: true };
}
