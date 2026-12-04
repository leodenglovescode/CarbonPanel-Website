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
    title: "See what’s happening.",
    text: "Follow CPU, memory, GPU, disk activity, network traffic, and processes with live metrics in your browser.",
    detail: "LIVE MONITORING",
  },
  {
    title: "Take care of the host.",
    text: "Start, stop, and restart supported services. Manage nginx sites, inspect logs, and see which ports are listening.",
    detail: "SERVER MANAGEMENT",
  },
  {
    title: "Look closer at your storage.",
    text: "Inspect disks and read-only Linux software RAID, LVM, and fan status where the kernel exposes them.",
    detail: "DISKS & NAS",
  },
  {
    title: "Keep containers in view.",
    text: "Inspect Docker container status and resource use. Start, stop, or restart existing containers on your host.",
    detail: "DOCKER MONITORING",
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
        <div class="hero-topline">
          <span class="eyebrow">SELF-HOSTED. OPEN SOURCE. LINUX.</span
          ><a :href="release.releaseUrl" class="release-link"
            >Latest release <span>{{ release.tag }}</span></a
          >
        </div>
        <div class="hero-copy">
          <h1>Your server.<br />In <span>clear view.</span></h1>
          <div class="hero-description">
            <p>Know what’s running. <br />See what needs your attention.</p>
            <p class="muted">
              CarbonPanel brings Linux server monitoring and management to your
              browser, with a native Android app for when you’re away.
            </p>
            <div class="actions">
              <a class="button primary" href="/docs/">Get started</a
              ><a class="text-link" :href="repo">Explore the source</a>
            </div>
          </div>
        </div>
        <div class="hero-install">
          <InstallCommand :command="page.installCommand!" />
          <p>
            Run on Debian or Ubuntu, then choose <strong>1 · Install</strong>.
            The installer sets up dependencies and the panel.
            <a href="/docs/">Installation guide</a>
          </p>
        </div>
        <figure class="dashboard-figure">
          <div class="screenshot-header">
            <span>THE WEB PANEL</span><span>YOUR HOST, AT A GLANCE</span>
          </div>
          <a
            href="/images/dashboard-demo-2560.webp"
            aria-label="View full-size CarbonPanel demo dashboard"
            ><img
              class="dashboard-image"
              src="/images/dashboard-demo-1280.webp"
              srcset="
                /images/dashboard-demo-1280.webp 1280w,
                /images/dashboard-demo-2560.webp 2560w
              "
              sizes="(max-width: 1280px) 92vw, 1200px"
              width="2560"
              height="1440"
              alt="CarbonPanel released web interface with fictional metrics, placeholder quick links, and frosted panels over a space background"
              fetchpriority="high"
          /></a>
          <figcaption>
            <span
              >Released web interface with simulated data, placeholder links,
              and a sample space background.</span
            ><span>WEB INTERFACE</span>
          </figcaption>
        </figure>
      </section>
      <div class="principles shell">
        <span>Runs on your Linux host</span><span>Web + native Android</span
        ><a :href="`${repo}/blob/${release.commit}/LICENSE`">MIT licensed</a
        ><span>No subscription</span>
      </div>
      <section
        class="capabilities shell section-space"
        aria-labelledby="capabilities-heading"
      >
        <div class="section-intro">
          <p class="eyebrow">A PRACTICAL VIEW OF YOUR MACHINE</p>
          <h2 id="capabilities-heading">
            Less guessing.<br />More understanding.
          </h2>
          <p class="muted">
            For the Linux server you look after: your homelab, your NAS, or the
            machine running your services.
          </p>
        </div>
        <div class="capability-list">
          <article v-for="item in capabilities" :key="item.title">
            <p class="eyebrow">{{ item.detail }}</p>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </article>
          <p class="capability-note">
            Docker support manages containers on the host. CarbonPanel itself
            uses the <a href="/docs/#installation-method">native installer</a>.
          </p>
        </div>
      </section>
      <section class="android-section">
        <div class="shell android-layout">
          <div class="android-copy">
            <p class="eyebrow">CARBONPANEL FOR ANDROID</p>
            <h2>
              A little further<br />from your desk.<br /><span
                >Still connected.</span
              >
            </h2>
            <p>
              A native companion for your servers. Check readings, switch
              between hosts, and keep monitoring widgets on your home screen.
            </p>
            <p class="muted">
              Pair over HTTPS with a QR code from your web panel. Your password
              stays off the phone.
            </p>
            <a class="button primary" href="/android/">Get the Android app</a>
            <p class="small muted">
              Android 8.0 or newer · GitHub Releases + F-Droid
            </p>
          </div>
          <figure class="phone-pair">
            <img
              src="/images/android-2.webp"
              width="648"
              height="1440"
              alt="CarbonPanel Android server picker with multiple servers and their resource readings"
              loading="lazy"
            /><img
              src="/images/android-1.webp"
              width="648"
              height="1440"
              alt="CarbonPanel native Android overview showing CPU, RAM, network, and disk readings"
              loading="lazy"
            />
            <figcaption>
              Genuine app captures using fictional demo data.
            </figcaption>
          </figure>
        </div>
      </section>
      <section class="details-section shell section-space">
        <div>
          <p class="eyebrow">BUILT FOR EVERYDAY ADMINISTRATION</p>
          <h2>The details<br />are part of the job.</h2>
        </div>
        <div class="detail-columns">
          <article>
            <h3>Files, without edits.</h3>
            <p>
              Browse, search, preview, and download files on web and Android.
              The file browser is read-only and follows the service account’s
              permissions.
            </p>
            <a class="text-link" href="/docs/files/">Read about file access</a>
          </article>
          <article>
            <h3>Your account, your devices.</h3>
            <p>
              Optional TOTP, revocable sessions, and passkeys on trusted HTTPS
              hostnames. Android uses separately revocable device pairings.
            </p>
            <a class="text-link" href="/docs/#authentication"
              >Understand authentication</a
            >
          </article>
          <article>
            <h3>Updates with a way back.</h3>
            <p>
              Install server updates from the panel and follow their progress.
              Failed deployments or health checks trigger automatic rollback.
            </p>
            <a class="text-link" href="/docs/#update-behavior"
              >How updates work</a
            >
          </article>
        </div>
      </section>
      <section class="getting-started shell">
        <div>
          <p class="eyebrow">ON YOUR OWN HARDWARE</p>
          <h2>Put your server<br />in clear view.</h2>
          <p class="muted">
            Debian or Ubuntu · root or sudo access · dependencies handled by the
            installer
          </p>
        </div>
        <div>
          <a class="button primary" href="/docs/"
            >Get started with CarbonPanel</a
          >
          <p class="small muted">
            Native install with nginx and systemd or SysV.
          </p>
        </div>
      </section>
    </template>

    <template v-else-if="page.path === '/android/'">
      <section class="shell page-heading android-heading">
        <p class="eyebrow">THE NATIVE COMPANION</p>
        <h1>Your servers.<br /><span>Within reach.</span></h1>
        <p class="lead">
          CarbonPanel for Android connects to your own panel over HTTPS. Monitor
          your hosts, switch servers, and bring readings to your home screen.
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
            { n: 1, label: 'Live overview' },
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
          <p class="eyebrow">CONNECT YOUR PHONE</p>
          <h2>A QR code.<br />Your own server.</h2>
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
        <p class="eyebrow">FROM THE PROJECT DOCUMENTATION</p>
        <h1>A few useful<br /><span>answers.</span></h1>
        <p class="lead">
          Android pairing, F-Droid updates, passkeys, and the everyday details.
        </p>
        <p class="small muted">
          Sourced directly from the {{ release.tag }} FAQ.
          <a :href="`${repo}/blob/${release.commit}/docs/faq.md`"
            >Read on GitHub</a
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
            <p>Something else?</p>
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
        <p class="eyebrow">CARBONPANEL DOCUMENTATION</p>
        <h1>
          {{ page.path === "/docs/" ? "Start with your server." : page.title }}
        </h1>
        <p class="lead">{{ page.description }}</p>
      </section>
      <div class="shell article-layout docs-layout">
        <aside class="docs-nav">
          <p class="eyebrow">DOCUMENTATION</p>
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
            ><p class="eyebrow on-this-page">ON THIS PAGE</p>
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
            ><h2 id="requirements">Before you install</h2>
            <p>
              Use a Debian or Ubuntu server with <code>apt</code>, internet
              access, and root or sudo access. Run the command in your server’s
              terminal; the installer handles dependency setup.
            </p>
            <h2 id="installation-method">Install on the host</h2>
            <p>
              Install CarbonPanel directly on the Linux host. Docker support
              manages existing containers; CarbonPanel itself uses the native
              installer.
            </p>
            <h2 id="install-release">Install the latest version</h2>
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
            <h2 id="first-login">Open the panel</h2>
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
            <h2 id="authentication">Choose how you sign in</h2>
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
            <h2 id="update-behavior">Understand updates</h2>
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
        <p class="eyebrow">404 · PAGE NOT FOUND</p>
        <h1>No page here.</h1>
        <p class="lead">Head back to the overview or open the documentation.</p>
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
      <p>Know your server.<br />Keep it in your hands.</p>
      <div class="footer-links">
        <a :href="repo">Source code</a
        ><a :href="`${repo}/blob/${release.commit}/LICENSE`">MIT license</a
        ><a :href="`${repo}/issues`">Report an issue</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>Open-source Linux server monitoring &amp; management.</span
      ><span><a :href="release.releaseUrl">Release notes</a></span>
    </div>
  </footer>
</template>
