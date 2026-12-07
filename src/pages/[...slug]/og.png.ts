import satori from "satori"
import sharp from "sharp"

import fs from "node:fs"
import path from "node:path"

import { getCollection, type CollectionEntry } from "astro:content"

import { getFormattedDate } from "@/lib/formatDate"
import { getReadingTime } from "@/lib/readingTime"

// Same families as the site. Satori can't read woff2, so these are static
// woff files kept next to the other assets (not served by the site).
const font = (file: string) => fs.readFileSync(path.resolve("./src/assets/fonts", file))
const DMSans400 = font("DMSans-400.woff")
const DMSans700 = font("DMSans-700.woff")
const PlexMono500 = font("IBMPlexMono-500.woff")

// Design tokens from src/styles/global.css.
const color = {
  paper: "#f7f8f5",
  ink: "#242923",
  secondary: "#51594f",
  muted: "#596353",
  line: "#cbd0c7",
  plate: "#e9ede5",
  shadow: "#c0c6ba",
  accent: "#155dfc",
}

// The pixel rocket from src/components/Rocket.astro, as an image.
const rocketSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">
<path fill="#155dfc" d="M7 1h2v1h1v1H6V2h1zM3 9h2v4H3zM11 9h2v4h-2zM7 14h2v1H7z"/>
<path fill="#efe4c9" d="M6 3h4v8H6zM5 5h1v6H5zM10 5h1v6h-1z"/>
<path fill="#162456" d="M7 5h2v2H7zM6 11h4v1H6z"/>
<path fill="#bedbff" d="M7 5h1v1H7z"/>
<path fill="#51a2ff" d="M6 12h4v2H6z"/>
</svg>`
const rocket = `data:image/svg+xml;base64,${Buffer.from(rocketSvg).toString("base64")}`

const mono = { fontFamily: "IBM Plex Mono", fontWeight: 500 }

type Node = { type: string; props: Record<string, unknown> }
const el = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
})

// Long titles shrink so they fit in three lines.
function titleSize(title: string) {
  if (title.length <= 32) return 80
  if (title.length <= 60) return 66
  return 54
}

// Satori has no inline layout: each word is a flex item, and the last one
// carries the accent full stop so it never wraps onto its own line.
function titleNode(title: string) {
  const size = titleSize(title)
  const words = title.trim().split(/\s+/)
  const last = words.pop() ?? ""

  return el(
    "div",
    {
      display: "flex",
      flexWrap: "wrap",
      fontSize: size,
      fontWeight: 700,
      lineHeight: 1.02,
      letterSpacing: -0.065 * size,
      color: color.ink,
    },
    [
      ...words.map(word => el("div", { marginRight: 0.24 * size }, word)),
      el("div", { display: "flex" }, [
        el("div", {}, last),
        el("div", { color: color.accent }, "."),
      ]),
    ]
  )
}

export async function GET({ props }: { props: { post: CollectionEntry<"blog"> } }) {
  const { post } = props
  const { title, pubDate, tags = [] } = post.data
  const readingTime = getReadingTime(post.body)
  const primaryTag = tags[0]?.toLowerCase()

  const header = el(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 100,
      padding: "0 64px",
      borderBottom: `1px solid ${color.line}`,
    },
    [
      el("div", { display: "flex", alignItems: "center" }, [
        { type: "img", props: { src: rocket, width: 40, height: 40, style: { marginRight: 16 } } },
        el("div", { ...mono, display: "flex", fontSize: 28, letterSpacing: -2 }, [
          el("div", {}, "velocidadescape"),
          el("div", { color: color.muted }, ".com"),
        ]),
      ]),
      el("div", { ...mono, fontSize: 22, color: color.muted }, getFormattedDate({ date: pubDate })),
    ]
  )

  const main = el("div", { display: "flex", flex: 1, alignItems: "center", padding: "0 64px" }, [
    el("div", { display: "flex", flexDirection: "column", flex: 1, marginRight: 56 }, [
      el(
        "div",
        { ...mono, fontSize: 22, color: color.muted, marginBottom: 18 },
        primaryTag ? `posts / ${primaryTag} /` : "posts /"
      ),
      titleNode(title),
    ]),
    // Plate with the rocket, like the plates of the design.
    el(
      "div",
      {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 280,
        height: 280,
        border: `1px solid ${color.line}`,
        borderRadius: 6,
        backgroundColor: color.plate,
        boxShadow: `0 4px 0 ${color.shadow}`,
      },
      [{ type: "img", props: { src: rocket, width: 176, height: 176 } }]
    ),
  ])

  const footer = el(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 92,
      padding: "0 64px",
      borderTop: `1px solid ${color.line}`,
    },
    [
      el("div", { fontSize: 28, fontWeight: 700, letterSpacing: -1 }, "Andrés Bedoya"),
      // Satori collapses repeated spaces, so each item gets its own margin.
      el(
        "div",
        { ...mono, display: "flex", fontSize: 22, color: color.muted },
        [`${readingTime} min read`, ...tags.map(tag => `#${tag.toLowerCase()}`)].map(
          (item, index) => el("div", { marginLeft: index === 0 ? 0 : 28 }, item)
        )
      ),
    ]
  )

  const svg = await satori(
    el(
      "div",
      {
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: color.paper,
        color: color.ink,
        fontFamily: "DM Sans",
      },
      [header, main, footer]
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "DM Sans", data: DMSans400, style: "normal", weight: 400 },
        { name: "DM Sans", data: DMSans700, style: "normal", weight: 700 },
        { name: "IBM Plex Mono", data: PlexMono500, style: "normal", weight: 500 },
      ],
    }
  )

  const png = await sharp(Buffer.from(svg)).png().toBuffer()

  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  })
}

// One image per blog post.
export async function getStaticPaths() {
  const blogPosts = await getCollection("blog")

  return blogPosts.map(post => ({
    params: { slug: post.data.slug },
    props: { post },
  }))
}
