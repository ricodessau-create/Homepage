# RicoDessau.de

Offizielle Website von RicoDessau – Medien- & IT-Dienstleistungen.

## Website

Die statische Website liegt im Verzeichnis `public/` und wird über **GitHub Pages** unter [https://ricodessau.de](https://ricodessau.de) veröffentlicht.

## Veröffentlichung

GitHub Actions übernimmt Build-Prüfung und Deployment automatisch bei Änderungen am Branch `main`. Der Workflow liegt unter `.github/workflows/deploy-pages.yml`.

Die benutzerdefinierte Domain ist in `public/CNAME` hinterlegt. Für das Deployment muss GitHub Pages in den Repository-Einstellungen als Quelle **GitHub Actions** verwenden.

## Downloads hinzufügen

1. Datei in `public/downloads/` ablegen (z. B. `MeinTool-1.0.zip`).
2. In `public/downloads/liste.json` einen Eintrag ergänzen. Mehrere Einträge werden durch Kommas getrennt, der oberste steht auf der Seite zuerst:

```json
[
  {
    "titel": "Mein Tool",
    "beschreibung": "Kurze Beschreibung des Downloads.",
    "datei": "MeinTool-1.0.zip",
    "kategorie": "Windows",
    "version": "1.0",
    "datum": "2026-12-28"
  }
]
```

Pflicht sind `titel` und `datei`, alles andere ist optional. Die Dateigröße wird beim Veröffentlichen automatisch ergänzt. Fehlt eine Datei oder ist die Liste fehlerhaft, bricht das Deployment mit einer Meldung ab und die bisherige Website bleibt online.

Der Download läuft über `https://ricodessau.de/downloads/<Dateiname>`. Grenzen von GitHub: 25 MB pro Datei beim Hochladen im Browser, 100 MB pro Datei per Git, 1 GB für die gesamte Website.

## Eingesetzte Dienste

- **Firebase Firestore** – Speicherung und Abruf der Kundenbewertungen.
- **Formspree** – Verarbeitung des Kontaktformulars.

Die Website wird statisch ausgeliefert; ein eigener Webserver ist dafür nicht erforderlich.
