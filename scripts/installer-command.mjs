import assert from "node:assert/strict";

// Preserve the audited README bootstrap while presenting one copyable line.
export function oneLineInstallCommand(source) {
  const lines = source.trim().split("\n").map((line) => line.trim());
  assert.equal(lines.length, 3, "README bootstrap changed: review its single-line presentation");
  assert.ok(lines[0].endsWith("||") && lines[2].startsWith('[ -n "$carbonpanel_installer" ]'));
  return `${lines[0]} ${lines[1]}; ${lines[2]}`.replaceAll("carbonpanel_installer", "script");
}
