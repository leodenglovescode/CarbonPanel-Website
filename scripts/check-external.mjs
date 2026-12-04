import { readFile, readdir, stat, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { execFile, execFileSync } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);
const lock = JSON.parse(await readFile("upstream.lock.json", "utf8"));
async function get(url, options = {}) {
  console.log(`Checking ${url}`);
  const args = [
    "-fLsS",
    "--connect-timeout",
    "10",
    "--max-time",
    "45",
    "--retry",
    "1",
  ];
  if (options.method === "HEAD")
    args.push("-I", "-o", "/dev/null", "-w", "%{http_code}");
  args.push(url);
  const { stdout } = await run("curl", args, {
    encoding: "buffer",
    maxBuffer: 16 * 1024 * 1024,
  });
  return {
    status: 200,
    text: async () => stdout.toString(),
    json: async () => JSON.parse(stdout.toString()),
    arrayBuffer: async () => stdout,
  };
}
const latest = await (
  await get(
    `${lock.repository.replace("github.com", "api.github.com/repos")}/releases/latest`,
  )
).json();
assert.equal(
  latest.tag_name,
  lock.tag,
  "New release available: review and update content pin",
);
assert.equal(latest.draft, false);
assert.equal(latest.prerelease, false);
const commit = await (
  await get(
    `${lock.repository.replace("github.com", "api.github.com/repos")}/commits/${lock.tag}`,
  )
).json();
assert.equal(commit.sha, lock.commit);
const asset = latest.assets.find((a) => a.name === lock.apk.name);
assert.equal(asset.browser_download_url, lock.apk.url);
const apk = Buffer.from(await (await get(lock.apk.url)).arrayBuffer());
assert.equal(createHash("sha256").update(apk).digest("hex"), lock.apk.sha256);
const installerUrl = `https://raw.githubusercontent.com/leodenglovescode/CarbonPanel/${lock.commit}/scripts/install-carbonpanel.sh`;
const installer = await (await get(installerUrl)).text();
assert.ok(installer.includes("--ref)") && installer.includes("REQUESTED_REF="));
assert.ok(installer.includes('COMMAND="${1:-}"'));
const manifest = JSON.parse(await readFile("content/manifest.json", "utf8"));
assert.equal(
  createHash("sha256").update(installer).digest("hex"),
  manifest.files["scripts/install-carbonpanel.sh"],
);
execFileSync("bash", ["-n"], { input: installer });
// The public command installs the current server; release auditing remains pinned separately.
const currentInstaller = await (await get(lock.installation.url)).text();
assert.equal(
  createHash("sha256").update(currentInstaller).digest("hex"),
  lock.installation.installerSha256,
  "Current installer changed: review its source and update the verification record",
);
const currentReadme = await (
  await get(
    `https://raw.githubusercontent.com/leodenglovescode/CarbonPanel/${lock.installation.verifiedCommit}/README.md`,
  )
).text();
assert.ok(currentReadme.includes(lock.installation.command));
execFileSync("bash", ["-n"], { input: currentInstaller });
const fdroid = await (await get(lock.fdroid.url)).text();
assert.ok(fdroid.includes("CarbonPanel"));
async function files(path) {
  const result = [];
  for (const name of await readdir(path)) {
    const p = `${path}/${name}`;
    if ((await stat(p)).isDirectory()) result.push(...(await files(p)));
    else if (p.endsWith(".html")) result.push(p);
  }
  return result;
}
const links = new Set();
for (const path of await files("dist"))
  for (const match of (await readFile(path, "utf8")).matchAll(
    /href="(https:[^"]+)"/g,
  ))
    links.add(match[1].replaceAll("&amp;", "&").split("#")[0]);
const results = [];
// Keep requests sequential to avoid rate limiting public source sites.
for (const url of links) {
  if (url.startsWith("https://carbonpanel.org")) continue;
  try {
    const response = await get(url, { method: "HEAD" });
    results.push({ url, status: response.status });
  } catch (error) {
    // Some documentation hosts reject HEAD while allowing a normal page request.
    try {
      const response = await get(url);
      results.push({ url, status: response.status, method: "GET" });
    } catch (retryError) {
      results.push({ url, error: retryError.message });
    }
  }
}
const report = {
  checkedAt: new Date().toISOString(),
  tag: lock.tag,
  commit: lock.commit,
  apkSha256: lock.apk.sha256,
  installerSha256: manifest.files["scripts/install-carbonpanel.sh"],
  fdroidVersion: fdroid.match(/<b>Version ([^<]+)/)?.[1],
  links: results,
};
await writeFile(
  "content/external-verification.json",
  JSON.stringify(report, null, 2) + "\n",
);
console.log(JSON.stringify(report, null, 2));
if (results.some((r) => r.error)) process.exitCode = 1;
