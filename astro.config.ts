import { defineConfig, fontProviders } from "astro/config"

import mdx from "@astrojs/mdx"
import sitemap from "@astrojs/sitemap"

import tailwindcss from "@tailwindcss/vite"

import { codeWindow, readableColors } from "./src/lib/codeWindow"
import { getPostLastmod } from "./src/lib/postLastmod"

const postLastmod = getPostLastmod()

// https://astro.build/config
export default defineConfig({
  site: "https://velocidadescape.com/",
  // Every page is served at a URL ending in "/" (the host 308-redirects the
  // bare form). Keep generated links, like pagination prev/next, matching so
  // crawlers never follow a redirect.
  trailingSlash: "always",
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
      transformers: [codeWindow, readableColors],
    },
  },

  // DM Sans (text and titles) and IBM Plex Mono (dates, tags, code, buttons),
  // downloaded at build time and served from the site itself.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "DM Sans",
      cssVariable: "--font-dm-sans",
      weights: ["100 1000"],
      styles: ["normal", "italic"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["Arial", "ui-sans-serif", "system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "IBM Plex Mono",
      cssVariable: "--font-plex-mono",
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["ui-monospace", "monospace"],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
})
