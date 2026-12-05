<script setup lang="ts">
import release from "../upstream.lock.json";
import InstallCommand from "./components/InstallCommand.vue";
defineProps<{
  page: {
    path: string;
    title: string;
    description: string;
    html?: string;
    questions?: { question: string; id: string; answer: string }[];
    installCommand?: string;
    source?: string;
  };
}>();
const repo = release.repository;
const navigation = [
  { href: "/", label: "Overview" },
  { href: "/docs/", label: "Documentation" },
  { href: "/android/", label: "Android" },
  { href: "/faq/", label: "FAQ" },
];
const capabilities = [
  {
    title: "Resource metrics",
    text: "CPU, memory, GPU, disk activity, network traffic, and processes.",
    href: null,
    link: null,
  },
  {
    title: "Services and containers",
    text: "Control supported host services and existing Docker containers. Manage nginx sites, inspect logs, and identify listening ports.",
    href: null,
    link: null,
  },
  {
    title: "Storage",
    text: "Disk capacity and activity, with read-only Linux software RAID, LVM, and fan status where the kernel exposes them.",
    href: null,
    link: null,
  },
  {
    title: "Files",
    text: "Browse, preview, and download files on web and Android. Access is read-only and follows the service account’s permissions.",
    href: "/docs/files/",
    link: "File browser documentation",
  },
  {
    title: "Authentication",
    text: "Optional TOTP, passkeys on trusted HTTPS hostnames, and revocable sessions. Android connects through separate HTTPS device pairings.",
    href: "/docs/#authentication",
    link: "Account and device setup",
  },
  {
    title: "Updates",
    text: "Install server updates from the panel and follow their progress. Failed deployments or health checks trigger automatic rollback.",
    href: "/docs/#update-behavior",
    link: "Update instructions",
  },
];
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header shell">
    <a class="brand" href="/" aria-label="CarbonPanel home"
      ><img
        src="/images/carbonpanel-mark.svg"
        width="34"
        height="36"
        alt=""
      /><span>Carbon<span class="brand-panel">Panel</span></span></a
    >
    <nav id="navigation" aria-label="Main navigation">
      <a
        v-for="item in navigation"
        :key="item.href"
        :href="item.href"
        :aria-current="
          (
            item.href === '/'
              ? page.path === '/'
              : page.path.startsWith(item.href)
          )
            ? 'page'
            : undefined
        "
        >{{ item.label }}</a
      >
    </nav>
    <div class="header-actions">
      <button
        class="icon-button theme-toggle"
        data-theme-toggle
        aria-label="Switch theme"
        title="Switch theme"
      >
        <svg
          class="theme-sun"
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
          /></svg
        ><svg
          class="theme-moon"
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
        </svg>
      </button>
      <a :href="repo" class="header-github"
        ><svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.28.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.82c.85 0 1.7.11 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.37.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.58 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
          /></svg
        ><span>GitHub</span></a
      >
      <button
        class="icon-button menu-toggle"
        data-menu
        aria-label="Toggle navigation"
        aria-expanded="false"
        aria-controls="navigation"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M3 7h18M3 12h18M3 17h18" />
        </svg>
      </button>
    </div>
  </header>

  <main id="main">
    <template v-if="page.path === '/'">
      <section class="hero shell">
        <h1>Linux server monitoring and management</h1>
        <p class="product-description">
          CarbonPanel is an open-source panel that runs on your Linux server.
          Monitor resource use, manage services and Docker containers, and
          browse files from a web interface or the native Android app.
        </p>
        <div class="project-links">
          <a href="/docs/">Installation guide</a>
          <a :href="repo">GitHub repository</a>
          <a :href="`${repo}/blob/${release.commit}/LICENSE`">MIT license</a>
          <a :href="release.releaseUrl">{{ release.tag }} release notes</a>
        </div>
        <div class="hero-install">
          <InstallCommand :command="page.installCommand!" />
          <p>
            Run on your Debian or Ubuntu server with sudo, then select
            <strong>1 · Install</strong>. The installer sets up dependencies and
            the panel. <a href="/docs/#requirements">Requirements and setup</a>
          </p>
        </div>
        <figure class="dashboard-figure">
          <a
            href="/images/dashboard-demo-2560.webp"
            aria-label="View full-size CarbonPanel demo dashboard"
          >
            <img
              class="dashboard-image"
              src="/images/dashboard-demo-1280.webp"
              srcset="
                /images/dashboard-demo-1280.webp 1280w,
                /images/dashboard-demo-2560.webp 2560w
              "
              sizes="(max-width: 1200px) 94vw, 1120px"
              width="2560"
              height="1440"
              alt="CarbonPanel web dashboard with fictional metrics and placeholder links"
              fetchpriority="high"
            />
          </a>
          <figcaption>
            Web dashboard with demo data and a sample background.
            <a href="/images/dashboard-demo-2560.webp">Full-size image</a>
          </figcaption>
        </figure>
      </section>
      <section class="product-details shell" aria-labelledby="features-heading">
        <h2 id="features-heading">Features</h2>
        <div>
          <dl class="feature-list">
            <div
              v-for="item in capabilities"
              :key="item.title"
              class="feature-row"
            >
              <dt>{{ item.title }}</dt>
              <dd>
                <p>{{ item.text }}</p>
                <a v-if="item.href" :href="item.href">{{ item.link }}</a>
              </dd>
            </div>
          </dl>
          <p class="deployment-note">
            CarbonPanel uses the
            <a href="/docs/#installation-method">native installer</a> on the
            host. Docker support is for managing containers, rather than
            installing the panel in a container.
          </p>
        </div>
      </section>
      <section class="android-overview shell" aria-labelledby="android-heading">
        <div class="android-copy">
          <h2 id="android-heading">Android app</h2>
          <p>
            The native client connects to your panel over HTTPS. It supports
            multiple saved servers and home-screen monitoring widgets. Pair it
            by scanning a QR code in the web settings.
          </p>
          <a href="/android/">Downloads and pairing instructions</a>
          <p class="small muted">
            Android 8.0 or newer. Available through GitHub Releases and F-Droid.
          </p>
        </div>
        <figure class="phone-pair">
          <img
            src="/images/android-2.webp"
            width="648"
            height="1440"
            alt="CarbonPanel Android server picker using demo data"
            loading="lazy"
          />
          <img
            src="/images/android-1.webp"
            width="648"
            height="1440"
            alt="CarbonPanel Android resource overview using demo data"
            loading="lazy"
          />
          <figcaption>Android screenshots with demo data.</figcaption>
        </figure>
      </section>
    </template>

    <template v-else-if="page.path === '/android/'">
      <section class="shell page-heading android-heading">
        <h1>CarbonPanel for Android</h1>
        <p class="lead">
          Connect to your CarbonPanel servers over HTTPS, view resource metrics,
          and switch between saved servers.
        </p>
        <div class="actions">
          <a class="button primary" :href="release.apk.url"
            >Download APK · {{ release.tag }}</a
          ><a class="button secondary" :href="release.fdroid.url"
            >Get it on F-Droid</a
          >
        </div>
        <p class="small muted">
          Android 8.0 or newer. Requires a running CarbonPanel server.
        </p>
      </section>
      <section
        class="shell android-gallery"
        aria-label="Android application screenshots"
      >
        <figure
          v-for="shot in [
            { n: 2, label: 'Your servers' },
            { n: 1, label: 'Resource metrics' },
            { n: 3, label: 'Storage status' },
            { n: 5, label: 'Read-only files' },
          ]"
          :key="shot.n"
        >
          <img
            :src="`/images/android-${shot.n}.webp`"
            width="648"
            height="1440"
            :alt="`CarbonPanel Android: ${shot.label}, using demo data`"
            :loading="shot.n === 2 ? 'eager' : 'lazy'"
          />
          <figcaption>{{ shot.label }}</figcaption>
        </figure>
      </section>
      <div class="shell gallery-note small muted">
        Actual application captures from the release repository, with fictional
        demo data.
      </div>
      <section class="shell article-layout section-space">
        <aside class="side-note">
          <h2>Server setup</h2>
          <a class="text-link" href="/docs/">Install the panel first</a>
        </aside>
        <article class="prose">
          <h2 id="pairing">Pair from the web panel</h2>
          <ol class="steps">
            <li>
              Sign in to the web panel and open
              <strong>Settings → Account &amp; security → Paired Devices</strong
              >.
            </li>
            <li>
              Re-enter your password and your current TOTP code if two-factor
              authentication is enabled.
            </li>
            <li>
              Select the HTTPS server addresses the phone can reach and generate
              a pairing QR code.
            </li>
            <li>
              In the Android app, choose <strong>Scan pairing code</strong> and
              scan the QR within five minutes. The code is single-use.
            </li>
          </ol>
          <p>
            Passwords and TOTP codes are never included in the QR. The app
            receives a revocable device token. New pairings remain valid until
            revoked by default; existing pairings keep their original expiry.
          </p>
          <h2 id="https">HTTPS and certificate trust</h2>
          <p>
            Android connections require HTTPS, including LAN and VPN addresses.
            For the installer’s self-signed certificate, scan the QR to bind its
            fingerprint to the phone. Manual code entry cannot carry that
            fingerprint and requires a publicly trusted certificate.
          </p>
          <p>
            If you replace the certificate or change the endpoint list, pair the
            phone again. Self-signed certificate pins apply only to the hosts
            identified by the certificate.
          </p>
          <h2 id="lost-phone">Disconnect a device</h2>
          <p>
            Use
            <strong>Settings → Account &amp; security → Active Sessions</strong>
            in the web panel and revoke the device. Removing a server in the
            Android app only forgets its local credentials.
          </p>
          <h2 id="app-lock">Optional app lock</h2>
          <p>
            Enable <strong>Biometric app lock</strong> under
            <strong>App settings → Security</strong>. The device PIN, pattern,
            or password is the fallback. The lock applies to saved servers on
            that phone; home-screen widgets continue to show readings.
          </p>
          <h2 id="downloads">Official downloads</h2>
          <p>
            Download <a :href="release.releaseUrl">{{ release.tag }}</a> from
            GitHub, or use F-Droid. F-Droid publishes updates on its own
            schedule; check its listing for the available version.
          </p>
          <div class="download-verification">
            <p class="eyebrow">{{ release.apk.name }} · SHA-256</p>
            <code>{{ release.apk.sha256 }}</code>
          </div>
          <p>
            Keep the same signing identity when updating. Android may refuse an
            update signed with another key. Review the
            <a :href="release.releaseUrl">official release notes</a> before
            switching download channels.
          </p>
        </article>
      </section>
    </template>

    <template v-else-if="page.path === '/faq/'">
      <section class="shell page-heading">
        <h1>Frequently asked questions</h1>
        <p class="lead">Android pairing, F-Droid updates, and sign-in.</p>
        <p class="small muted">
          <a :href="`${repo}/blob/${release.commit}/docs/faq.md`"
            >FAQ on GitHub</a
          >
        </p>
      </section>
      <section class="shell faq-layout">
        <aside>
          <div class="faq-search" hidden>
            <label for="faq-search">Find an answer</label
            ><input
              id="faq-search"
              data-faq-search
              type="search"
              placeholder="Try “pairing” or “passkey”"
              autocomplete="off"
            />
            <p
              class="small muted"
              data-search-status
              role="status"
              aria-live="polite"
            >
              {{ page.questions?.length }} questions
            </p>
          </div>
          <div class="help-note">
            <p>Help and bug reports</p>
            <a class="text-link" href="/docs/">Read the installation guide</a
            ><a class="text-link" :href="`${repo}/issues`"
              >Search or report an issue</a
            >
          </div>
        </aside>
        <div class="faq-list">
          <details
            v-for="question in page.questions"
            :key="question.id"
            :id="question.id"
            class="faq-item"
          >
            <summary>
              {{ question.question
              }}<span class="expand-icon" aria-hidden="true"></span>
            </summary>
            <div class="prose" v-html="question.answer"></div>
          </details>
        </div>
      </section>
    </template>

    <template v-else-if="page.path.startsWith('/docs/')">
      <section class="shell page-heading docs-heading">
        <p class="eyebrow">Documentation</p>
        <h1>
          {{ page.path === "/docs/" ? "Install CarbonPanel" : page.title }}
        </h1>
        <p class="lead">{{ page.description }}</p>
      </section>
      <div class="shell article-layout docs-layout">
        <aside class="docs-nav">
          <p class="eyebrow">Documentation</p>
          <a
            href="/docs/"
            :aria-current="page.path === '/docs/' ? 'page' : undefined"
            >Installation &amp; setup</a
          ><a
            href="/docs/files/"
            :aria-current="page.path === '/docs/files/' ? 'page' : undefined"
            >File browser</a
          ><a href="/android/">Android &amp; pairing</a
          ><a href="/faq/">Frequently asked questions</a
          ><template v-if="page.path === '/docs/'"
            ><p class="eyebrow on-this-page">On this page</p>
            <a href="#requirements">Requirements</a
            ><a href="#install-release">Install CarbonPanel</a
            ><a href="#first-login">First login</a
            ><a href="#authentication">Authentication</a
            ><a href="#update-behavior">Updates &amp; rollback</a
            ><a href="#configuration">Configuration</a></template
          >
        </aside>
        <article class="prose documentation">
          <template v-if="page.path === '/docs/'"
            ><h2 id="requirements">Requirements</h2>
            <p>
              Use a Debian or Ubuntu server with <code>apt</code>, internet
              access, and root or sudo access. Run the command in your server’s
              terminal; the installer handles dependency setup.
            </p>
            <h2 id="installation-method">Host installation</h2>
            <p>
              Install CarbonPanel directly on the Linux host. Docker support
              manages existing containers; CarbonPanel itself uses the native
              installer.
            </p>
            <h2 id="install-release">Run the installer</h2>
            <p>
              Run the official installer, then choose
              <strong>1 · Install</strong> in its menu. It downloads the current
              server version.
            </p>
            <InstallCommand :command="page.installCommand!" />
            <p>
              If you are already root, omit <code>sudo</code>. The installer
              also provides the <code>carbonpanelctl</code> control command.
            </p>
            <h3>What the installer does</h3>
            <p>
              It installs Python, Git, and build tools through <code>apt</code>;
              installs nginx and Node.js if missing; and installs npm if needed.
              It then builds CarbonPanel, generates an initial password and a
              self-signed HTTPS certificate, and configures a systemd or SysV
              service.
            </p>
            <details class="install-help">
              <summary>If curl is missing or a dependency check fails</summary>
              <p>
                The download command needs <code>curl</code> before the
                installer can start. If your shell reports “curl: command not
                found”, install it with
                <code
                  >sudo apt-get update &amp;&amp; sudo apt-get install -y
                  curl</code
                >, then run the command again. Omit <code>sudo</code> when
                logged in as root.
              </p>
              <p>
                The installer checks for Python 3.11+ and a working Node.js 18+
                with npm. It uses your system’s apt packages and reuses an
                existing Node.js installation. If a version check fails, update
                the runtime and run the installer again.
              </p>
            </details>
            <h2 id="first-login">First login</h2>
            <ol>
              <li>
                Visit <code>https://&lt;server-address&gt;:8787</code>, unless
                you changed <code>APP_PORT</code>. The installer enables HTTPS
                with a self-signed certificate.
              </li>
              <li>
                Read the generated credentials on the server:
                <code>sudo cat /opt/carbonpanel/shared/first-install.txt</code>.
              </li>
              <li>
                Sign in, set a new password, and optionally enable two-factor
                authentication.
              </li>
            </ol>
            <p>
              The managed configuration lives at
              <code>/opt/carbonpanel/shared/backend.env</code>. The installer
              generates production secrets and a random initial password;
              updates preserve existing accounts.
            </p>
            <h2 id="authentication">Sign-in and Android pairing</h2>
            <p>
              The browser uses session cookies, with optional TOTP two-factor
              authentication and passkeys. Passkeys require a stable domain
              hostname and a browser-trusted HTTPS certificate. Accepting a
              self-signed certificate warning does not meet that requirement.
            </p>
            <p>
              Android has a separate
              <a href="/android/#pairing">QR pairing flow</a> with HTTPS and a
              revocable device token. It does not ask for your server password
              on the phone.
            </p>
            <h2 id="update-behavior">Server updates</h2>
            <p>
              Use
              <strong
                >Settings → Server → Updates &amp; service logs → Install
                Update</strong
              >, or run <code>sudo carbonpanelctl update</code>. The panel shows
              progress and reconnects after the service restarts. Failed
              deployment or health checks trigger automatic rollback. Run
              <code>sudo carbonpanelctl rollback</code> for a manual rollback.
            </p>
            <p>
              Server updates follow the installed branch. A normal installation
              uses the repository’s default branch.
            </p>
            <p>Updates keep the previous release available for rollback.</p>
            <h2 id="configuration">Configuration</h2>
            <details>
              <summary>Configuration reference</summary>
              <div v-html="page.html"></div>
            </details>
          </template>
          <div v-if="page.path !== '/docs/'" v-html="page.html"></div>
        </article>
      </div>
    </template>

    <template v-else
      ><section class="shell page-heading not-found">
        <p class="eyebrow">404</p>
        <h1>Page not found</h1>
        <p class="lead">Check the address or use the links below.</p>
        <div class="actions">
          <a class="button primary" href="/">Go to homepage</a
          ><a class="text-link" href="/docs/">Documentation</a>
        </div>
      </section></template
    >
  </main>

  <footer class="site-footer shell">
    <div class="footer-top">
      <a class="brand" href="/"
        ><img
          src="/images/carbonpanel-mark.svg"
          width="30"
          height="32"
          alt=""
        /><span>Carbon<span class="brand-panel">Panel</span></span></a
      >
      <p>Open-source Linux server monitoring and management.</p>
      <div class="footer-links">
        <a :href="repo">Source code</a
        ><a :href="`${repo}/blob/${release.commit}/LICENSE`">MIT license</a
        ><a :href="`${repo}/issues`">Report an issue</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>CarbonPanel · MIT licensed.</span
      ><span><a :href="release.releaseUrl">Release notes</a></span>
    </div>
  </footer>
</template>
