import { execFileSync } from "node:child_process";
import { readFile, writeFile, mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const lock = JSON.parse(await readFile("upstream.lock.json", "utf8"));
const localIndex = process.argv.indexOf("--local");
let repo = localIndex >= 0 ? process.argv[localIndex + 1] : null;
let temporary;
try {
  if (!repo) {
    temporary = await mkdtemp(join(tmpdir(), "carbonpanel-source-"));
    repo = temporary;
    execFileSync("git", ["init", "--quiet", repo]);
    execFileSync("git", [
      "-C",
      repo,
      "fetch",
      "--quiet",
      "--depth=1",
      lock.repository,
      `refs/tags/${lock.tag}`,
    ]);
  }
  const reference = temporary ? "FETCH_HEAD" : lock.tag;
  const commit = execFileSync(
    "git",
    ["-C", repo, "rev-parse", `${reference}^{commit}`],
    { encoding: "utf8" },
  ).trim();
  if (commit !== lock.commit) throw new Error(`Tag commit mismatch: ${commit}`);
  const fromGit = (path) =>
    execFileSync("git", ["-C", repo, "show", `${commit}:${path}`], {
      maxBuffer: 24 * 1024 * 1024,
    });
  const manifest = { tag: lock.tag, commit, files: {}, outputs: {} };
  const hash = (data) => createHash("sha256").update(data).digest("hex");
  await mkdir("content/upstream", { recursive: true });
  await mkdir("public/images", { recursive: true });
  for (const path of [...lock.documents, ...lock.evidence]) {
    const data = fromGit(path);
    manifest.files[path] = hash(data);
    if (lock.documents.includes(path)) {
      const destination = `content/upstream/${path}`;
      await mkdir(join(destination, ".."), { recursive: true });
      await writeFile(destination, data);
      manifest.outputs[destination] = hash(data);
    }
  }
  for (const name of ["carbonpanel-mark.svg", "carbonpanel-logo.svg"]) {
    const path = `assets/branding/${name}`;
    const data = fromGit(path);
    manifest.files[path] = hash(data);
    await writeFile(`public/images/${name}`, data);
    manifest.outputs[`public/images/${name}`] = hash(data);
  }
  for (const number of [1, 2, 3, 4, 5, 6]) {
    const path = `fastlane/metadata/android/en-US/images/phoneScreenshots/${number}.png`;
    const data = fromGit(path);
    manifest.files[path] = hash(data);
    const output = await sharp(data)
      .resize({ width: 648 })
      .webp({ quality: 85 })
      .toBuffer();
    const destination = `public/images/android-${number}.webp`;
    await writeFile(destination, output);
    manifest.outputs[destination] = hash(output);
  }
  // The README links to an external attachment: archive the original and pin its digest.
  const screenshotPath = "content/upstream/dashboard.png";
  let original;
  try {
    original = await readFile(screenshotPath);
  } catch {
    original = execFileSync(
      "curl",
      [
        "-fLsS",
        "--connect-timeout",
        "10",
        "--max-time",
        "45",
        lock.dashboard.url,
      ],
      { maxBuffer: 24 * 1024 * 1024 },
    );
  }
  if (lock.dashboard.sha256 && hash(original) !== lock.dashboard.sha256)
    throw new Error("Dashboard digest mismatch");
  await writeFile(screenshotPath, original);
  manifest.outputs[screenshotPath] = hash(original);
  for (const width of [1280, 2560]) {
    const output = await sharp(original)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 88 })
      .toBuffer();
    const destination = `public/images/dashboard-${width}.webp`;
    await writeFile(destination, output);
    manifest.outputs[destination] = hash(output);
  }
  await writeFile(
    "content/manifest.json",
    JSON.stringify(manifest, null, 2) + "\n",
  );
  console.log(
    `Synced ${lock.tag} at ${commit}; ${Object.keys(manifest.outputs).length} verified outputs.`,
  );
} finally {
  if (temporary) await rm(temporary, { recursive: true, force: true });
}
