function isPhoneValid(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    return digits.length >= 9;
}

export function initQuiz(pageStartedAt = Date.now()) {
    const quiz = document.getElementById('notaryQuiz');
    if (!quiz) return;

    const steps = quiz.querySelectorAll('.quiz-step');
    const stepLabel = document.getElementById('quizStepLabel');
    const progressFill = document.getElementById('quizProgressFill');
    const docsPreviewEl = document.getElementById('quizDocsPreview');
    const selectedServiceTitleEl = document.getElementById('quizSelectedServiceTitle');
    const successDocsEl = document.getElementById('quizSuccessDocs');
    const successServiceTitleEl = document.getElementById('quizSuccessServiceTitle');
    const quizForm = document.getElementById('quizForm');
    const quizStatus = document.getElementById('quizStatus');
    const submitBtn = document.getElementById('quizSubmitBtn');
    const restartBtn = document.getElementById('quizRestartBtn');

    const { msgSending, msgError, stepIndicator, stepOf } = quiz.dataset;
    const defaultClientBtn = quiz.querySelector('[data-quiz-client].is-selected');
    const defaultUrgencyBtn = quiz.querySelector('[data-quiz-urgency].is-selected');

    const state = {
        service: 'other',
        serviceLabel: '',
        docsHint: docsPreviewEl ? docsPreviewEl.textContent : '',
        clientType: defaultClientBtn?.dataset.quizClientLabel || defaultClientBtn?.dataset.quizClient || '',
        urgency: defaultUrgencyBtn?.dataset.quizUrgencyLabel || defaultUrgencyBtn?.dataset.quizUrgency || '',
    };

    const goToStep = (stepName) => {
        steps.forEach((el) => {
            el.classList.toggle('active', el.dataset.step === String(stepName));
        });

        const numericStep = stepName === 'success' ? 3 : Number(stepName) || 1;
        if (stepLabel) {
            stepLabel.textContent = `${stepIndicator} ${numericStep} ${stepOf}`;
        }
        if (progressFill) {
            progressFill.style.width = `${(numericStep / 3) * 100}%`;
        }
    };

    const selectServiceOption = (optionBtn) => {
        if (!optionBtn) return;

        quiz.querySelectorAll('[data-quiz-option]').forEach((btn) => btn.classList.remove('is-selected'));
        optionBtn.classList.add('is-selected');

        state.service = optionBtn.dataset.quizOption || 'other';
        state.serviceLabel = optionBtn.dataset.serviceLabel || '';
        state.docsHint = optionBtn.dataset.docsHint || '';

        if (docsPreviewEl) docsPreviewEl.textContent = state.docsHint;
        if (selectedServiceTitleEl) selectedServiceTitleEl.textContent = state.serviceLabel;
        if (successDocsEl) successDocsEl.textContent = state.docsHint;
        if (successServiceTitleEl) successServiceTitleEl.textContent = state.serviceLabel;

        goToStep(2);
    };

    quiz.querySelectorAll('[data-quiz-option]').forEach((btn) => {
        btn.addEventListener('click', () => selectServiceOption(btn));
    });

    document.addEventListener('quiz:select-service', (e) => {
        const key = e.detail?.serviceKey;
        if (!key) return;
        const targetBtn = quiz.querySelector(`[data-quiz-option="${key}"]`);
        if (targetBtn) {
            selectServiceOption(targetBtn);
        }
    });

    quiz.querySelectorAll('[data-quiz-client]').forEach((btn) => {
        btn.addEventListener('click', () => {
            quiz.querySelectorAll('[data-quiz-client]').forEach((b) => b.classList.remove('is-selected'));
            btn.classList.add('is-selected');
            state.clientType = btn.dataset.quizClientLabel || btn.dataset.quizClient || '';
        });
    });

    quiz.querySelectorAll('[data-quiz-urgency]').forEach((btn) => {
        btn.addEventListener('click', () => {
            quiz.querySelectorAll('[data-quiz-urgency]').forEach((b) => b.classList.remove('is-selected'));
            btn.classList.add('is-selected');
            state.urgency = btn.dataset.quizUrgencyLabel || btn.dataset.quizUrgency || '';
        });
    });

    quiz.querySelectorAll('[data-quiz-prev]').forEach((btn) => {
        btn.addEventListener('click', () => goToStep(btn.dataset.quizPrev));
    });

    quiz.querySelectorAll('[data-quiz-next]').forEach((btn) => {
        btn.addEventListener('click', () => goToStep(btn.dataset.quizNext));
    });

    if (quizForm) {
        const originalSubmitHtml = submitBtn ? submitBtn.innerHTML : '';

        quizForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (quizStatus) quizStatus.textContent = '';

            const formData = new FormData(quizForm);
            const phone = String(formData.get('phone') || '');

            if (!isPhoneValid(phone)) {
                if (quizStatus) quizStatus.textContent = msgError || 'Invalid phone';
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>&nbsp;${msgSending}`;
            }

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
                            name: formData.get('name'),
                            phone,
                            service: state.service,
                            serviceLabel: state.serviceLabel,
                            contactMethod: formData.get('contactMethod') || 'telegram',
                            clientType: state.clientType,
                            urgency: state.urgency,
                            source: 'quiz',
                            consent: quizForm.elements.consent.checked,
                            website: formData.get('website'),
                            startedAt: pageStartedAt,
                            lang: document.documentElement.lang,
                        }),
                    });

                    const result = await response.json().catch(() => ({}));
                    if (!response.ok || !result.ok) {
                        throw new Error(result.error || 'Quiz submit failed');
                    }
                }

                goToStep('success');
                quizForm.reset();
            } catch {
                if (quizStatus) quizStatus.textContent = msgError;
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalSubmitHtml;
                }
            }
        });
    }

    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            quiz.querySelectorAll('[data-quiz-option]').forEach((b) => b.classList.remove('is-selected'));
            goToStep(1);
        });
    }
}
