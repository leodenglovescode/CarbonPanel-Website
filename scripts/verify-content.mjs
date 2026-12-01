import { readFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const lock = JSON.parse(await readFile("upstream.lock.json", "utf8"));
const manifest = JSON.parse(await readFile("content/manifest.json", "utf8"));
assert.equal(manifest.commit, lock.commit);
assert.equal(manifest.tag, lock.tag);
const capture = JSON.parse(await readFile("assets/demo/capture.json", "utf8"));
assert.equal(capture.commit, lock.commit);
assert.equal(capture.sha256, lock.dashboard.sha256);
assert.equal(lock.dashboard.source, "assets/demo/dashboard.png");
for (const retired of [
  "content/upstream/dashboard.png",
  "public/images/dashboard-1280.webp",
  "public/images/dashboard-2560.webp",
]) {
  await assert.rejects(
    stat(retired),
    { code: "ENOENT" },
    "Retired real-host screenshot must not be restored",
  );
}
assert.ok(
  !(await readFile("content/upstream/README.md", "utf8")).includes(
    "github.com/user-attachments",
  ),
  "README import must omit retired screenshot attachments",
);
for (const [path, digest] of Object.entries(manifest.outputs)) {
  assert.equal(
    createHash("sha256")
      .update(await readFile(path))
      .digest("hex"),
    digest,
    `${path} changed: regenerate from the pinned release`,
  );
}
for (const path of [...lock.documents, ...lock.evidence])
  assert.ok(manifest.files[path], `Missing evidence: ${path}`);
console.log(
  `Content and assets match ${lock.tag} (${lock.commit.slice(0, 7)}).`,
);
