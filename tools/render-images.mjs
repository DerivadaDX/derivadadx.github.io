import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const logo = readFileSync(join(root, "src/assets/logo.svg"), "utf8");
const previewStyles = new URL("./preview.css", import.meta.url).href;
const OG_VIEWPORT = { width: 1200, height: 630 };
const OG_DIRECTORY = join(root, "public/og");

const descriptions = {
  es: "Desarrollador de software e investigador en formación. Trabajo con algoritmos genéticos aplicados a problemas de división justa.",
  en: "Software developer and researcher in training. I work with genetic algorithms applied to fair division problems.",
};

function ogPage(locale) {
  const html = `<!doctype html><html lang="${locale}"><head><meta charset="utf-8">
    <link rel="stylesheet" href="${previewStyles}"><style>
    body { background-size: 42px 42px; }
    .card { width: 1040px; height: 470px; padding: 56px 64px; display: flex; gap: 56px; align-items: center; }
    .card svg { width: 260px; height: 260px; flex: none; }
    h1 { margin: 0 0 20px; font-size: 76px; line-height: 1; }
    p { line-height: 1.35; }
    .url { margin-top: 28px; font-size: 30px; color: var(--accent); }
  </style></head><body><div class="card">${logo}<div><h1>DerivadaDX</h1><p>${descriptions[locale]}</p>
  <p class="url">derivadadx.com${locale === "es" ? "" : "/en/"}</p></div></div></body></html>`;
  return html;
}

function renderIcons() {
  const touchIcon = join(root, "public/apple-touch-icon.png");
  const favicon = join(root, "public/favicon.svg");
  writeFileSync(favicon, logo);
  execFileSync("magick", ["-background", "none", favicon, "-resize", "180x180", touchIcon]);
  execFileSync("magick", [touchIcon, "-resize", "32x32", join(root, "public/favicon.ico")]);
}

async function renderOgImage(page, locale) {
  const html = ogPage(locale);
  const outputPath = join(OG_DIRECTORY, `${locale}.png`);
  const directory = mkdtempSync(join(tmpdir(), "render-images-"));
  try {
    const htmlPath = join(directory, "page.html");
    writeFileSync(htmlPath, html);
    await page.goto(pathToFileURL(htmlPath).href);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: outputPath });
    console.log(`Generado ${outputPath}`);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

async function renderOgImages() {
  const { default: puppeteer } = await import("puppeteer");
  mkdirSync(OG_DIRECTORY, { recursive: true });
  const browser = await puppeteer.launch();
  try {
    const page = await browser.newPage();
    await page.setViewport(OG_VIEWPORT);
    for (const locale of Object.keys(descriptions)) {
      await renderOgImage(page, locale);
    }
  } finally {
    await browser.close();
  }
}

async function main() {
  renderIcons();
  if (!process.argv.includes("--icons-only")) await renderOgImages();
}

await main();
