import { defineConfig } from "astro/config"

import mdx from "@astrojs/mdx"
import sitemap from "@astrojs/sitemap"

import tailwindcss from "@tailwindcss/vite"

import { codeWindow } from "./src/lib/codeWindow"

// https://astro.build/config
export default defineConfig({
  site: "https://velocidadescape.com/",
  integrations: [mdx(), sitemap()],
  // Astro 7 defaults to "jsx", which drops whitespace between inline elements.
  // Keep the v6 behavior so rendered text stays the same.
  compressHTML: true,

  // Prefetch internal links on hover/focus so navigations feel instant.
  prefetch: { prefetchAll: true },

  markdown: {
    shikiConfig: {
      theme: "one-dark-pro",
      wrap: true,
      transformers: [codeWindow],
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
})
