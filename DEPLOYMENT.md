# CarbonPanel production hosting

- GitHub repository: https://github.com/leodenglovescode/CarbonPanel-Website
- Production branch: `main`
- Cloudflare Pages project: `carbonpanel`
- Pages hostname: https://carbonpanel.pages.dev
- Intended primary domain: https://carbonpanel.org (explicitly confirmed by the owner)
- Build: `npm run build`; output: `dist`; Node.js: `22`
- GitHub integration is connected. Pushes to `main` automatically build and deploy production. Preview branch deployments are disabled.
- This is static hosting. No Worker application, database, or backend is provisioned.

The project was created through the authenticated Cloudflare Pages API on 2026-12-01. The first Git-triggered production deployment succeeded for commit `e8995f44f79d7051d1566965e14f3472f4985c69`, deployment ID `f1293991-7b4b-4798-88d8-b6ed031dd333`.

## Live-site verification

[carbonpanel.pages.dev](https://carbonpanel.pages.dev) serves the website over HTTPS. All seven public pages, robots.txt, and the sitemap return HTTP 200. Unknown paths return the custom HTML page with HTTP 404. Security headers are present, and hashed assets have immutable caching. All 28 responsive browser checks passed against this published hostname, including both themes, FAQ filtering, mobile navigation, and no-JavaScript content. Reports are in `content/deployment-verification.json` and `content/browser-verification.json`.

## Custom domain: waiting for one DNS record

The owner confirmed **carbonpanel.org**, correcting the dictated CarbonPound.org spelling. The domain is an active zone in the same Cloudflare account. It is attached to this Pages project, but Cloudflare reports **CNAME record not set**. The current Wrangler OAuth credential has no DNS record API permissions, so no existing DNS records were changed.

In [Cloudflare DNS for carbonpanel.org](https://dash.cloudflare.com/d2a4af1f1770a0f86f8063035515a56c/carbonpanel.org/dns/records), add:

| Field        | Value                   |
| ------------ | ----------------------- |
| Type         | `CNAME`                 |
| Name         | `@`                     |
| Target       | `carbonpanel.pages.dev` |
| Proxy status | Proxied                 |
| TTL          | Auto                    |

After saving, check the Pages custom-domain status becomes active and verify HTTPS at `https://carbonpanel.org/`. Do not treat the custom domain as live until those checks pass. No www alias was requested or added.

## Updating the site

Verify upstream changes according to AGENTS.md, run the production build and relevant browser checks, commit, then push `main`. Cloudflare Pages builds from the repository; no Cloudflare token is stored in GitHub or this checkout.

The existing Wrangler login can also deploy an already-built `dist/` with `npx wrangler pages deploy dist --project-name carbonpanel --branch main`, if a manual deployment is needed. Prefer the Git-connected build so the published artifact corresponds to a reviewed commit.

The account credential used here has Pages write and zone read access. Direct DNS record API access is not included. Custom-domain activation and any remaining DNS action must be checked separately from successful Pages publication.

## Documentation update — 2026-12-04

The public site now has five content routes plus the 404 page. `/sources/` and `/docs/storage/` redirect permanently to `/docs/`; their old deployment records above describe the initial site. The primary installer command follows the official current server installer, without a release pin.

## Canonical installer route — 2026-12-04

The custom domain is now serving the site. `https://carbonpanel.org/install.sh` is a static Pages HTTP 302 redirect to `https://raw.githubusercontent.com/leodenglovescode/CarbonPanel/master/scripts/install-carbonpanel.sh`. `curl -fsSL` follows it to the official current installer. The old `carbonpanel.leodeng.dev` endpoint remains available for existing instructions. This adds no Worker backend and does not duplicate the installer.
