document.addEventListener('DOMContentLoaded', function () {
    const navToggle = document.getElementById('navToggle');
    const navMenu   = document.getElementById('navMenu');
    const yearSpan  = document.getElementById('year');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('open');
            navToggle.classList.toggle('is-open');
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href').substring(1);
            const target   = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                const offset = window.pageYOffset + target.getBoundingClientRect().top - 72;
                window.scrollTo({ top: offset, behavior: 'smooth' });
                if (navMenu && navMenu.classList.contains('open')) {
                    navMenu.classList.remove('open');
                    navToggle.classList.remove('is-open');
                }
            }
        });
    });

    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear().toString();
    }
});
