// The only tags a post can use. The content schema rejects anything else, so
// typos and case variants ("Javascript" vs "JavaScript") fail the build
// instead of creating a duplicate tag page.
export const TAGS = [
  "AI",
  "CS",
  "CSS",
  "FP",
  "JavaScript",
  "Personal",
  "React",
  "TailwindCSS",
] as const

export type Tag = (typeof TAGS)[number]

// Tag pages live at lowercase URLs: /tags/javascript/.
export const tagSlug = (tag: string) => tag.toLowerCase()

export const tagHref = (tag: string) => `/tags/${tagSlug(tag)}/`
