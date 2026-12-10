const RESET_DELAY_MS = 3500;

function isPhoneValid(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    return digits.length >= 9;
}

export function initContactForm(pageStartedAt = Date.now()) {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const btn = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.form-status');
    const msg = form.dataset;
    const originalHtml = btn.innerHTML;

    const setStatus = (text, isSuccess = false) => {
        status.textContent = text;
        status.classList.toggle('is-success', isSuccess);
    };

    const resetButton = () => {
        btn.innerHTML = originalHtml;
        btn.className = 'btn btn-primary btn-block';
        btn.disabled = false;
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        setStatus('');

        const data = new FormData(form);
        const phone = String(data.get('phone') || '');

        if (!isPhoneValid(phone)) {
            setStatus(msg.msgPhoneError || msg.msgError);
            form.elements.phone?.focus();
            return;
        }

        const select = form.elements.service;
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>&nbsp;${msg.msgSending}`;

        try {
            const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true'
                || window.location.hostname.endsWith('.github.io');

            if (isDemoMode) {
                await new Promise((resolve) => setTimeout(resolve, 600));
            } else {
                const response = await fetch('/api/lead', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: data.get('name'),
                        phone,
                        service: select.value,
                        serviceLabel: select.selectedIndex > 0 ? (select.selectedOptions[0]?.textContent ?? '') : '',
                        contactMethod: data.get('contactMethod') || 'call',
                        message: data.get('message'),
                        source: 'contact_form',
                        consent: form.elements.consent.checked,
                        website: data.get('website'),
                        startedAt: pageStartedAt,
                        lang: document.documentElement.lang,
                    }),
                });

                const result = await response.json().catch(() => ({}));
                if (!response.ok || !result.ok) throw new Error(result.error || 'request failed');
            }

            btn.className = 'btn btn-success btn-block';
            btn.innerHTML = `<i class="fa-solid fa-check"></i>&nbsp;${msg.msgSent}`;
            if (msg.msgSentDesc) {
                setStatus(msg.msgSentDesc, true);
            }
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
