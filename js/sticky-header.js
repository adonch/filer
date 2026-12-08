export function initStickyHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    const update = () => header.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', update, { passive: true });
    update();
}
