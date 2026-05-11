const photos = document.querySelectorAll('.photo');
const overlay = document.getElementById('overlay');
const overlayImage = document.getElementById('overlay-image');
const overlayTitle = document.getElementById('overlay-title');
const overlayCounter = document.getElementById('overlay-counter');
const overlayClose = document.getElementById('overlay-close');
const overlayPrev = document.getElementById('overlay-prev');
const overlayNext = document.getElementById('overlay-next');

let currentIndex = 0;

function openOverlay(index) {
    currentIndex = index;
    updateOverlay();
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
}

function closeOverlay() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
}

function updateOverlay() {
    const photo = photos[currentIndex];
    overlayImage.src = photo.src;
    overlayImage.alt = photo.alt;
    overlayTitle.textContent = photo.src.split('/').pop().replace(/\.[^.]+$/, '');
    overlayCounter.textContent = `${currentIndex + 1}/${photos.length}`;
}

function showPrev() {
    currentIndex = (currentIndex - 1 + photos.length) % photos.length;
    updateOverlay();
}

function showNext() {
    currentIndex = (currentIndex + 1) % photos.length;
    updateOverlay();
}

photos.forEach((photo, index) => {
    photo.addEventListener('click', () => openOverlay(index));
});

overlayClose.addEventListener('click', closeOverlay);

overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeOverlay();
});

document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeOverlay();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
});

overlayPrev.addEventListener('click', showPrev);
overlayNext.addEventListener('click', showNext);
