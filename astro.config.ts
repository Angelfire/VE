import { defineConfig, fontProviders } from "astro/config"

import mdx from "@astrojs/mdx"
import sitemap from "@astrojs/sitemap"

import tailwindcss from "@tailwindcss/vite"

import { codeWindow } from "./src/lib/codeWindow"
import { getPostLastmod } from "./src/lib/postLastmod"

const postLastmod = getPostLastmod()

// https://astro.build/config
export default defineConfig({
  site: "https://velocidadescape.com/",
  integrations: [
    mdx(),
    sitemap({
      // Tell search engines when each post last changed (updatedDate, else pubDate).
      serialize(item) {
        const slug = new URL(item.url).pathname.replace(/^\/|\/$/g, "")
        const lastmod = postLastmod.get(slug)
        if (lastmod) item.lastmod = lastmod.toISOString()
        return item
      },
    }),
  ],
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

  // Inter, downloaded at build time and served from the site itself.
  // Same family as the Open Graph images, so the blog and its previews match.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Inter",
      cssVariable: "--font-inter",
      weights: ["100 900"],
      styles: ["normal", "italic"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
})
