<script setup lang="ts">
import release from "../upstream.lock.json";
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
            >{{ release.tag }} <span>release notes</span></a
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
            Debian or Ubuntu · root access · Python 3.11+ · Node.js 18+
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
            The GitHub APK is
            <a :href="release.releaseUrl">{{ release.tag }}</a>. F-Droid builds
            and verifies releases on its own schedule; the listing showed
            <strong>{{ release.fdroid.observedVersion }}</strong> when checked
            on {{ release.verifiedAt }}. Check the listing for its current
            version.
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
          <p class="source-note">
            Verified against
            <a :href="`${repo}/blob/${release.commit}/android/README.md`"
              >Android documentation</a
            >, the pairing implementation, and the settings interface at
            {{ release.tag }}. See <a href="/sources/">content sources</a> for a
            documentation discrepancy.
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
          <p class="source-note">
            Answers are generated from the upstream FAQ, without independently
            maintained copies. The web panel groups Paired Devices under Account
            &amp; security; device revocation is under Active Sessions.
            <a href="/sources/">Verification details</a>.
          </p>
        </div>
      </section>
    </template>

    <template v-else-if="page.path.startsWith('/docs/')">
      <section class="shell page-heading docs-heading">
        <p class="eyebrow">CARBONPANEL DOCUMENTATION · {{ release.tag }}</p>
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
            href="/docs/storage/"
            :aria-current="page.path === '/docs/storage/' ? 'page' : undefined"
            >NAS &amp; storage</a
          ><a
            href="/docs/files/"
            :aria-current="page.path === '/docs/files/' ? 'page' : undefined"
            >File browser</a
          ><a href="/android/">Android &amp; pairing</a
          ><a href="/faq/">Frequently asked questions</a
          ><template v-if="page.path === '/docs/'"
            ><p class="eyebrow on-this-page">ON THIS PAGE</p>
            <a href="#requirements">Requirements</a
            ><a href="#install-release">Install {{ release.tag }}</a
            ><a href="#first-login">First login</a
            ><a href="#authentication">Authentication</a
            ><a href="#update-behavior">Updates &amp; rollback</a
            ><a href="#upstream-reference">Upstream reference</a></template
          ><a class="source-nav" href="/sources/">Content sources</a>
        </aside>
        <article class="prose documentation">
          <template v-if="page.path === '/docs/'"
            ><h2 id="requirements">Before you install</h2>
            <p>
              Use a Debian or Ubuntu host with root access, Python 3.11 or
              newer, and Node.js 18 or newer. The installer uses apt and needs
              internet access to fetch source and dependencies. It configures
              nginx and a systemd or SysV service.
            </p>
            <p>
              No minimum CPU or RAM specification is published in the pinned
              documentation. Hardware readings depend on the host and kernel;
              consult the
              <a href="/docs/storage/">NAS compatibility guide</a> for storage
              limitations.
            </p>
            <h2 id="installation-method">Install on the host</h2>
            <p>
              The native installer is the supported deployment method.
              CarbonPanel manages the machine it runs on. Docker container
              monitoring does not mean that CarbonPanel itself has a supported
              Docker deployment; the repository’s retained Docker snippets are
              legacy helpers.
            </p>
            <h2 id="install-release">Install the verified release</h2>
            <p>
              This command downloads the installer from the verified commit and
              explicitly selects <strong>{{ release.tag }}</strong>.
              <a
                :href="`${repo}/blob/${release.commit}/scripts/install-carbonpanel.sh`"
                >Review the installer</a
              >
              before running it with root privileges.
            </p>
            <div class="command">
              <div class="command-label">
                <span>BASH · PINNED TO {{ release.tag }}</span
                ><button data-copy hidden aria-live="polite">Copy</button>
              </div>
              <pre><code>{{ page.installCommand }}</code></pre>
            </div>
            <p>
              If you are already root, omit <code>sudo</code>. The installer
              also provides the <code>carbonpanelctl</code> control command.
            </p>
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
            <div class="callout">
              <strong>Server updates track a branch by default.</strong>
              <p>
                GitHub releases publish Android artifacts. The server updater
                follows the installed branch, or the repository’s default branch
                for a tag-based install. A plain update after this pinned
                install can therefore include newer, unreleased server work. To
                explicitly select a release, use
                <code>sudo carbonpanelctl update --ref {{ release.tag }}</code
                >.
              </p>
            </div>
            <p>
              Successful updates retain the running release and the previous
              release for rollback.
              <code>sudo carbonpanelctl purge --dry-run</code> previews cleanup;
              <code>sudo carbonpanelctl purge</code> runs it. Shared data,
              configuration, certificates, and database backups are preserved.
            </p>
            <h2 id="upstream-reference">Reference from upstream</h2>
            <p class="source-note">
              The following installation, update, and configuration sections are
              generated directly from the pinned README. Its short install
              command uses the project’s installer endpoint and follows the
              default branch. The command above pins the installer and target
              release.
            </p></template
          >
          <div v-html="page.html"></div>
          <p class="source-note">
            Source:
            <a
              :href="`${repo}/blob/${release.commit}/${page.source || 'README.md'}`"
              >{{ page.source || "README.md" }} at {{ release.tag }}</a
            >. <a href="/sources/">Verification record</a>.
          </p>
        </article>
      </div>
    </template>

    <template v-else-if="page.path === '/sources/'">
      <section class="shell page-heading">
        <p class="eyebrow">CONTENT PROVENANCE</p>
        <h1>Grounded in<br /><span>the source.</span></h1>
        <p class="lead">
          What this website was checked against, and where the documentation
          needs a little context.
        </p>
      </section>
      <section class="shell article-layout">
        <aside class="side-note">
          <p class="eyebrow">VERIFIED RELEASE</p>
          <h2>{{ release.tag }}</h2>
          <p class="small muted">Checked {{ release.verifiedAt }}</p>
          <a class="text-link" :href="release.releaseUrl"
            >Official release notes</a
          >
        </aside>
        <article class="prose">
          <h2 id="release">Release and commit</h2>
          <p>
            Public capability claims are based on
            <a :href="release.releaseUrl">{{ release.tag }}</a>, published
            {{ release.publishedAt.slice(0, 10) }}. The GitHub release API and
            commit API were checked directly.
          </p>
          <p class="commit">
            <a :href="`${repo}/commit/${release.commit}`"
              ><code>{{ release.commit }}</code></a
            >
          </p>
          <p>
            The website does not present later development work as released.
            GitHub release tags publish Android APKs; server code at the same
            commit is the reference for this site. Default server updates can
            follow a newer branch revision.
          </p>
          <h2 id="sources">Sources of truth</h2>
          <ul>
            <li>
              <a :href="`${repo}/blob/${release.commit}/README.md`">README</a>:
              product scope, installation, and configuration.
            </li>
            <li>
              <a
                :href="`${repo}/blob/${release.commit}/scripts/install-carbonpanel.sh`"
                >Installer</a
              >: actual requirements, arguments, HTTPS, credentials, update
              selection, and rollback.
            </li>
            <li>
              <a :href="`${repo}/blob/${release.commit}/docs/faq.md`">FAQ</a>
              and
              <a :href="`${repo}/tree/${release.commit}/docs`">documentation</a
              >: generated reference content.
            </li>
            <li>
              <a
                :href="`${repo}/blob/${release.commit}/backend/app/api/pairing.py`"
                >Pairing implementation</a
              >, authentication code, and the
              <a
                :href="`${repo}/blob/${release.commit}/frontend/src/views/SettingsView.vue`"
                >settings interface</a
              >: authentication and device controls.
            </li>
            <li>
              <a
                :href="`${repo}/blob/${release.commit}/backend/app/api/docker_api.py`"
                >Docker API</a
              >: host container monitoring and actions.
            </li>
            <li>
              <a :href="release.fdroid.url">Live F-Droid listing</a> and
              <a :href="release.releaseUrl">official release assets</a>: Android
              distribution.
            </li>
          </ul>
          <h2 id="discrepancies">Known documentation discrepancies</h2>
          <p>
            The pinned Android README says F-Droid inclusion has not been
            accepted. That statement is stale: the live F-Droid listing is
            published, and the release FAQ describes existing inclusion. The
            listing showed {{ release.fdroid.observedVersion }} when verified,
            so this website does not promise that F-Droid already offers
            {{ release.tag }}.
          </p>
          <p>
            The FAQ refers generally to revoking a phone in web settings; the
            Android README names Active Sessions, while the main README mentions
            Paired Devices. The actual settings interface places
            <strong>Revoke</strong> under
            <strong>Account &amp; security → Active Sessions</strong>. Pairing
            starts under <strong>Paired Devices</strong>.
          </p>
          <h2 id="images">Image provenance</h2>
          <p>
            The web dashboard is a demo capture of the released interface at
            {{ release.tag }}, rendered against isolated fictional fixtures.
            Hostnames, metrics, storage, and all quick links are examples;
            letter icons and reserved .invalid addresses replace third-party
            projects. Frosted panels use the actual interface’s supported
            transparency and background settings. The space wallpaper is an
            original AI-generated sample; the interface is not generated. The
            image includes a visible demo label. Android captures use fictional
            demo data from the release repository and can predate individual
            release changes, including the server picker footer removed in
            v1.8.0.
          </p>
          <h2 id="sync">Repeatable documentation</h2>
          <p>
            Documentation and FAQ content are generated from a commit-pinned
            upstream snapshot. File hashes guard against accidental edits.
            Updating the pin requires a fresh release check, content sync, and
            review of public claims and discrepancies.
          </p>
          <p>
            No minimum memory requirement or universal hardware compatibility is
            asserted where upstream does not publish one.
          </p>
        </article>
      </section>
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
        ><a :href="`${repo}/issues`">Report an issue</a
        ><a href="/sources/">Content sources</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>Open-source Linux server monitoring &amp; management.</span
      ><span
        >Content verified against
        <a :href="release.releaseUrl">{{ release.tag }}</a> ·
        {{ release.commit.slice(0, 7) }}</span
      >
    </div>
  </footer>
</template>
