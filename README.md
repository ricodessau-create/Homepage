# RicoDessau.de

Offizielle Website von RicoDessau – Medien- & IT-Dienstleistungen.

## Website

Die statische Website liegt im Verzeichnis `public/` und wird über **GitHub Pages** unter [https://ricodessau.de](https://ricodessau.de) veröffentlicht.

## Veröffentlichung

GitHub Actions übernimmt Build-Prüfung und Deployment automatisch bei Änderungen am Branch `main`. Der Workflow liegt unter `.github/workflows/deploy-pages.yml`.

Die benutzerdefinierte Domain ist in `public/CNAME` hinterlegt. Für das Deployment muss GitHub Pages in den Repository-Einstellungen als Quelle **GitHub Actions** verwenden.

## Eingesetzte Dienste

- **Firebase Firestore** – Speicherung und Abruf der Kundenbewertungen.
- **Formspree** – Verarbeitung des Kontaktformulars.

Die Website wird statisch ausgeliefert; ein eigener Webserver ist dafür nicht erforderlich.
