# CarbonPanel release reference

## Install

The native installer sets up CarbonPanel with nginx and a systemd or SysV
service. Requires root, Debian/Ubuntu, Python 3.11+, and Node.js 18+.

```bash
curl -fsSL https://carbonpanel.leodeng.dev/install.sh | sudo bash
```

When already logged in as root, omit `sudo`.

Initial credentials are saved to `/opt/carbonpanel/shared/first-install.txt`.
On first login, set a new password and optionally enable two-factor authentication.

The installer enables HTTPS with a self-signed certificate. For a publicly
trusted connection, configure a certificate for the server's domain. Passkeys
require a stable domain hostname and a certificate trusted by the device;
accepting a self-signed certificate warning is not sufficient. TOTP is also
available when passkeys cannot be used.

CarbonPanel manages the host it runs on, including services, processes, disks,
and nginx sites. The native installer is the supported deployment method.
The retained `docker/` nginx snippets are legacy integration helpers, not a
standalone deployment.


## Updating

Use **Settings → Server → Updates & service logs → Install Update**, or run:

```bash
sudo carbonpanelctl update
```

The panel displays installation progress and reconnects after the service restarts.
Failed deployment or health checks trigger an automatic rollback. To roll back
manually:

```bash
sudo carbonpanelctl rollback
```

Successful updates automatically remove obsolete release directories, keeping
the running release and the previous release for rollback. Interrupted builds
created by the updated installer are also eligible for cleanup. To preview or
run cleanup manually (serialized with updates and rollbacks):

```bash
sudo carbonpanelctl purge --dry-run
sudo carbonpanelctl purge
```

Purge validates release names and metadata and skips unrecognized entries and
symlinks. It refuses unsafe release layouts or mounted directories. Shared data,
configuration, certificates and database backups are preserved. Older temporary
bootstrap clones without ownership markers are not automatically deleted; new
updates clean up their bootstrap clone on exit.


## Configuration

Local development reads `backend/.env`; managed installations read
`/opt/carbonpanel/shared/backend.env`. The installer generates production secrets
and initial credentials.

| Variable | Default | Description |
|---|---|---|
| `SECRET_KEY` | Development placeholder | JWT signing key; use a unique random secret in production |
| `ADMIN_USERNAME` | `admin` | Initial admin username |
| `ADMIN_PASSWORD` | `changeme` (development) | Initial password; the installer generates a random password, and updates preserve existing accounts |
| `APP_PORT` | `8787` | Installer setting for the nginx HTTPS port |
| `COOKIE_SECURE` | `true` (installer), `false` (development) | Require HTTPS for session cookies |
| `TLS_CERT_FILE` | Unset in development | PEM certificate used to bind Android pairing to the server's TLS certificate |
| `DEVICE_TOKEN_EXPIRE_DAYS` | `0` | Android pairing lifetime: `0` means until revoked; positive values expire new pairings after that many days |
| `DATABASE_URL` | `sqlite+aiosqlite:///./carbonpanel.db` | Database connection string |
| `METRICS_INTERVAL_SECONDS` | `2.0` | Metrics collection interval |
| `PROCESS_LIMIT` | `25` | Maximum processes displayed |
