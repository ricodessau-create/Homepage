document.addEventListener('DOMContentLoaded', function () {
    const navToggle = document.getElementById('navToggle');
    const navMenu   = document.getElementById('navMenu');
    const yearSpan  = document.getElementById('year');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('open');
            navToggle.classList.toggle('is-open');
        });
        navMenu.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                navMenu.classList.remove('open');
                navToggle.classList.remove('is-open');
            });
        });
    }

    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear().toString();
    }
});
