# RicoDessau Homepage

## Self-hosted deployment (Caddy + Let's Encrypt)

The site is a static HTML/CSS/JavaScript website. GitHub Actions deploys the contents of `public/` via rsync over SSH to `/opt/ricodessau/public`.

Caddy serves that directory and automatically obtains and renews HTTPS certificates for `ricodessau.de` and `www.ricodessau.de`. The www hostname redirects permanently to the apex domain.

### Required server preparation

1. Create a dedicated deployment account (do not use root).
2. Create `/opt/ricodessau/public` and grant the deployment account write access to that directory.
3. Install/configure rsync and SSH access for that account.
4. Add the site blocks from `deploy/Caddyfile.ricodessau` to the existing Caddyfile. Preserve all existing MTF-22 site blocks.
5. Validate and reload Caddy. Ensure inbound TCP ports 80 and 443 reach Caddy.
6. Before switching DNS, test the site locally or through a temporary hostname.

### GitHub Actions secrets

Configure these repository Actions secrets:

- `DEPLOY_HOST`: public hostname or IP of the server
- `DEPLOY_USER`: dedicated deployment account
- `DEPLOY_SSH_KEY`: private Ed25519 key for that account
- `DEPLOY_KNOWN_HOSTS`: verified SSH host-key line for the server
- `DEPLOY_PATH`: exactly `/opt/ricodessau/public`

Never put private keys in the repository. Obtain the SSH host key through a trusted channel and verify its fingerprint before adding it to `DEPLOY_KNOWN_HOSTS`.

### DNS cutover

Only after a successful test deployment and Caddy HTTPS readiness:

- Point the apex domain A record(s) to the server's public IPv4 address.
- Point the www CNAME to `ricodessau.de` (or configure an equivalent A record).
- Remove stale AAAA records unless IPv6 is correctly routed to this server.
- Keep existing mail-related MX/TXT records unchanged.

Do not remove the Firebase project until the Firestore review feature and any stored reviews have been migrated or intentionally retired. The current review page still reads and writes the Firestore `reviews` collection. The current repository does not contain a replacement reviews API/backend. No Analytics initialization was found in the inspected homepage source; verify Firebase Console usage before deleting any Analytics property/data.

### Rollback

Keep the Firebase Hosting project and DNS values available until the new server has passed deployment, HTTPS, page, contact-form and review tests. DNS can then be reverted if required.
