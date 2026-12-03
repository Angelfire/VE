// Last-modified date of every post, keyed by its slug, for the sitemap.
// astro.config.ts runs before content collections exist, so this reads the
// frontmatter straight from the files. Only the simple `key: "value"` lines
// the posts use are parsed; the content schema still validates them.

import { readFileSync, readdirSync } from "node:fs"
import path from "node:path"

const BLOG_DIR = "./src/content/blog"

function readField(frontmatter: string, key: string): string | undefined {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*["']?([^"'\\n]+?)["']?\\s*$`, "m"))
  return match?.[1]
}

export function getPostLastmod(): Map<string, Date> {
  const lastmod = new Map<string, Date>()

  const files = readdirSync(BLOG_DIR, { recursive: true, encoding: "utf8" }).filter(file =>
    /\.mdx?$/.test(file)
  )

  for (const file of files) {
    const source = readFileSync(path.join(BLOG_DIR, file), "utf8")
    const frontmatter = source.match(/^---\n([\s\S]*?)\n---/)?.[1]
    if (!frontmatter) continue

    const slug = readField(frontmatter, "slug")
    const date = readField(frontmatter, "updatedDate") ?? readField(frontmatter, "pubDate")
    if (slug && date && !Number.isNaN(Date.parse(date))) {
      lastmod.set(slug.replace(/^\/|\/$/g, ""), new Date(date))
    }
  }

  return lastmod
}
