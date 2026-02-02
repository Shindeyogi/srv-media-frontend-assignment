/* Choose the School: Mobile Slider Pagination Logic */
const choiceGrid = document.querySelector('.choice__grid');
const cards = document.querySelectorAll('.choice__card');

// Create pagination dots dynamically for mobile
if (window.innerWidth <= 768) {
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'choice__dots';
    
    cards.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.className = `choice__dot ${index === 0 ? 'active' : ''}`;
        dotsContainer.appendChild(dot);
    });
    
    choiceGrid.after(dotsContainer);

    // Update dots on scroll
    choiceGrid.addEventListener('scroll', () => {
        const scrollIndex = Math.round(choiceGrid.scrollLeft / choiceGrid.offsetWidth);
        document.querySelectorAll('.choice__dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === scrollIndex);
        });
    });
}