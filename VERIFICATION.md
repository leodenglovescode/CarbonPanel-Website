# CarbonPanel website verification

Content verified on **2026-12-01**. The owner subsequently authorized GitHub publication, Cloudflare Pages setup, and connecting **carbonpanel.org**. Hosting results are recorded separately in [DEPLOYMENT.md](DEPLOYMENT.md).

## Published release

- Repository: https://github.com/leodenglovescode/CarbonPanel
- Latest published stable release: **v1.8.0**, published **2026-12-01 04:43:45 UTC** (12:43:45 Asia/Shanghai).
- Exact tag commit: **f54d83f129d8a1166fa70310728e0d35db68ef17**.
- Confirmed directly through GitHub's `/releases/latest` and `/commits/v1.8.0` APIs, not cached search results. The release is neither a draft nor a prerelease.
- APK: `carbonpanel-v1.8.0.apk`, 3,461,303 bytes. Downloaded from the official release and SHA-256 verified:
  `4ef6daa53d024636e225064e0dd4b9acdf127629499b7e1bacf9769969218495`.
- F-Droid listing is live and showed **1.7.0**. The website dates this observation and does not promise 1.8.0 is already available there.

Machine-readable evidence: `upstream.lock.json`, `content/release-verification.json`, `content/manifest.json`, `content/external-verification.json`, and `content/installer-verification.json`.

## Claim checks

| Subject                | Source at pinned commit                                                                 | Result used on the website                                                                                                                                                                                      |
| ---------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product scope          | README, frontend, backend APIs                                                          | Self-hosted Linux monitoring and management; web interface and native Android companion.                                                                                                                        |
| Requirements           | README; `scripts/install-carbonpanel.sh`                                                | Debian/Ubuntu, root, apt, Python 3.11+, working Node.js 18+ and npm; nginx and systemd/SysV. No invented minimum RAM specification.                                                                             |
| Installation           | Installer argument parser, target resolution, TLS generation, credentials output        | Use the official current installer command, which selects the default server branch; HTTPS port 8787 by default; generated credentials in `/opt/carbonpanel/shared/first-install.txt`.                          |
| README installer URL   | Live `https://carbonpanel.org/install.sh`                                       | Downloaded without execution; matches pinned installer SHA-256 `2d5671030606268fb4064bf0842468619605d2a788e4a551532e09b0433bc2a0`.                                                                              |
| Browser authentication | `api/auth.py`, auth service, cookie dependencies, passkey service, config               | Session cookies, optional TOTP; passkeys need a stable domain and browser-trusted HTTPS. Accepting a certificate warning is insufficient.                                                                       |
| Android pairing        | `api/pairing.py`, `core/pairing.py`, config, Android README, actual settings interface  | Reauthenticate in web settings, select HTTPS endpoints, scan a five-minute single-use QR. QR contains no password/TOTP; self-signed certificate fingerprint is bound through the QR.                            |
| Pairing expiry         | Config, pairing API, release notes, FAQ                                                 | New tokens default to until revoked; optional `DEVICE_TOKEN_EXPIRE_DAYS`; existing token expiry is unchanged. Browser session expiry is separate.                                                               |
| Device revocation      | `frontend/src/views/SettingsView.vue`                                                   | Create pairing under Account & security → Paired Devices; revoke under Active Sessions. Removing local Android credentials does not revoke server access.                                                       |
| Server updates         | Installer `resolve_latest_reference`, update/rollback/cleanup functions, SysV helper    | Default follows an installed branch or default branch, not the latest Android release. Explicit `--ref` selects a release. Deployment/health-check failures roll back. Shared data is preserved during cleanup. |
| Docker                 | `api/docker_api.py`, native installer, README                                           | Monitor host containers and start/stop/restart existing containers; no supported CarbonPanel-in-Docker install is claimed.                                                                                      |
| Storage                | `docs/NAS.md`                                                                           | Read-only Linux MD RAID, LVM, fan/PWM reporting when exposed. No hardware RAID/ZFS control or universal hardware compatibility claim.                                                                           |
| Files                  | README and `docs/file-browser-ux.md`                                                    | Read-only browsing, previews, search, and downloads. Service account permissions and published preview limits apply.                                                                                            |
| Android requirements   | `android/app/build.gradle.kts`, F-Droid listing                                         | minSdk 26, Android 8.0+.                                                                                                                                                                                        |
| Branding and images    | `assets/branding/`, isolated released-UI demo capture, `fastlane/.../phoneScreenshots/` | Real released UI and branding; fictional web/Android data is labeled; web wallpaper is an original AI-generated sample.                                                                                         |

