const track = document.getElementById('exhibitionTrack');
const nextBtn = document.querySelector('.exhibition__btn--next');
const prevBtn = document.querySelector('.exhibition__btn--prev');
let index = 0;

function updateSlider() {
    const cardWidth = document.querySelector('.exhibition__card').offsetWidth + 30;
    track.style.transform = `translateX(${-index * cardWidth}px)`;
}

nextBtn.addEventListener('click', () => {
    const maxIndex = track.children.length - (window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1);
    index = (index < maxIndex) ? index + 1 : 0;
    updateSlider();
});

prevBtn.addEventListener('click', () => {
    index = (index > 0) ? index - 1 : 0;
    updateSlider();
});

window.addEventListener('resize', updateSlider);