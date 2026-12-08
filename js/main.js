import { initMobileMenu } from './mobile-menu.js';
import { initStickyHeader } from './sticky-header.js';
import { initScrollAnimations } from './scroll-animations.js';
import { initAccordion } from './accordion.js';
import { initContactForm } from './contact-form.js';

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initStickyHeader();
    initScrollAnimations();
    initAccordion();
    initContactForm();
});