The installer was syntax-checked with `bash -n`; it was **not executed**. Website validation does not install or modify CarbonPanel on a server. The application repository remained read-only, with no changes to its working tree.

## Documentation discrepancies and uncertainty

1. The pinned Android README still says F-Droid inclusion has not been accepted. The release notes, FAQ, and live listing establish that CarbonPanel is included. The website links to the live listing and records its independently observed version.
2. Device-revocation instructions differ among README, FAQ, and Android README. The actual settings interface places the Revoke control under Active Sessions. The discrepancy is kept in this repository; public instructions use the actual settings labels.
3. The server updater tracks branches by default, while GitHub releases publish Android APKs. The primary command now uses the official current installer without a release pin; product claims remain separately audited against the published release.
4. At the owner’s explicit request, the real-host image was replaced on the website and both GitHub READMEs by an isolated capture of the v1.8.0 web interface with fictional metrics, storage, and neutral placeholder links. The space wallpaper is AI-generated; the interface is real. The visible demo annotation distinguishes it from a live host. Current website assets and sync inputs no longer include the retired image. Historical commits, GitHub attachments, and earlier deployment snapshots are not erased by replacing current images.
5. Android screenshot assets can predate individual release changes: the supplied picker capture still shows a footer removed in v1.8.0. These are genuine upstream assets with fictional demo data, rather than recreated interfaces.
6. No minimum CPU/RAM requirement or guarantee for every NAS/vendor kernel is published. The website avoids inventing one and preserves upstream compatibility limits.

## Build and browser verification

- Vue/TypeScript type check and both Vite client/SSR builds pass.
- Six complete HTML documents are prerendered; five public routes appear in the sitemap. The 404 document is noindex.
- Local link/asset/fragment verification passes. Exactly one h1 per page; image alt attributes and unique IDs checked.
- Browser checks cover all five public pages at 1440, 768, 390, and 320 pixels: 20 combinations, no horizontal overflow or broken images.
- Light/dark selection and persistence, mobile navigation, Escape dismissal, FAQ filtering and empty state, native disclosures, clipboard contents, and no-JavaScript documentation/download/navigation checks are exercised by `npm run check:browser`.
- Screenshot review covers desktop and phone layouts in both themes. Repeatable captures are saved to `.build/qa/` and the summary to `content/browser-verification.json`.
- Public source/license/issues/download links are checked by `npm run check:external`. Some documentation hosts reject HEAD or a custom user agent; the checker uses normal curl requests with GET fallback. Verification results remain explicit in its JSON report.
- The patched build dependencies report zero known npm audit vulnerabilities at installation. About 2.5 KiB of uncompressed browser JavaScript is emitted; no Vue runtime, markdown renderer, or client router is shipped.

The initial local build prepared `public/_headers`, canonical metadata, sitemap, and deployment instructions. Deployment-specific checks for routing, TLS, headers, and DNS are recorded in DEPLOYMENT.md.

## Owner-requested demo image replacement

On 2026-12-01, the owner authorized replacing the web image on the website and both GitHub READMEs. The new screenshot captures the actual pinned frontend against isolated fictional API/WebSocket fixtures, with placeholder `.invalid` links and original letter icons. Supported settings provide a 14px backdrop blur and 28% surface transparency, producing substantial frosted panels over an original AI-generated space wallpaper. No application controls were generated or reconstructed.

The main repository update is commit `236830e62781b65fe2d8716b1fb9e92c6d6ed88a` and changes only `README.md` and `assets/screenshots/carbonpanel-web-demo.png`. Its local application checkout remains unchanged. No release tags or application code changed; website feature verification remains pinned to v1.8.0. The website README, hero, image captions, source record, and Open Graph preview reference the same demo. Current real-host image assets and the old attachment reference in the generated README import have been removed; guards prevent sync from restoring them. Earlier Git history, original attachments, and historical deployments remain outside this replacement.

