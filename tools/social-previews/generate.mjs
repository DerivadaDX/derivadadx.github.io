import { readFile } from "node:fs/promises";
import { join, parse } from "node:path";
import puppeteer from "puppeteer";
import repositories from "./repositories.json" with { type: "json" };

const VIEWPORT = { width: 1280, height: 640 };
const TEMPLATE_URL = new URL("./template.html", import.meta.url);
const OUTPUT_DIRECTORY = join(import.meta.dirname, "output");

async function renderPreview(page, project) {
  const illustrationPath = join(import.meta.dirname, "illustrations", project.illustration);
  const illustration = await readFile(illustrationPath, "utf8");
  await page.goto(TEMPLATE_URL.href);
  await page.evaluate(
    async ({ title, description, illustration }) => {
      document.querySelector("h1").textContent = title;
      document.querySelector("p").textContent = description;
      document.querySelector(".illustration").innerHTML = illustration;
      await document.querySelector("footer img").decode();
      await document.fonts.ready;
    },
    { ...project, illustration },
  );

  const filename = parse(project.illustration).name + ".png";
  const outputPath = join(OUTPUT_DIRECTORY, filename);
  await page.screenshot({ path: outputPath });
  console.log(`Generado ${outputPath}`);
}

async function main() {
  const browser = await puppeteer.launch();
  try {
    const page = await browser.newPage();
    await page.setViewport(VIEWPORT);
    for (const project of Object.values(repositories)) {
      await renderPreview(page, project);
    }
  } finally {
    await browser.close();
  }
}

await main();
