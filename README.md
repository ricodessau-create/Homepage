# RicoDessau Homepage

## Betrieb und Deployment

Die Website liegt als statische HTML-, CSS- und JavaScript-Seite im Verzeichnis `public/`. GitHub Actions überträgt dessen Inhalt per SSH und rsync auf den vorhandenen Server nach `/opt/ricodessau/public`.

Caddy liefert die Website unter `ricodessau.de` aus, leitet `www.ricodessau.de` auf die Hauptdomain um und verwaltet die HTTPS-Zertifikate automatisch.

## Server vorbereiten

1. Ein eigenes Deployment-Konto ohne Root-Rechte einrichten.
2. Das Verzeichnis `/opt/ricodessau/public` anlegen und dem Deployment-Konto Schreibrechte darauf geben.
3. SSH-Zugang mit einem eigenen Ed25519-Schlüsselpaar einrichten.
4. Sicherstellen, dass `rsync` auf dem Server installiert ist.
5. Die beiden Site-Blöcke aus `deploy/Caddyfile.ricodessau` in die vorhandene Caddy-Konfiguration übernehmen. Die bestehenden MTF-22-Site-Blöcke bleiben unverändert.
6. Caddy-Konfiguration prüfen und neu laden. TCP-Port 80 und 443 müssen den Caddy-Dienst erreichen.

Das Zielverzeichnis ist ausschließlich für diese Website vorgesehen: Der Deployment-Lauf synchronisiert den Inhalt von `public/` und entfernt dort Dateien, die nicht mehr im Repository liegen.

## GitHub Actions Secrets

Im Repository unter **Settings → Secrets and variables → Actions** folgende Repository-Secrets hinterlegen:

- `DEPLOY_HOST`: öffentliche IP-Adresse oder Hostname des Servers
- `DEPLOY_USER`: dediziertes Deployment-Konto
- `DEPLOY_SSH_KEY`: privater Ed25519-Schlüssel dieses Kontos
- `DEPLOY_KNOWN_HOSTS`: verifizierter Host-Key-Eintrag für den Server
- `DEPLOY_PATH`: exakt `/opt/ricodessau/public`

Den Host-Key über einen vertrauenswürdigen Weg beziehen und seinen Fingerabdruck unabhängig prüfen, bevor er in `DEPLOY_KNOWN_HOSTS` gespeichert wird. Private Schlüssel gehören weder ins Repository noch in normale Workflow-Ausgaben.

Der Workflow prüft nach dem rsync die SHA-256-Prüfsumme der ausgelieferten `index.html` gegen die Version im Repository. Damit wird der tatsächliche Datei-Transfer geprüft und nicht versehentlich noch die alte Firebase-Seite über öffentliches DNS.

## DNS und HTTPS umstellen

Die bestehende Live-Seite bleibt online, bis Server, Caddy und Deployment vorbereitet sind.

Nach einem erfolgreichen Deployment:

1. Die A-Records der Hauptdomain auf die öffentliche IPv4-Adresse des Servers setzen.
2. `www` als CNAME auf `ricodessau.de` setzen oder einen passenden A-Record verwenden.
3. Einen AAAA-Record nur behalten, wenn IPv6 auf dem Server vollständig eingerichtet und erreichbar ist.
4. MX- und sonstige Mail-TXT-Records unverändert lassen.
5. Nach DNS-Umstellung prüfen, dass Caddy gültige Zertifikate für beide Hostnamen bezogen hat und beide URLs per HTTPS erreichbar sind.

Caddy benötigt für die automatische Zertifikatsausstellung eine öffentlich erreichbare Domain sowie eingehende Verbindungen auf TCP 80 und 443.

## Funktionsprüfung

Nach dem DNS-Wechsel mindestens Startseite, Unterseiten, CSS/JavaScript, Kontaktformular und Bewertungsseite testen. Das Kontaktformular wird weiterhin über Formspree verarbeitet.

Die Bewertungsseite verwendet weiterhin Firebase Firestore für freigegebene Bewertungen und neue Einreichungen. Dieses Deployment ersetzt weder Firestore noch das Bewertungs-Backend.

## Firebase-Daten und Rückfall

Das Entfernen des Firebase-Hostings beendet nicht automatisch das Firebase-Projekt. Die Firestore-Bewertungsfunktion bleibt vorerst bestehen. Vor einer vollständigen Firebase-Abschaltung müssen die gespeicherten Bewertungen und die Formularfunktion migriert oder bewusst eingestellt werden.

Die bisherige Firebase-Hosting-Konfiguration und die alten DNS-Werte aufbewahren, bis die neue Website einschließlich HTTPS und Formularen erfolgreich geprüft wurde. Bei Problemen kann DNS auf den bisherigen Hosting-Anbieter zurückgestellt werden.
