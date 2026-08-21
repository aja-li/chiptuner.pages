import { defineConfig } from "astro/config";

const site = process.env.SITE_URL ?? "https://chiptuner.pages.dev";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "always",
  i18n: {
    locales: ["en", "ja"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
