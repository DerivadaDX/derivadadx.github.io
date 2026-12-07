// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://derivadadx.com",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
});
