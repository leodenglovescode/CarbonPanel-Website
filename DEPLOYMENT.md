# CarbonPanel production hosting

- GitHub repository: https://github.com/leodenglovescode/CarbonPanel-Website
- Production branch: `main`
- Cloudflare Pages project: `carbonpanel`
- Pages hostname: https://carbonpanel.pages.dev
- Intended primary domain: https://carbonpanel.org (explicitly confirmed by the owner)
- Build: `npm run build`; output: `dist`; Node.js: `22`
- GitHub integration is connected. Pushes to `main` automatically build and deploy production. Preview branch deployments are disabled.
- This is static hosting. No Worker application, database, or backend is provisioned.

The project was created through the authenticated Cloudflare Pages API on 2026-12-01. Production deployment and custom-domain verification are being completed in this task; this record will be updated with their final state.

## Updating the site

Verify upstream changes according to AGENTS.md, run the production build and relevant browser checks, commit, then push `main`. Cloudflare Pages builds from the repository; no Cloudflare token is stored in GitHub or this checkout.

The existing Wrangler login can also deploy an already-built `dist/` with `wrangler pages deploy dist --project-name carbonpanel --branch main`, if a manual deployment is needed. Prefer the Git-connected build so the published artifact corresponds to a reviewed commit.

The account credential used here has Pages write and zone read access. Direct DNS record API access is not included. Custom-domain activation and any remaining DNS action must be checked separately from successful Pages publication.
