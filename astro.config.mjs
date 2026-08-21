import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://chiptuner.ajali3.chatgpt.site",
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
