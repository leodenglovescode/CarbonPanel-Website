import { readFile, writeFile, mkdir } from "node:fs/promises";
import { render } from "../.build/entry-server.js";
import {
  lock,
  installation,
  questions,
  document,
  installCommand,
} from "./content.mjs";

const pages = [
  {
    path: "/",
    title: "CarbonPanel — Linux server monitoring & management",
    description:
      "An open-source, self-hosted Linux server monitoring and management panel. Live metrics, host services, disks, Docker containers, and a native Android companion.",
  },
  {
    path: "/docs/",
    title: "Install CarbonPanel — Getting started",
    description:
      "Install the native panel on Debian or Ubuntu. Requirements, first login, HTTPS, authentication, updates, and rollback.",
    html: installation,
    installCommand,
    source: "README.md",
  },
  {
    path: "/docs/storage/",
    title: "NAS & storage",
    description:
      "Read-only Linux software RAID, LVM, fans, and the boundaries of hardware support.",
    html: await document("docs/NAS.md"),
    source: "docs/NAS.md",
  },
  {
    path: "/docs/files/",
    title: "File browser",
    description:
      "Browse, search, preview, and download files. Read-only access on web and Android.",
    html: await document("docs/file-browser-ux.md"),
    source: "docs/file-browser-ux.md",
  },
  {
    path: "/android/",
    title: "CarbonPanel for Android — Downloads & pairing",
    description:
      "Download the native Android companion from official GitHub releases or F-Droid. Pair over HTTPS with a QR code from your own panel.",
  },
  {
    path: "/faq/",
    title: "CarbonPanel FAQ",
    description:
      "Answers from the CarbonPanel project: Android pairing, F-Droid updates, biometrics, server previews, and passkey sign-in.",
    questions,
  },
  {
    path: "/sources/",
    title: "Content sources — CarbonPanel",
    description: `Content verification, documentation sources, and known discrepancies for CarbonPanel ${lock.tag}.`,
  },
  {
    path: "/404/",
    title: "Page not found — CarbonPanel",
    description: "This CarbonPanel page could not be found.",
  },
];
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
const template = await readFile("dist/index.html", "utf8");
for (const page of pages) {
  const canonical = `https://carbonpanel.org${page.path}`;
  const head = `<title>${escape(page.title)}</title>
    <meta name="description" content="${escape(page.description)}">
    <link rel="canonical" href="${canonical}">
    <meta name="theme-color" content="#173b2b">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="CarbonPanel">
    <meta property="og:title" content="${escape(page.title)}">
    <meta property="og:description" content="${escape(page.description)}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="https://carbonpanel.org/images/dashboard-demo-1280.webp">
    <meta property="og:image:alt" content="CarbonPanel demo interface with fictional data, placeholder links, and frosted panels over a space background">
    <meta property="og:image:width" content="1280">
    <meta property="og:image:height" content="720">
    <meta name="twitter:card" content="summary_large_image">
    ${page.path === "/404/" ? '<meta name="robots" content="noindex">' : ""}`;
  const html = template
    .replace("<!--page-head-->", head)
    .replace("<!--page-body-->", await render(page));
  const path =
    page.path === "/404/" ? "dist/404.html" : `dist${page.path}index.html`;
  await mkdir(path.slice(0, path.lastIndexOf("/")), { recursive: true });
  await writeFile(path, html);
}
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages
    .filter((p) => p.path !== "/404/")
    .map((p) => `<url><loc>https://carbonpanel.org${p.path}</loc></url>`)
    .join("")}</urlset>\n`,
);
await writeFile(
  ".build/pages.json",
  JSON.stringify(pages.map(({ path }) => path)),
);
console.log(
  `Prerendered ${pages.length} complete HTML pages with Vue. No browser Vue runtime.`,
);
