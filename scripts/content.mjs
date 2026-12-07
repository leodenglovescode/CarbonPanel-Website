import { readFile } from "node:fs/promises";
import MarkdownIt from "markdown-it";
import { oneLineInstallCommand } from "./installer-command.mjs";
export const lock = JSON.parse(await readFile("upstream.lock.json", "utf8"));
export const repository = lock.repository;

const md = new MarkdownIt({ html: false, linkify: false, typographer: false });
export const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
const defaultHeading = md.renderer.rules.heading_open;
md.renderer.rules.heading_open = (tokens, index, options, env, self) => {
  const text = tokens[index + 1]?.content ?? "";
  tokens[index].attrSet("id", slug(text));
  return defaultHeading
    ? defaultHeading(tokens, index, options, env, self)
    : self.renderToken(tokens, index, options);
};
md.renderer.rules.link_open = (tokens, index, options, env, self) => {
  const href = tokens[index].attrGet("href");
  if (href && !/^(https?:|#)/.test(href)) {
    const path = new URL(
      href,
      `https://upstream.invalid/${env.path}`,
    ).pathname.slice(1);
    const internal = {
      "docs/file-browser-ux.md": "/docs/files/",
      "docs/faq.md": "/faq/",
      "android/README.md": "/android/",
    };
    tokens[index].attrSet(
      "href",
      internal[path] ?? `${repository}/blob/${lock.commit}/${path}`,
    );
  }
  return self.renderToken(tokens, index, options);
};
const source = async (path) => readFile(`content/upstream/${path}`, "utf8");
const readme = await source("README.md");
function section(name) {
  const start = readme.indexOf(`\n## ${name}\n`);
  if (start < 0) throw new Error(`Upstream section missing: ${name}`);
  const end = readme.indexOf("\n## ", start + 1);
  return readme.slice(start + 1, end < 0 ? undefined : end);
}
// The install command follows the separately audited current server README.
// Capability documentation remains release-pinned; download pages track their own latest artifacts.
const installerVerification = JSON.parse(
  await readFile("content/installer-verification.json", "utf8"),
);
export const installCommand = lock.installation.command;
if (
  installCommand !== oneLineInstallCommand(lock.installation.readmeCommand) ||
  installerVerification.readmeCommand !== lock.installation.readmeCommand ||
  installerVerification.installCommand !== installCommand ||
  installerVerification.readmeEndpoint !== lock.installation.url ||
  installerVerification.fallbackEndpoint !== lock.installation.fallbackUrl ||
  installerVerification.sourceCommit !== lock.installation.verifiedCommit ||
  installerVerification.sha256 !== lock.installation.installerSha256
)
  throw new Error("Installer command changed; verify its current upstream source");
export const installation = md.render(
  section("Configuration").replace(/^## Configuration\n/, ""),
  {
    path: "README.md",
  },
);
const faq = await source("docs/faq.md");
export const questions = faq
  .split(/^## /m)
  .slice(1)
  .map((block) => {
    const newline = block.indexOf("\n");
    const question = block.slice(0, newline).trim();
    return {
      question,
      id: slug(question),
      answer: md.render(block.slice(newline).trim(), { path: "docs/faq.md" }),
    };
  });
export async function document(path) {
  const text = (await source(path))
    .replace(/^# .+\n/, "")
    .split(/\n## (?:Guidance used|Verification)\n/)[0];
  return md.render(text, { path });
}