The production build, content/asset hash checks, internal links, and 28 responsive browser combinations pass with the new image. Capture provenance and the exact wallpaper-generation prompt are in `assets/demo/README.md`; machine-readable evidence is in `content/demo-verification.json`.

## Public documentation simplification — 2026-12-04

The owner requested the current installation command and removal of personal NAS compatibility material and the public provenance page. The public command now comes directly from the upstream README: `curl -fsSL https://carbonpanel.leodeng.dev/install.sh | sudo bash`. Its menu's Install action selects the repository default branch rather than pinning an Android release tag. The live latest published release remains v1.8.0; this does not imply the server updater follows Android tags.

The current README and installer were checked against master commit `236830e62781b65fe2d8716b1fb9e92c6d6ed88a`. The installer endpoint still matches SHA-256 `2d5671030606268fb4064bf0842468619605d2a788e4a551532e09b0433bc2a0`, and `bash -n` passes. It was not executed. The `installation` entry in upstream.lock.json records this check separately from the release pin.

`/sources/` and `/docs/storage/` are no longer generated or linked and redirect permanently to `/docs/`. The personal NAS guide is retained only as an upstream source digest, not a copied website document. Public file-browser content omits internal design/QA reference sections. The installation page no longer duplicates upstream Install/Updating sections; configuration is an optional disclosure. Audit details remain in repository records.

## Installer dependency handling and homepage command — 2026-12-04

Reviewed the actual live `scripts/install-carbonpanel.sh` implementation at the recorded current upstream commit, including `install_os_prerequisites`, `install_or_update`, `ensure_backend_env`, `ensure_tls_cert`, and `show_menu`. The endpoint's digest remains the one recorded in `upstream.lock.json`; the script was read and syntax-checked, never executed.

The installer installs Python/build dependencies through apt, reuses nginx and Node when present, attempts apt installation when they are missing, and attempts npm installation if absent. It then checks Python 3.11+ and Node.js 18+. It does not explicitly request an upgrade of an existing Node binary, or provision a newer Python outside the configured apt sources. These are version checks, not blanket instructions to preinstall runtimes manually. The download bootstrap still needs curl and root/sudo access before its dependency steps can run.

The homepage now renders the same official install command as the guide, through a shared component. Main guidance describes apt-based dependency setup; runtime-version details and missing-curl instructions are available in a troubleshooting disclosure. First install generates credentials and self-signed HTTPS, builds the application, and provisions the selected init service. Browser checks cover copying the command from both pages and reading it without JavaScript.

## Installer domain migration — 2026-12-04

The canonical command is `curl -fsSL https://carbonpanel.org/install.sh | sudo bash`. `/install.sh` redirects with HTTP 302 directly to the main repository's `master/scripts/install-carbonpanel.sh`, so no installer copy is maintained in this website. The legacy URL remains operational. The script SHA-256 is unchanged (`2d5671030606268fb4064bf0842468619605d2a788e4a551532e09b0433bc2a0`); only the public entry URL changed.

The installation entry is audited against application README commit `ab69f09e957183e6da909c6cec6a3b5e13d208f3`. The current installer command is rendered from that separately verified installation record, allowing the release-pinned capability documentation and Android download evidence to remain at v1.8.0. Generated release snapshots were not edited.

## Website design and language review — 2026-12-05

Subsequent owner feedback requested the command near Get started while reducing overall crowding. The final introduction groups the button and a compact single-row command, with one brief installation note. The separate installation section is removed. The feature overview keeps four core categories; detailed authentication and update instructions remain in the guide. Removed the redundant full-size-image caption link; the screenshot itself still opens the full-size image. The command remains shared with the guide and works without JavaScript; Copy remains a progressive enhancement.

Follow-up hierarchy review: shortened the introduction and replaced its row of project links with one Get started link. Moved the shared command and one installation-guide link below the features, bringing the dashboard immediately after the introduction. GitHub remains in the header, license in the footer, and release links on the Android download page. No installer behavior, upstream snapshot, or product capability changed.

Reworked the homepage, Android page, FAQ, documentation headings, navigation styling, and footer together. Replaced stacked slogans, repeated promotional feature blocks, decorative screenshot framing, and oversized section treatments with a direct product description, shared installation command, factual feature list, and aligned screenshots. Text uses the system font; IBM Plex Mono remains self-hosted for commands. Removed the unused Manrope dependency, font stylesheet, and license copy.

