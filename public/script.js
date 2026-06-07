document.addEventListener('DOMContentLoaded', function () {
    var navToggle = document.getElementById('navToggle');
    var navMenu   = document.getElementById('navMenu');
    var yearSpan  = document.getElementById('year');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('open');
            navToggle.classList.toggle('is-open');
        });
    }

    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear().toString();
    }
});
