document.addEventListener('DOMContentLoaded', async function () {
    const grid = document.getElementById('downloadsGrid');
    const status = document.getElementById('downloadsStatus');

    function add(parent, tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        parent.appendChild(node);
        return node;
    }

    function formatSize(bytes) {
        const mb = bytes / 1048576;
        return mb >= 1
            ? mb.toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' MB'
            : Math.max(1, Math.round(bytes / 1024)) + ' KB';
    }

    function createCard(item) {
        const card = document.createElement('article');
        card.className = 'card download-card';
        if (item.kategorie) add(card, 'span', 'proj-badge', item.kategorie);
        add(card, 'h3', '', item.titel);
        if (item.beschreibung) add(card, 'p', '', item.beschreibung);

        const details = [];
        if (item.version) details.push('Version ' + item.version);
        if (item.datum) details.push(item.datum.split('-').reverse().join('.'));
        if (item.groesse) details.push(formatSize(item.groesse));
        if (details.length) add(card, 'p', 'download-meta', details.join(' · '));

        const link = add(card, 'a', 'btn primary', 'Herunterladen');
        link.href = '/downloads/' + encodeURIComponent(item.datei);
        link.setAttribute('download', item.datei);
        link.setAttribute('aria-label', item.titel + ' herunterladen');
        return card;
    }

    try {
        const response = await fetch('/downloads/liste.json', { cache: 'no-cache' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const items = await response.json();
        grid.append(...items.map(createCard));
        status.textContent = items.length ? '' : 'Aktuell sind noch keine Downloads verfügbar. Schau bald wieder vorbei!';
    } catch (err) {
        console.error('Downloads load error:', err);
        status.textContent = 'Die Downloads konnten nicht geladen werden. Bitte lade die Seite neu.';
    }
});
