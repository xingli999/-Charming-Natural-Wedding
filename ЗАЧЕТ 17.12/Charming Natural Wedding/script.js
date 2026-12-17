const registryButton = document.querySelector('#registry-button');
const registryMessage = document.querySelector('#registry-message');
registryButton.addEventListener('click', function () {
    registryMessage.hidden = !registryMessage.hidden;
});

const elements = document.querySelectorAll('.invitation, .card, .registry-content');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, {
        threshold: 0.15
    });

    elements.forEach(function (element) {
        element.classList.add('reveal');
        observer.observe(element);
    });
}
