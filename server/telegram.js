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

const CHANNEL_LABELS = {
    telegram: 'Telegram',
    viber: 'Viber',
    whatsapp: 'WhatsApp',
    call: 'Телефонний дзвінок',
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
    const sourceBadge = lead.source === 'quiz'
        ? '🎯 <b>Квіз підбору документів</b>'
        : '📩 <b>Форма запису з сайту</b>';
    const channelText = CHANNEL_LABELS[lead.contactMethod] || lead.contactMethod;

    const messageHtml = [
        `${sourceBadge} (${flag})`,
        '',
        `👤 <b>Ім'я:</b> ${escapeHtml(lead.name)}`,
        `📞 <b>Телефон:</b> <code>${escapeHtml(lead.phone)}</code>`,
        channelText ? `📲 <b>Зручний зв'язок:</b> ${escapeHtml(channelText)}` : null,
        `📋 <b>Послуга:</b> ${escapeHtml(lead.serviceLabel || lead.service || 'Не вказано')}`,
        lead.clientType ? `🏷 <b>Хто звертається:</b> ${escapeHtml(lead.clientType)}` : null,
        lead.urgency ? `⏱ <b>Терміновість:</b> ${escapeHtml(lead.urgency)}` : null,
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
