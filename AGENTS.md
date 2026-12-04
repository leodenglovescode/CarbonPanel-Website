# CarbonPanel public website

This repository is the static website for carbonpanel.org. Use Vue 3, TypeScript, and Vite. Do not add a backend without a product requirement. The application repository at `/home/leodeng/Sync/Projects/CarbonPanel` is a **read-only reference**. Do not change it, its worktree, tags, or branches. This website has its own Git repository.

## Accuracy rules

- Before changing public product claims, inspect the **live published GitHub release**, its tag's exact commit, README, relevant docs/FAQ, genuine screenshots, installer, and implementation. A local HEAD, tag alone, search cache, or release title is not proof of publication. Exclude drafts and prereleases when selecting the latest stable release.
- `upstream.lock.json` records the verified published tag, commit, release date, APK URL/digest, F-Droid observation, and source files. Public claims must describe that release. Keep unreleased development clearly separate; do not promise a roadmap.
- The release workflow publishes **Android APKs**. The server installer normally tracks a **branch**. Do not claim that ordinary in-panel or CLI updates stay pinned to an Android release. Explicit `install --ref TAG` and `update --ref TAG` are supported by the pinned installer. Keep the installation snippet, release label, and updater explanation consistent.
- Verify requirements and installation flags in `scripts/install-carbonpanel.sh`; verify SysV behavior in `scripts/sysv-updater.py` and `docs/NAS.md`. Never execute the application installer during website testing. It changes a host as root. Use syntax, argument, hash, and source checks.
- Verify pairing and authentication in `backend/app/api/pairing.py`, `backend/app/core/pairing.py`, `backend/app/config.py`, auth/passkey code, the settings UI, and `android/README.md`. Browser session cookies, TOTP, browser passkeys, Android device tokens, and local biometric lock are different mechanisms. Android requires HTTPS. Self-signed QR pinning is not browser-trusted HTTPS for passkeys.
- Check **actual settings labels and controls** when docs disagree. The v1.8.0 interface creates pairings at Account & security → Paired Devices and revokes devices under Active Sessions. Record discrepancies in `VERIFICATION.md`; keep verification process details in this repository rather than a public sources page.
- Docker monitoring/actions on existing host containers are distinct from deploying CarbonPanel in Docker. The native installer is supported. Retained `docker/` snippets do not establish a supported container deployment.
- Use genuine brand assets and released UI. On 2026-12-01 the owner explicitly requested replacing the real-host screenshot on the website and both GitHub READMEs with a fictional demo capture. `assets/demo/` captures the actual pinned web interface against isolated fixtures, supported glass/background settings, an original AI-generated space wallpaper, neutral placeholder icons, and reserved `.invalid` links. Preserve its visible demo label. Never restore or fetch the retired real-host screenshot. Android screenshot fixtures also contain fictional data. Preserve the MIT attribution. The owner authorized only the main application README and the corresponding demo image asset as an exception to the application's read-only status; application code and release tags remain out of scope.
- Verify the live F-Droid listing independently. It has its own publication schedule. Never imply the GitHub release is already on F-Droid unless checked. Keep date/version observations labeled.
- Do not invent minimum RAM, universal hardware support, benchmarks, adoption counts, testimonials, integrations, prices, or release commitments. Explicitly record uncertainty.

## Sources and generated content

`content/upstream/` is a generated, commit-pinned upstream snapshot. **Do not hand-edit it.** FAQ answers and reference documentation render from those files at build time, without separately maintained copies. `content/manifest.json` records source and generated asset SHA-256 hashes. `npm run verify:content` fails on snapshot/asset drift.

Update procedure:

1. Query `https://api.github.com/repos/leodenglovescode/CarbonPanel/releases/latest` and `/commits/TAG`; confirm the release is published, stable, and matches the exact tag commit. Verify APK asset and digest. Recheck the F-Droid listing.
2. Review the new release sources, including installer, authentication, updates, Docker scope, docs, and images. Update `upstream.lock.json` deliberately. Update curated website explanations only when needed; FAQ/reference content must remain derived.
3. Run `npm run sync:content`. It fetches only the locked tag into a disposable directory, verifies its commit, and regenerates snapshots and images. For an offline local reference use `npm run sync:content -- --local /home/leodeng/Sync/Projects/CarbonPanel`; this only runs `git show`/`rev-parse` there. The generated files should be reproducible. The local fictional demo capture is hash-pinned; never fetch the retired real-host attachment.
4. Review the generated diff, sources page, and `VERIFICATION.md`; resolve or flag upstream contradictions. Update source-path mappings if upstream reorganizes.
5. Run `npm run build`, `npm run check:external`, and appropriate browser/accessibility checks on desktop and mobile, both themes, and JavaScript disabled. Never test installation by executing the installer.

Public documentation should explain installation and everyday use. Do not publish the personal Ugreen NAS/vendor-kernel troubleshooting guide as general product documentation. `/sources/` and `/docs/storage/` were retired at the owner's request and redirect to `/docs/`. Keep provenance, compatibility investigations, and source discrepancies in repository records. The primary installation command comes from the upstream README and uses the current official installer without `--ref`; record its audited source and behavior under `upstream.lock.json`'s `installation` entry. Product capability claims and Android assets remain release-pinned separately.

## Implementation and deployment

`src/App.vue` supplies Vue-rendered pages; `scripts/prerender.mjs` emits complete HTML. Only small progressive enhancements in `src/main.ts` ship as client JavaScript. Navigation, documents, FAQ disclosures, and downloads must work without JavaScript. Fonts are self-hosted. No analytics or third-party runtime resources.

Use `npm ci`, `npm run build`, then `npm run preview`. Build output is `dist/`, suitable for static hosting. `scripts/check-site.mjs` validates internal pages/assets/anchors and the client JS budget. The owner authorized publishing and domain setup on 2026-12-01. The GitHub repository is `leodenglovescode/CarbonPanel-Website`; Cloudflare Pages project `carbonpanel` automatically builds and deploys `main`. Treat pushes to `main` as publication, and complete applicable checks before pushing. Preview branch deployments are disabled. Hosting and domain verification are recorded in DEPLOYMENT.md. Only change DNS within the current user's authorized scope, and keep credentials out of this repository and tool output.