The live published stable release remains v1.8.0 at `f54d83f129d8a1166fa70310728e0d35db68ef17`, confirmed through the release and commit APIs. Reviewed its README, Android documentation, and FAQ against the existing implementation audit; no development-only capabilities were introduced. The external check also observed F-Droid version 1.8.0 on this date; the lock's older F-Droid observation remains explicitly dated. The official installer digest is unchanged. Generated upstream snapshots and application files were not modified.

The production build, snapshot hashes, and 113 internal link/asset/anchor checks pass. Browser checks pass for all five public routes at 1440, 768, 390, and 320 pixels, including both themes, mobile navigation, FAQ filtering, copying the shared installation command, and navigation/documentation/downloads without JavaScript. Visually reviewed desktop and mobile homepage captures, desktop Android/FAQ/documentation, and mobile documentation. Client JavaScript remains approximately 2.53 KB; CSS is approximately 14.70 KB. The external checker verified release, APK, installer, F-Droid, and outbound links successfully.


## Official R2 download tracks — 2026-12-07

Updated Android download actions to the stable `https://downloads.carbonpanel.org/index.html` page, with GitHub Releases and F-Droid secondary. The guide links server installer/source to `https://downloads.carbonpanel.org/panel/index.html`. Get started still opens the guide. Layout, generated documentation snapshots, and demo imagery are retained.

Live GitHub publication verification found stable v1.9.4 (2026-12-07), exact commit `e053d297cd07cabfbd0faf698f7f2caf9731629e`. The Android mirror metadata matches that release; its APK matches the official GitHub asset digest `a9f35d9c7206d860e577198a1e2466ac597e2b9562e8aed667cc7ff618de4cee` and mirror SHA256SUMS. The server track separately records master commit `ac33964cd513616c7da27eef490b06e0ebd35500`, with source archive metadata digest `3e4118e4dac0822f0eecc52866495314277e45846198a9a8783df25f605741bd`. Source archive availability is checked; that metadata digest is not presented as a downloaded/archive-hash verification. F-Droid independently lists 1.8.0 on this date.

Recorded the exact three-line Install block from the current README at server commit `ac33964cd513616c7da27eef490b06e0ebd35500`. It fetches the installer into a variable from R2 with connection/overall timeouts, falls back to the existing GitHub-backed endpoint on download failure, and only pipes nonempty content into sudo bash. Both endpoints and the commit-pinned script match SHA-256 `ebebe1bdaa963aebcdf477060a275853ca55faaf907c30ca6547fc63f4be76d3`. Reviewed mirror selection/source verification, GitHub fallback, apt prerequisite handling, runtime checks, and installation flow in the actual current script. Bash syntax checks pass; the installer was never executed.

The v1.8.0 capability/FAQ snapshot and demonstration capture remain pinned, rather than being silently relabeled to v1.9.4. This download-routing change does not refresh the feature documentation or claim new capabilities. Removed the old v1.8.0 APK filename/hash next to the now-current Android download action; latest artifact checksums are available on the stable mirror page.


Validation: production prerender/build and content hash checks pass. Twenty page/viewport browser checks pass, including both copy buttons preserving the same validated command and mirror links working without JavaScript. At the owner’s subsequent request, the public command is a single line derived from the recorded README block: statements are joined with a semicolon and the variable is shortened to `script`. The timeouts, fallback, buffering, and nonempty guard are unchanged. The command scrolls horizontally on narrow screens, preserving the compact setup layout. External mirror pages, APK/digest, installer/fallback, and source-archive availability checks pass. A harmless mocked shell check covers mirror success, GitHub fallback, and both downloads failing, capturing stdin instead of executing an installer.


Owner clarification: restored the simple `curl -fsSL https://downloads.carbonpanel.org/install.sh | sudo bash` form on both pages. This command downloads the actual R2 installer directly. The full README bootstrap remains recorded for auditing, but its automatic installer-download fallback is deliberately omitted from this simplified public command. The full README command, including automatic GitHub fallback, appears only inside the installation troubleshooting disclosure. The installer’s own server-source fallback remains unchanged.
