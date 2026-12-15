import { defineConfig } from "astro/config";

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import pagefind from "astro-pagefind";
import tailwindcss from "@tailwindcss/vite";
import { unified } from "@astrojs/markdown-remark";

// https://astro.build/config
export default defineConfig({
  site: "https://bartoszlenar.github.io",
  base: "/astro-milidev/",
  // keep in sync with astroCompressHTML in .prettierrc.mjs
  compressHTML: true,
  integrations: [sitemap(), mdx(), pagefind()],
  markdown: {
    processor: unified(),
    shikiConfig: {
      theme: "css-variables",
    },
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // mirrors the browser floor in CHANGELOG.md ("Supported browsers")
      cssTarget: [
        "chrome111",
        "edge111",
        "firefox128",
        "safari16.4",
        "ios16.4",
      ],
    },
  },
});
