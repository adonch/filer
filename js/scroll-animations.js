export function initScrollAnimations() {
    const elements = document.querySelectorAll('.fade-in-up');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
        elements.forEach((el) => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { root: null, rootMargin: '0px 0px 100px 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
}
