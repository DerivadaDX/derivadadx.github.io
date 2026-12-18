// @ts-check
import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { getExternalLinkAttributes } from "./src/links.mjs";

const site = new URL("https://derivadadx.com");

export default defineConfig({
  site: site.href,
  markdown: {
    processor: satteri({
      hastPlugins: [
        {
          name: "external-links",
          element: {
            filter: ["a"],
            visit(node, ctx) {
              const href = node.properties?.href;
              if (typeof href !== "string") return;
              for (const [key, value] of Object.entries(getExternalLinkAttributes(href, site))) {
                ctx.setProperty(node, key, value);
              }
            },
          },
        },
      ],
    }),
  },
  trailingSlash: "always",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith("/404/"),
      i18n: {
        defaultLocale: "es",
        locales: { es: "es", en: "en" },
      },
    }),
  ],
});
