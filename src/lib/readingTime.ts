import { markdownToPlainText } from "@/lib/plainText"

const WORDS_PER_MINUTE = 220

// Estimated minutes to read a Markdown/MDX body. Code blocks are left out,
// since readers scan them rather than read them word by word.
export function getReadingTime(markdown = ""): number {
  const words = markdownToPlainText(markdown).split(/\s+/).filter(Boolean).length

  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}
