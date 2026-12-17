// Genera las imágenes estáticas del sitio a partir del logo y de la tipografía:
//   public/og/<idioma>.png     vista previa de links (1200×630)
//   public/apple-touch-icon.png ícono para iOS (180×180)
//   public/favicon.svg e .ico   íconos del navegador
// Requiere Firefox e ImageMagick. Uso: node tools/render-images.mjs [--icons-only]
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const logo = readFileSync(join(root, "src/assets/logo.svg"), "utf8");
const previewStyles = new URL("./preview.css", import.meta.url).href;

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

function render(html, output, width, height) {
  const dir = mkdtempSync(join(tmpdir(), "render-images-"));
  try {
    const page = join(dir, "page.html");
    const profile = join(dir, "profile");
    mkdirSync(profile);
    writeFileSync(page, html);
    execFileSync(
      "firefox",
      [
        "--headless",
        "--profile",
        profile,
        `--window-size=${width},${height}`,
        "--screenshot",
        output,
        pathToFileURL(page).href,
      ],
      { stdio: "ignore", timeout: 60_000 },
    );
    console.log(`Generado ${output}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

renderIcons();
if (!process.argv.includes("--icons-only")) {
  mkdirSync(join(root, "public/og"), { recursive: true });
  for (const locale of ["es", "en"]) {
    render(ogPage(locale), join(root, `public/og/${locale}.png`), 1200, 630);
  }
}
