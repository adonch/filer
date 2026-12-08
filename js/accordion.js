export function initAccordion() {
    const cards = document.querySelectorAll('.accordion-card');

    cards.forEach((card) => {
        const header = card.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            const wasActive = card.classList.contains('active');

            cards.forEach((c) => c.classList.remove('active'));

            if (!wasActive) {
                card.classList.add('active');
            }
        });
    });
}
