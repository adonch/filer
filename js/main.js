import { initMobileMenu } from './mobile-menu.js';
import { initStickyHeader } from './sticky-header.js';
import { initScrollAnimations } from './scroll-animations.js';
import { initAccordion } from './accordion.js';
import { initFunnel } from './funnel.js';
import { initQuiz } from './quiz.js';
import { initContactForm } from './contact-form.js';

document.addEventListener('DOMContentLoaded', () => {
    const pageStartedAt = Date.now();

    initMobileMenu();
    initStickyHeader();
    initScrollAnimations();
    initAccordion();
    initFunnel();
    initQuiz(pageStartedAt);
    initContactForm(pageStartedAt);
});
