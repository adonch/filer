const RESET_DELAY_MS = 3000;

export function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const btn = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.form-status');
    const msg = form.dataset; // тексти повідомлень приходять з локалі (data-msg-*)
    const originalHtml = btn.innerHTML;
    const startedAt = Date.now(); // для антиспам-перевірки часу заповнення

    const setStatus = (text) => { status.textContent = text; };

    const resetButton = () => {
        btn.innerHTML = originalHtml;
        btn.className = 'btn btn-primary btn-block';
        btn.disabled = false;
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        setStatus('');

        const data = new FormData(form);
        const select = form.elements.service;

        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>&nbsp;${msg.msgSending}`;

        try {
            const response = await fetch('/api/lead', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: data.get('name'),
                    phone: data.get('phone'),
                    service: select.value,
                    serviceLabel: select.selectedOptions[0]?.textContent ?? '',
                    message: data.get('message'),
                    consent: form.elements.consent.checked,
                    website: data.get('website'), // honeypot
                    startedAt,
                    lang: document.documentElement.lang,
                }),
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok || !result.ok) throw new Error(result.error || 'request failed');

            btn.className = 'btn btn-success btn-block';
            btn.innerHTML = `<i class="fa-solid fa-check"></i>&nbsp;${msg.msgSent}`;
            form.reset();
            setTimeout(resetButton, RESET_DELAY_MS);
        } catch {
            btn.className = 'btn btn-error btn-block';
            btn.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i>&nbsp;${msg.msgErrorShort}`;
            setStatus(msg.msgError);
            setTimeout(resetButton, RESET_DELAY_MS);
        }
    });
}
