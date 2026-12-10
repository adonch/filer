export function initFunnel() {
    const serviceSelect = document.getElementById('service');
    const formWrapper = document.getElementById('contactFormBox');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const contactSection = document.getElementById('contact');
    const quizSection = document.getElementById('quiz');

    // 1. Pre-select service in contact form when clicking service CTA
    document.querySelectorAll('[data-select-service]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const key = btn.getAttribute('data-select-service');
            if (!key || !serviceSelect) return;

            e.preventDefault();
            const hasOption = Array.from(serviceSelect.options).some((opt) => opt.value === key);
            if (hasOption) {
                serviceSelect.value = key;
            }

            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }

            if (formWrapper) {
                formWrapper.classList.remove('is-highlighted');
                void formWrapper.offsetWidth;
                formWrapper.classList.add('is-highlighted');
                setTimeout(() => formWrapper.classList.remove('is-highlighted'), 1800);
            }

            setTimeout(() => {
                if (nameInput && !nameInput.value.trim()) {
                    nameInput.focus({ preventScroll: true });
                } else if (phoneInput) {
                    phoneInput.focus({ preventScroll: true });
                }
            }, 450);
        });
    });

    // 2. Jump into quiz Step 2 with chosen service pre-selected
    document.querySelectorAll('[data-quiz-service]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const key = btn.getAttribute('data-quiz-service');
            if (!key) return;

            e.preventDefault();
            document.dispatchEvent(new CustomEvent('quiz:select-service', { detail: { serviceKey: key } }));

            if (quizSection) {
                quizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // 3. Hide sticky mobile bar when contact form is in viewport
    const mobileBar = document.getElementById('mobileBar');
    if (mobileBar && formWrapper && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    mobileBar.classList.toggle('is-hidden', entry.isIntersecting);
                });
            },
            { threshold: 0.15 }
        );
        observer.observe(formWrapper);
    }
}
