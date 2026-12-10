import { sendTelegramLead } from './telegram.js';

const MIN_FORM_TIME_MS = 2000; // Менше 2 секунд вважається заповненням спам-ботом

export async function handleLeadSubmission(req, res) {
    const {
        name,
        phone,
        service,
        serviceLabel,
        contactMethod,
        clientType,
        urgency,
        source,
        message,
        consent,
        website,
        startedAt,
        lang,
    } = req.body || {};

    // 1. Антиспам-перевірка honeypot поля
    if (website && String(website).trim().length > 0) {
        console.warn('🛡️  Спам-бот відкинуто (honeypot field filled)');
        return res.json({ ok: true });
    }

    // 2. Антиспам-перевірка часу заповнення
    if (startedAt && (Date.now() - Number(startedAt) < MIN_FORM_TIME_MS)) {
        console.warn('🛡️  Спам-бот відкинуто (заповнено занадто швидко)');
        return res.json({ ok: true });
    }

    // 3. Валідація обов'язкових полів
    const cleanName = typeof name === 'string' ? name.trim().slice(0, 100) : '';
    const cleanPhone = typeof phone === 'string' ? phone.trim().slice(0, 30) : '';
    const cleanMessage = typeof message === 'string' ? message.trim().slice(0, 2000) : '';
    const cleanContactMethod = typeof contactMethod === 'string' ? contactMethod.trim().slice(0, 40) : '';
    const cleanClientType = typeof clientType === 'string' ? clientType.trim().slice(0, 80) : '';
    const cleanUrgency = typeof urgency === 'string' ? urgency.trim().slice(0, 80) : '';
    const cleanSource = source === 'quiz' ? 'quiz' : 'contact_form';

    if (!cleanName) {
        return res.status(400).json({ ok: false, error: "Будь ласка, вкажіть ваше ім'я" });
    }

    if (!cleanPhone || cleanPhone.length < 6) {
        return res.status(400).json({ ok: false, error: 'Будь ласка, вкажіть дійсний номер телефону' });
    }

    if (!consent) {
        return res.status(400).json({ ok: false, error: 'Необхідна згода на обробку персональних даних' });
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    try {
        if (!botToken || !chatId) {
            console.log('📬 [Імітація відправки - токен не вказано]:', {
                source: cleanSource,
                name: cleanName,
                phone: cleanPhone,
                service: serviceLabel || service,
                contactMethod: cleanContactMethod,
                clientType: cleanClientType,
                urgency: cleanUrgency,
                message: cleanMessage,
                lang: lang || 'uk',
            });
            return res.json({ ok: true, simulated: true });
        }

        await sendTelegramLead({
            botToken,
            chatId,
            lead: {
                name: cleanName,
                phone: cleanPhone,
                service,
                serviceLabel,
                contactMethod: cleanContactMethod,
                clientType: cleanClientType,
                urgency: cleanUrgency,
                source: cleanSource,
                message: cleanMessage,
                lang: lang || 'uk',
            },
        });

        return res.json({ ok: true });
    } catch (err) {
        console.error('Помилка обробки заявки:', err);
        return res.status(500).json({ ok: false, error: 'Не вдалося надіслати заявку' });
    }
}
