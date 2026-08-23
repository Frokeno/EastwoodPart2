const scrollBox = document.getElementById('scrollBox');
const message = scrollBox.querySelector('.message');

function toggleScroll() {
const isOpen = scrollBox.classList.toggle('open');
scrollBox.setAttribute('aria-expanded', String(isOpen));

if (isOpen) {
    const paperHeight = message.scrollHeight + 10;
    scrollBox.style.setProperty('--paper-height', `${paperHeight}px`);
}
}

scrollBox.addEventListener('click', toggleScroll);
scrollBox.addEventListener('keydown', function (event) {
if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    toggleScroll();
}
});