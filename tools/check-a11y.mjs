// Sirve el sitio generado en dist/ y corre Pa11y sobre todas las páginas del sitemap.
import { preview } from "astro";
import pa11y from "pa11y";
import puppeteer from "puppeteer";
import { SaxesParser } from "saxes";

const host = "127.0.0.1";
const siteOrigin = "https://derivadadx.com";

function previewUrl(location, origin) {
  const url = new URL(location);
  if (url.origin !== siteOrigin) throw new Error(`Unexpected sitemap URL: ${location}`);
  const localUrl = new URL(origin);
  localUrl.pathname = url.pathname;
  localUrl.search = url.search;
  return localUrl;
}

async function readLocations(url, locationPath) {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`Could not load ${url}: HTTP ${response.status}`);

  const locations = [];
  const path = [];
  let text = "";
  const parser = new SaxesParser();
  parser.on("opentag", ({ name }) => {
    path.push(name);
    if (path.join("/") === locationPath) text = "";
  });
  parser.on("text", (value) => {
    if (path.join("/") === locationPath) text += value;
  });
  parser.on("closetag", () => {
    if (path.join("/") === locationPath) locations.push(text.trim());
    path.pop();
  });
  parser.write(await response.text()).close();
  if (locations.length === 0) throw new Error(`No sitemap locations found in ${url}`);
  return locations;
}

const server = await preview({ server: { host, port: 0 } });
try {
  const origin = `http://${host}:${server.port}`;
  const sitemaps = await readLocations(`${origin}/sitemap-index.xml`, "sitemapindex/sitemap/loc");
  const pages = (
    await Promise.all(sitemaps.map((sitemap) => readLocations(previewUrl(sitemap, origin), "urlset/url/loc")))
  )
    .flat()
    .map((page) => previewUrl(page, origin).href);

  const browser = await puppeteer.launch({ args: ["--no-sandbox"] });
  let passed = 0;
  try {
    for (const url of pages) {
      try {
        const context = await browser.createBrowserContext();
        const { issues } = await pa11y(url, {
          browser: context,
          standard: "WCAG2AA",
          runners: ["htmlcs", "axe"],
        }).finally(() => context.close());
        if (issues.length === 0) {
          console.log(`PASS ${url}`);
          passed += 1;
        } else {
          console.error(`FAIL ${url}`);
          for (const { message, selector, code } of issues) {
            console.error(`  ${message}\n  ${selector} (${code})`);
          }
        }
      } catch (error) {
        console.error(`FAIL ${url}`, error);
      }
    }
  } finally {
    await browser.close();
  }
  console.log(`${passed}/${pages.length} pages passed accessibility checks.`);
  if (passed !== pages.length) process.exitCode = 1;
} finally {
  await server.stop();
}
