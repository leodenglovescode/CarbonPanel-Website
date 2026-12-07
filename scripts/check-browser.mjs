import { chromium } from "playwright";
import assert from "node:assert/strict";
import { writeFile, mkdir, readFile } from "node:fs/promises";
const { installation } = JSON.parse(
  await readFile("upstream.lock.json", "utf8"),
);
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox"],
});
const base = process.env.PREVIEW_URL || "http://127.0.0.1:4173";
const routes = ["/", "/docs/", "/docs/files/", "/android/", "/faq/"];
await mkdir(".build/qa", { recursive: true });
const failures = [];
const results = [];
for (const width of [1440, 768, 390, 320]) {
  const context = await browser.newContext({
    viewport: { width, height: 960 },
    colorScheme: "light",
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => failures.push(error.message));
  page.on("response", (r) => {
    if (r.url().startsWith(base) && r.status() >= 400)
      failures.push(`${r.status()} ${r.url()}`);
  });
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    );
    if (overflow) failures.push(`Overflow at ${width}px ${route}`);
    const broken = await page
      .locator("img")
      .evaluateAll((images) =>
        images.filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src),
      );
    failures.push(...broken.map((src) => `Broken image ${src}`));
    assert.equal(await page.locator("h1").count(), 1);
    results.push({ route, width, overflow });
  }
  await page.goto(base);
  if (width === 1440 || width === 390) {
    await page.screenshot({
      animations: "disabled",
      path: `.build/qa/carbonpanel-${width}-light.png`,
      fullPage: true,
    });
    await page.getByRole("button", { name: "Switch to dark theme" }).click();
    await page.screenshot({
      animations: "disabled",
      path: `.build/qa/carbonpanel-${width}-dark.png`,
      fullPage: true,
    });
    await page.reload();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  }
  if (width === 390) {
    const menu = page.getByRole("button", { name: "Toggle navigation" });
    await menu.click();
    await page.keyboard.press("Escape");
    assert.equal(await menu.getAttribute("aria-expanded"), "false");
    await menu.click();
    assert.equal(await menu.getAttribute("aria-expanded"), "true");
    await page
      .locator("#navigation")
      .getByRole("link", { name: "Documentation", exact: true })
      .click();
    await page.waitForURL("**/docs/");
    await page.screenshot({
      path: ".build/qa/carbonpanel-docs-mobile.png",
      fullPage: true,
    });
  }
  await page.goto(base + "/faq/");
  await page.getByLabel("Find an answer").fill("passkey");
  assert.equal(await page.locator(".faq-item:visible").count(), 2);
  await page.locator(".faq-item:visible summary").first().click();
  assert.equal(
    await page.locator(".faq-item:visible").first().getAttribute("open"),
    "",
  );
  await page.getByLabel("Find an answer").fill("xyznotfound");
  assert.equal(await page.locator(".faq-item:visible").count(), 0);
  assert.ok(
    (await page.locator("[data-search-status]").textContent()).includes(
      "No matching",
    ),
  );
  await context.close();
}
const context = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 390, height: 844 },
});
const page = await context.newPage();
await page.goto(base + "/");
assert.equal(await page.getByRole("link", { name: "Get started", exact: true }).getAttribute("href"), "/docs/");
assert.equal(await page.getByRole("link", { name: "Download Android app", exact: true }).getAttribute("href"), "https://downloads.carbonpanel.org/index.html");
assert.equal(
  (await page.locator(".home-install code").textContent()).trim(),
  installation.command,
);
await page.goto(base + "/faq/");
assert.equal(await page.locator(".faq-item").count(), 7);
await page.locator(".faq-item summary").first().focus();
await page.keyboard.press("Enter");
assert.equal(await page.locator(".faq-item").first().getAttribute("open"), "");
await page.goto(base + "/docs/");
assert.equal(await page.locator("#navigation").isVisible(), true);
assert.ok(
  (await page.locator("h1").textContent()).includes("Install CarbonPanel"),
);
assert.ok(
  (await page.locator(".command code").textContent()).trim() === installation.command,
);
assert.equal(
  await page.getByRole("link", { name: "Server installer and source" }).getAttribute("href"),
  "https://downloads.carbonpanel.org/panel/index.html",
);
await page.goto(base + "/android/");
assert.equal(
  await page.getByRole("link", { name: "Download APK", exact: true }).getAttribute("href"),
  "https://downloads.carbonpanel.org/index.html",
);
assert.equal(
  await page.getByRole("link", { name: "GitHub Releases", exact: true }).first().getAttribute("href"),
  "https://github.com/leodenglovescode/CarbonPanel/releases/latest",
);
await context.close();
const clipboardContext = await browser.newContext({
  permissions: ["clipboard-read", "clipboard-write"],
});
const clipboardPage = await clipboardContext.newPage();
for (const route of ["/", "/docs/"]) {
  await clipboardPage.goto(base + route);
  assert.equal(
    (await clipboardPage.locator(".command code").textContent()).trim(),
    installation.command,
  );
  await clipboardPage
    .getByRole("button", { name: "Copy", exact: true })
    .click();
  assert.equal(
    await clipboardPage.evaluate(() => navigator.clipboard.readText()),
    installation.command,
  );
}
await clipboardContext.close();
await browser.close();
const report = {
  baseUrl: base,
  checkedAt: new Date().toISOString(),
  viewports: [1440, 768, 390, 320],
  pageChecks: results.length,
  checks: [
    "homepage and guide use the same installer command; both copy buttons work",
    "homepage installer command is available without JavaScript",
    "image loading",
    "no horizontal overflow",
    "single h1",
    "theme persistence",
    "mobile navigation and Escape key",
    "mobile navigation without JavaScript",
    "FAQ search and empty state",
    "native disclosures without JavaScript",
    "prerendered docs and downloads without JavaScript",
  ],
  failures,
};
await writeFile(
  "content/browser-verification.json",
  JSON.stringify(report, null, 2) + "\n",
);
console.log(JSON.stringify(report, null, 2));
assert.equal(failures.length, 0);
