import { glob } from "astro/loaders"
import { defineCollection } from "astro:content"
import { z } from "astro/zod"

import { TAGS } from "./lib/tags"

// Accepts "2024-03-04" strings from frontmatter as well as Date objects.
const date = z
  .string()
  .or(z.date())
  .transform(val => new Date(val))

const blog = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z
    .object({
      title: z.string().min(1),
      slug: z.string().min(1),
      // Used for the meta description and link previews.
      description: z.string().min(30, "Write a description of at least 30 characters"),
      pubDate: date,
      // Set it when a post gets a meaningful revision.
      updatedDate: date.optional(),
      tags: z.array(z.enum(TAGS)).optional(),
    })
    .refine(post => post.description.trim() !== post.title.trim(), {
      message: "The description must not repeat the title",
      path: ["description"],
    })
    .refine(post => !post.updatedDate || post.updatedDate >= post.pubDate, {
      message: "updatedDate must not be earlier than pubDate",
      path: ["updatedDate"],
    }),
})

export const collections = { blog }
