// .prettierrc.mjs
/** @type {import("prettier").Config} */
export default {
  plugins: ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
  // keep in sync with compressHTML in astro.config.mjs
  astroCompressHTML: "html",
  tailwindStylesheet: "./src/styles/global.css",
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
    {
      // Code samples in posts are content: leave them exactly as written.
      files: ["*.md", "*.mdx"],
      options: {
        embeddedLanguageFormatting: "off",
      },
    },
  ],
};
