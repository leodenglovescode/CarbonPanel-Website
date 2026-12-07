import { readFile, stat, readdir } from "node:fs/promises";
import assert from "node:assert/strict";
const pages = JSON.parse(await readFile(".build/pages.json", "utf8"));
const fileFor = (path) =>
  path === "/404/" ? "dist/404.html" : `dist${path}index.html`;
const html = new Map(
  await Promise.all(
    pages.map(async (path) => [path, await readFile(fileFor(path), "utf8")]),
  ),
);
let checks = 0;
const redirects = await readFile("dist/_redirects", "utf8");
assert.ok(redirects.includes("/install.sh https://raw.githubusercontent.com/leodenglovescode/CarbonPanel/master/scripts/install-carbonpanel.sh 302"), "Installer URL must redirect to the official current script");
for (const retired of ["/sources/", "/docs/storage/"]) {
  assert.ok(
    !html.has(retired),
    `Retired internal documentation is still published: ${retired}`,
  );
  assert.ok(redirects.includes(`${retired} /docs/ 301`));
}
const { installation, downloads } = JSON.parse(await readFile("upstream.lock.json", "utf8"));
const unescape = (s) => s.replace(/&quot;/g, '\"').replace(/&#39;/g, "'")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
for (const path of ["/", "/docs/"]) {
  const command = html.get(path).match(/<pre><code>([\s\S]*?)<\/code><\/pre>/)?.[1];
  assert.equal(unescape(command ?? "").trim(), installation.command,
    `${path}: complete official install command must render without JavaScript`);
}
assert.ok(html.get("/android/").includes(`href="${downloads.android.url}"`));
assert.ok(html.get("/docs/").includes(`href="${downloads.server.url}"`));
assert.ok(
  !html.get("/docs/").includes("--ref"),
  "Primary installation must not pin an old release",
);
for (const [path, text] of html) {
  assert.equal(
    (text.match(/<h1[ >]/g) || []).length,
    1,
    `${path}: exactly one h1`,
  );
  assert.ok(text.includes('rel="canonical"'), `${path}: canonical`);
  assert.ok(!text.includes("<!--page-body-->"), `${path}: prerendered`);
  const ids = [...text.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, `${path}: duplicate IDs`);
  for (const match of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const url = new URL(href, `https://carbonpanel.org${path}`);
    if (url.pathname.endsWith("/")) {
      assert.ok(html.has(url.pathname), `${path}: missing page ${href}`);
      if (url.hash)
        assert.ok(
          html
            .get(url.pathname)
            .includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),
          `${path}: missing anchor ${href}`,
        );
    } else {
      assert.ok(
        (await stat(`dist${url.pathname}`)).isFile(),
        `${path}: missing asset ${href}`,
      );
    }
    checks++;
  }
  for (const image of text.matchAll(/<img\b[^>]*>/g))
    assert.ok(/\balt="[^"]*"/.test(image[0]), `${path}: image lacks alt`);
}
const assets = await readdir("dist/assets");
let jsBytes = 0;
for (const name of assets.filter((n) => n.endsWith(".js")))
  jsBytes += (await stat(`dist/assets/${name}`)).size;
assert.ok(jsBytes < 15000, `Client JavaScript budget exceeded: ${jsBytes}`);
console.log(
  `Checked ${pages.length} pages, ${checks} local links/assets/anchors; client JS ${(jsBytes / 1024).toFixed(1)} KiB.`,
);
