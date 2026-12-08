// Sirve el sitio generado en dist/ y corre pa11y-ci sobre todas las páginas del sitemap.
import { spawn } from "node:child_process";

const port = 4322;
const origin = `http://localhost:${port}`;

function run(command, args, options = {}) {
  return spawn(command, args, { stdio: "inherit", shell: process.platform === "win32", ...options });
}

async function waitForServer(url, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // El servidor todavía no está escuchando.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`El servidor de preview no respondió en ${url}`);
}

const server = run("npx", ["astro", "preview", "--port", String(port)], { stdio: "ignore" });

let exitCode = 1;
try {
  await waitForServer(`${origin}/sitemap-index.xml`);
  exitCode = await new Promise((resolve) => {
    const pa11y = run("npx", [
      "pa11y-ci",
      "--sitemap",
      `${origin}/sitemap-0.xml`,
      "--sitemap-find",
      "https://derivadadx.com",
      "--sitemap-replace",
      origin,
    ]);
    pa11y.on("exit", (code) => resolve(code ?? 1));
  });
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
} finally {
  server.kill();
}

process.exit(exitCode);
