import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const lock = JSON.parse(await readFile("upstream.lock.json", "utf8"));
const manifest = JSON.parse(await readFile("content/manifest.json", "utf8"));
assert.equal(manifest.commit, lock.commit);
assert.equal(manifest.tag, lock.tag);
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
