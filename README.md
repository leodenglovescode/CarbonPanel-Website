# CarbonPanel website

The public, static website for **carbonpanel.org**, built with Vue 3, TypeScript, and Vite. This is a separate repository from the CarbonPanel application. The application checkout is a read-only reference.

![CarbonPanel demo dashboard with fictional data and placeholder links](assets/demo/dashboard.png)

_Released web interface, fictional server data, neutral placeholder links, and frosted panels over an original sample space background._

## Local development and preview

Use Node.js **22.12+** and npm. Website build requirements are separate from the application's installation requirements.

```sh
npm ci
npm run build
npm run preview
```

Open **http://127.0.0.1:4173/**. Rebuild after editing. `npm run dev` builds and starts the same production preview. Stop it with Ctrl+C.

The build type-checks Vue/TypeScript, verifies upstream snapshots and assets, builds CSS and progressive enhancements with Vite, prerenders six complete HTML documents with Vue's server renderer, and validates local links, assets, anchors, accessible image labels, page headings, and the client JavaScript budget.

Routes: `/`, `/docs/`, `/docs/files/`, `/android/`, `/faq/`, plus `404.html`. Retired `/sources/` and `/docs/storage/` URLs redirect to `/docs/`.

## Content verification and synchronization

Current pin: **v1.8.0**, commit **f54d83f129d8a1166fa70310728e0d35db68ef17**, published 2026-12-01. The GitHub live release/commit APIs were checked; cached search results were outdated. See [VERIFICATION.md](VERIFICATION.md). Verification records are kept in this repository.

`upstream.lock.json` selects exact source documents and evidence files. `content/upstream/` contains generated snapshots. FAQ answers and the installation/update/configuration reference and file-browser guide are rendered directly from those snapshots at build time. Do not edit snapshots by hand.

```sh
# Fetch only the locked release into a disposable Git checkout; regenerate assets/docs.
npm run sync:content

# Or use an existing local repository, read-only and with no network access:
npm run sync:content -- --local /home/leodeng/Sync/Projects/CarbonPanel

# Verify generated snapshot/asset hashes offline:
npm run verify:content

# Check the latest release, official APK digest, installer, and public links online:
npm run check:external

# Repeat browser checks against a running preview:
npx playwright install chromium
npm run check:browser
```

`sync:content` checks that the selected tag resolves to the locked commit. `content/manifest.json` stores SHA-256 digests of source files and generated outputs. Dependency versions in `package-lock.json` keep image generation repeatable. The web dashboard uses the owner-requested privacy-safe demo capture in `assets/demo/`, generated from the released interface with fictional fixtures. Its digest and source commit are checked during sync. The retired real-host image is never fetched. Only the README installation, update, and configuration sections are imported, omitting its old image reference. See [demo capture notes](assets/demo/README.md).

For an update, verify the new live published release, inspect relevant source changes, update the lock, sync, review the resulting diff and curated explanations, update known discrepancies, and rebuild. Update the lock's APK URL/digest and F-Droid observation deliberately. Do not infer the latest release from application HEAD. Full rules are in [AGENTS.md](AGENTS.md).

## Architecture

- `src/App.vue`: shared Vue layout and page templates.
- `scripts/content.mjs`: Markdown rendering and relative source-link resolution; runs only during the build.
- `scripts/prerender.mjs`: complete page HTML, titles/descriptions, canonical/OG metadata, sitemap, and 404.
- `src/main.ts`: theme persistence, mobile navigation, copy buttons, FAQ filtering. No client Vue runtime or router is shipped. Normal links load prerendered pages.
- `src/style.css`: responsive light/dark design. The initial theme follows the system; the toggle saves an override. `public/theme.js` applies it before rendering.
- Self-hosted fonts, genuine upstream branding, and compressed screenshots. No external runtime resources, analytics, tracking, backend, or cookies.
- Navigation, content, downloads, and native FAQ disclosures work with JavaScript disabled. Theme selection, copy buttons, and FAQ search are enhancements.

## Production deployment

The website repository is [leodenglovescode/CarbonPanel-Website](https://github.com/leodenglovescode/CarbonPanel-Website). It is connected to the Cloudflare Pages project **carbonpanel**, serving [carbonpanel.pages.dev](https://carbonpanel.pages.dev). The intended primary domain is **carbonpanel.org**. See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment and domain verification status.

The deployable artifact is **`dist/`**. The Cloudflare Pages configuration uses:

| Setting                  | Value                 |
| ------------------------ | --------------------- |
| Build command            | `npm run build`       |
| Output directory         | `dist`                |
| Root directory           | Repository root       |
| Node version             | `22` (22.12 or newer) |
| Framework preset         | None / static         |
| Production custom domain | `carbonpanel.org`     |

Use clean directory URLs with their own `index.html`. Do not add an SPA catch-all rewrite: the site already supplies every route and `404.html`. `_headers` includes a restrictive self-only Content Security Policy, frame protection, and immutable caching only for Vite's hashed assets. Canonicals and sitemap already use `https://carbonpanel.org`; change these if choosing another production hostname. No Cloudflare SDK or Worker backend is required.

Pushes to `main` automatically build and publish production through Cloudflare's GitHub integration. Preview branch deployments are disabled. Before pushing, rerun the external release/download check when needed (a new release may need a content update), build, and review relevant browser checks. No deployment credential is committed or stored as a GitHub secret. The Pages output directory is also declared in `wrangler.jsonc`.

## License and credits

Website source is MIT licensed; see [LICENSE](LICENSE). CarbonPanel branding, documentation, and application captures are from the upstream MIT-licensed project, copyright 2026 Leodeng. The archived upstream license is at `content/upstream/LICENSE`.

Manrope and IBM Plex Mono are self-hosted under the SIL Open Font License; package license files are copied to `public/licenses/` and included in the static output.

The public install command follows the official current server installer; it is separate from the release pin used to audit capability claims and Android downloads. Personal NAS compatibility investigations are not published as general documentation.
