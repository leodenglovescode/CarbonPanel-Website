import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { resolve, join, extname } from "node:path";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";

// Supply a build of the pinned release in a disposable directory. No real backend is used.
const index = process.argv.indexOf("--frontend-dist");
assert.ok(
  index >= 0 && process.argv[index + 1],
  "Pass --frontend-dist /path/to/pinned/frontend/dist",
);
const root = resolve(process.argv[index + 1]);
const lock = JSON.parse(await readFile("upstream.lock.json", "utf8"));
const background = await readFile("assets/demo/space-background.png");
const ts = 1796089200;
const history = Array.from({ length: 90 }, (_, i) => ({
  ts: ts - (89 - i) * 2,
  cpu:
    Math.round((20 + 6 * Math.sin(i * 0.18) + 3 * Math.cos(i * 0.47)) * 10) /
    10,
  mem: 42 + Math.sin(i * 0.04),
  gpu: 12 + Math.sin(i * 0.1) * 3,
}));
const snapshot = {
  type: "metrics",
  ts,
  cpu: {
    aggregate: 18.4,
    per_core: [12, 22, 18, 16, 28, 15, 20, 16],
    load_avg: [0.82, 0.68, 0.54],
    frequency_mhz: 3200,
    cpu_name: "Example 8-core CPU",
    temps: [
      {
        sensor: "demo",
        label: "CPU package",
        temp_c: 46,
        high_c: 85,
        critical_c: 95,
      },
    ],
  },
  memory: {
    total_mb: 32768,
    used_mb: 13762.56,
    free_mb: 19005.44,
    percent: 42,
    swap_total_mb: 4096,
    swap_used_mb: 0,
  },
  gpu: {
    available: true,
    devices: [
      {
        index: 0,
        name: "Example GPU",
        utilization_percent: 12,
        memory_used_mb: 512,
        memory_total_mb: 4096,
        temperature_c: 38,
        power_draw_w: 24,
      },
    ],
  },
  disks: [
    {
      device: "/dev/vda1",
      mountpoint: "/",
      usage_percent: 32,
      used_gb: 160,
      total_gb: 500,
      read_mb_s: 4.8,
      write_mb_s: 1.2,
    },
    {
      device: "/dev/vdb1",
      mountpoint: "/srv/example",
      usage_percent: 40,
      used_gb: 400,
      total_gb: 1000,
      read_mb_s: 12.4,
      write_mb_s: 3.6,
    },
  ],
  network: [
    {
      interface: "eth0",
      rx_mb_s: 2.4,
      tx_mb_s: 0.8,
      rx_total_mb: 184320,
      tx_total_mb: 61440,
    },
  ],
  processes: [],
  system: {
    hostname: "demo-server",
    uptime_seconds: 1053720,
    boot_time_ts: ts - 1053720,
    docker_installed: true,
  },
};
const positions = {
  bookmarks: [0, 0, 12, 4],
  cpu: [0, 4, 3, 6],
  ram: [3, 4, 3, 6],
  gpu: [6, 4, 3, 6],
  disk: [9, 4, 3, 6],
  network: [0, 10, 4, 5],
  cpuTemp: [4, 10, 4, 5],
  bandwidth: [8, 10, 4, 5],
  history: [0, 15, 8, 7],
  system: [8, 15, 4, 7],
};
const layout = {
  autoPlacement: false,
  hiddenWidgets: ["siteTraffic", "processes"],
  ...Object.fromEntries(
    Object.entries(positions).map(([id, [col, row, w, h]]) => [
      id,
      { col, row, w, h },
    ]),
  ),
};
const bgConfig = {
  type: "image",
  gradientAngle: 135,
  gradientStart: "#345c65",
  gradientEnd: "#18352f",
  blur: 0,
  brightness: 100,
  overlay: 0,
  version: 1,
};
const backgroundSettings = {
  targets: Object.fromEntries(
    ["app", "login", "android-app"].map((k) => [k, bgConfig]),
  ),
  surfaceTransparency: 28,
  configured: true,
  sourceVersion: 1,
};
const mime = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".html": "text/html",
};
const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, "http://localhost").pathname;
    const file = resolve(root, "." + pathname);
    if (!file.startsWith(root + "/") && file !== root) {
      response.writeHead(403).end();
      return;
    }
    let source = file;
    try {
      if (!(await stat(source)).isFile()) source = join(root, "index.html");
    } catch {
      source = join(root, "index.html");
    }
    response
      .writeHead(200, {
        "Content-Type": mime[extname(source)] || "application/octet-stream",
      })
      .end(await readFile(source));
  } catch {
    response.writeHead(500).end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage({
  viewport: { width: 1600, height: 900 },
  deviceScaleFactor: 1.6,
  colorScheme: "dark",
});
const unhandled = [];
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
try {
  await page.addInitScript(() => {
    localStorage.setItem("cp_theme", "dark");
    localStorage.setItem(
      "cp_style_settings",
      JSON.stringify({
        bg: "#0b1324",
        bgCard: "#1b2940",
        border: "#4b5d77",
        fg: "#edf5f4",
        fgMuted: "#c0cecd",
        fgDim: "#a2b6b6",
        accent: "#7be8b1",
        animationLevel: "none",
      }),
    );
  });
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) {
      unhandled.push("external:" + url.hostname);
      await route.abort();
      return;
    }
    const path = url.pathname.replace("/api/v1", "");
    if (path === "/settings/background-image/app") {
      await route.fulfill({ contentType: "image/png", body: background });
      return;
    }
    if (path === "/demo-icon.svg") {
      const label = url.searchParams.get("label");
      assert.match(label, /^[A-F]$/);
      await route.fulfill({
        contentType: "image/svg+xml",
        body: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="12" fill="#325662"/><text x="32" y="43" text-anchor="middle" font-family="monospace" font-size="32" fill="#c5ead8">${label}</text></svg>`,
      });
      return;
    }
    if (!url.pathname.startsWith("/api/")) {
      await route.continue();
      return;
    }
    let data;
    if (path === "/auth/me")
      data = {
        id: "demo-user",
        username: "demo",
        totp_enabled: false,
        onboarding_completed: true,
      };
    else if (path === "/settings/background-image/config")
      data = backgroundSettings;
    else if (path === "/settings/preferences") data = { prefs: {} };
    else if (path === "/system/version")
      data = {
        current_version: lock.tag,
        latest_version: lock.tag,
        update_available: false,
      };
    else if (path === "/dashboard/layout") data = { layout };
    else if (path === "/metrics/history") data = history;
    else if (path === "/bookmarks")
      data = ["A", "B", "C", "D", "E", "F"].map((label, i) => ({
        id: `demo-${label}`,
        title: `Example ${label}`,
        url: `https://example.invalid/${label.toLowerCase()}`,
        icon_url: `${origin}/demo-icon.svg?label=${label}`,
        sort_order: i,
      }));
    else if (path === "/sites") data = [];
    else {
      unhandled.push(path);
      data = {};
    }
    await route.fulfill({ json: data });
  });
  await page.routeWebSocket("**/ws", (socket) => {
    socket.onMessage((message) => {
      if (JSON.parse(String(message)).type === "set_interval") {
        for (let i = 0; i < 60; i++)
          socket.send(
            JSON.stringify({
              ...snapshot,
              ts: ts - 60 + i,
              cpu: { ...snapshot.cpu, aggregate: history[i + 30].cpu },
            }),
          );
        socket.send(JSON.stringify(snapshot));
      }
    });
  });
  await page.goto(origin, { waitUntil: "networkidle" });
  await page.getByText("demo-server", { exact: true }).first().waitFor();
  await page.getByText("Example F", { exact: true }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  assert.deepEqual(
    unhandled,
    [],
    "Unexpected API or external request; capture must be fully isolated",
  );
  assert.deepEqual(errors, []);
  assert.equal(await page.locator(".app-bg-layer").count(), 1);
  assert.equal(await page.locator(".bm-link").count(), 6);
  assert.ok(
    (
      await page
        .locator(".bm-link")
        .evaluateAll((links) => links.map((a) => a.href))
    ).every((href) => href.startsWith("https://example.invalid/")),
  );
  // An explicit capture annotation travels with the image when shared separately.
  await page.evaluate(() => {
    const label = document.createElement("div");
    label.textContent = "DEMO · FICTIONAL DATA";
    Object.assign(label.style, {
      position: "fixed",
      right: "20px",
      bottom: "12px",
      zIndex: "9999",
      background: "#12262de8",
      color: "#c6e7d8",
      border: "1px solid #78968b",
      borderRadius: "4px",
      padding: "7px 10px",
      font: "11px monospace",
      letterSpacing: ".06em",
    });
    document.body.append(label);
  });
  await mkdir("assets/demo", { recursive: true });
  const output = "assets/demo/dashboard.png";
  await page.screenshot({ path: output, animations: "disabled" });
  const image = await readFile(output);
  const sourceDigest = createHash("sha256")
    .update(await readFile(join(root, "index.html")))
    .digest("hex");
  await writeFile(
    "assets/demo/capture.json",
    JSON.stringify(
      {
        release: lock.tag,
        commit: lock.commit,
        kind: "released-web-ui-with-fictional-fixtures",
        viewport: { width: 1600, height: 900, deviceScaleFactor: 1.6 },
        output,
        sha256: createHash("sha256").update(image).digest("hex"),
        frontendIndexSha256: sourceDigest,
        background: "space-background.png",
        notes:
          "Actual released interface, supported custom background and surface-transparency settings, fictional metrics and storage, reserved .invalid placeholder links and original letter icons. A DEMO annotation is added to the capture. No real backend, credentials, host data, or third-party logos used.",
      },
      null,
      2,
    ) + "\n",
  );
  console.log(`Captured isolated ${lock.tag} demo at ${output}`);
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
}
