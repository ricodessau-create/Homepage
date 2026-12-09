# RicoDessau Homepage

## Hosting und Veröffentlichung

Die statische Website wird direkt aus dem Verzeichnis `public/` über **GitHub Pages** veröffentlicht. Es wird kein eigener Server, kein SSH-Zugang und kein externer Deployment-Host benötigt.

Der Workflow `.github/workflows/deploy-pages.yml` prüft die erforderlichen Seiten und veröffentlicht die Website bei Pushes auf `main`. Pull Requests führen die Prüfung und das Packaging aus, veröffentlichen aber nicht.

## Einmalige GitHub-Einrichtung

1. Im Repository **Settings → Pages** öffnen.
2. Unter **Build and deployment** als Source **GitHub Actions** auswählen.
3. Unter **Custom domain** `ricodessau.de` eintragen und speichern.
4. Nach erfolgreicher DNS-Prüfung und Zertifikatsausstellung **Enforce HTTPS** aktivieren.

Die Datei `public/CNAME` hält die gewünschte Domain im veröffentlichten Website-Artefakt fest.

## DNS-Einrichtung

Beim DNS-Anbieter müssen die Web-DNS-Einträge auf GitHub Pages zeigen. Für die Apex-Domain `ricodessau.de` werden die vier GitHub-A-Records verwendet:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

Optional können die vier von GitHub dokumentierten AAAA-Records für IPv6 gesetzt werden. Für `www` wird ein CNAME auf `ricodessau-create.github.io` verwendet. Vorhandene MX- und Mail-TXT-Records bleiben unverändert. DNS erst ändern, wenn die Pages-Veröffentlichung eingerichtet ist und die Domain-Einrichtung in GitHub angezeigt wird.

## HTTPS

GitHub Pages stellt das Zertifikat für die konfigurierte benutzerdefinierte Domain bereit und verwaltet dessen Erneuerung. Es wird kein eigenes Let's-Encrypt-/Caddy-Setup benötigt. Die HTTPS-Option kann erst aktiviert werden, wenn GitHub die DNS-Konfiguration geprüft und das Zertifikat bereitgestellt hat.

## Firebase-Dienste

Diese Änderung ersetzt ausschließlich Firebase Hosting. Die Bewertungsseite `public/bewertungen.html` verwendet weiterhin Firebase Firestore zum Laden freigegebener Bewertungen und zum Speichern neuer Einreichungen. Firestore und die zugehörigen Firebase-Client-Konfigurationen bleiben daher bestehen.

Das Kontaktformular verwendet weiterhin Formspree. Beide Funktionen müssen nach der Hosting-Umstellung getestet werden.

## Rückfall

Bis DNS auf GitHub Pages umgestellt wird, bleibt das bisherige Hosting erreichbar. Für einen Rückfall können die vorherigen DNS-Einträge wiederhergestellt werden. Firebase Hosting und das Firebase-Projekt erst abschalten, wenn alle benötigten Firebase-Daten und Funktionen separat migriert oder bewusst eingestellt wurden.
