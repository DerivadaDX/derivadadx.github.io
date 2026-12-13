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
const fontsUrl = pathToFileURL(join(root, "public/fonts")).href;

const descriptions = {
  es: "Desarrollador de software e investigador en formación. Trabajo con algoritmos genéticos aplicados a problemas de división justa.",
  en: "Software developer and researcher in training. I work with genetic algorithms applied to fair division problems.",
};

const baseStyles = `
  @font-face { font-family: "NCM"; src: url("${fontsUrl}/newcm10-book.woff2"); font-weight: 400; }
  @font-face { font-family: "NCM"; src: url("${fontsUrl}/newcm10-bold.woff2"); font-weight: 700; }
  html, body { margin: 0; width: 100%; height: 100%; }
  body {
    background-color: #111317;
    background-image: linear-gradient(rgb(255 255 255 / 6%) 1px, transparent 1px),
      linear-gradient(90deg, rgb(255 255 255 / 6%) 1px, transparent 1px);
    color: #e9e7e2;
    font-family: "NCM", serif;
  }
`;

function ogPage(locale) {
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><style>${baseStyles}
    body { background-size: 42px 42px; display: grid; place-items: center; }
    .card { box-sizing: border-box; width: 1040px; height: 470px; padding: 56px 64px; display: flex; gap: 56px;
      align-items: center; background: #1b1e24; border: 2px solid #2b3039; border-top: 6px solid #8c2635;
      border-radius: 28px; box-shadow: 0 16px 48px rgb(0 0 0 / 35%); }
    .card svg { width: 260px; height: 260px; flex: none; }
    h1 { margin: 0 0 20px; font-size: 76px; line-height: 1; }
    p { margin: 0; font-size: 36px; line-height: 1.35; color: #d9d6cf; }
    .url { margin-top: 28px; font-size: 30px; color: #eba3ae; }
  </style></head><body><div class="card">${logo}<div><h1>DerivadaDX</h1><p>${descriptions[locale]}</p>
  <p class="url">derivadadx.com${locale === "es" ? "" : "/en/"}</p></div></div></body></html>`;
}

function renderIcons() {
  const touchIcon = join(root, "public/apple-touch-icon.png");
  const page = `<!doctype html><html><head><meta charset="utf-8"><style>
    body { margin: 0; }
    svg { display: block; width: 100%; }
  </style></head><body>${logo}</body></html>`;
  render(page, touchIcon, 180, 180);
  execFileSync("magick", [touchIcon, "-resize", "32x32", join(root, "public/favicon.ico")]);
  writeFileSync(join(root, "public/favicon.svg"), logo);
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
