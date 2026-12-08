export function initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav');
    if (!toggle || !nav) return;

    const icon = toggle.querySelector('i');

    const setOpen = (open) => {
        nav.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
        icon.classList.toggle('fa-xmark', open);
        icon.classList.toggle('fa-bars', !open);
    };

    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('active')));

    // Закрити меню після кліку на посилання
    document.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
    });
}
