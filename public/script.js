document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.getElementById('navToggle');
    const nav = document.getElementById('navMenu');
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            const open = nav.classList.toggle('open');
            toggle.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', String(open));
        });
        nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
            nav.classList.remove('open');
            toggle.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
        }));
    }
    const form = document.getElementById('contactForm');
    if (form) form.addEventListener('submit', async function (event) {
        event.preventDefault();
        const button = document.getElementById('contactSubmitBtn');
        const success = document.getElementById('contactSuccess');
        const error = document.getElementById('contactError');
        success.classList.remove('visible');
        error.textContent = '';
        if (!form.reportValidity()) return;
        button.disabled = true;
        button.textContent = 'Wird gesendet…';
        try {
            const response = await fetch('https://formspree.io/f/mykakrwa', {
                method: 'POST',
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: form.elements.name.value.trim(),
                    email: form.elements.email.value.trim(),
                    message: form.elements.message.value.trim()
                })
            });
            if (!response.ok) throw new Error('HTTP ' + response.status);
            form.reset();
            success.classList.add('visible');
        } catch (err) {
            console.error('Contact submit error:', err);
            error.textContent = 'Die Nachricht konnte nicht gesendet werden. Bitte versuche es erneut oder schreib an kontakt@ricodessau.de.';
        } finally {
            button.disabled = false;
            button.textContent = 'Nachricht senden →';
        }
    });
});