import assert from "node:assert/strict";

// The owner requested a simple installer command, with fallback documented separately.
export function oneLineInstallCommand(source) {
  const url = "https://downloads.carbonpanel.org/install.sh";
  assert.ok(source.includes(url), "Verify the R2 installer endpoint in the current README");
  return `curl -fsSL ${url} | sudo bash`;
}
