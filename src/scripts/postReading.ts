// Reading aids for blog posts: progress bar, active table of contents entry,
// "#" links on headings and the back-to-top button.
//
// Module scripts run once, so the scroll listener is registered a single time.
// The page elements are looked up again on every "astro:page-load", which also
// fires after each <ClientRouter /> navigation; on pages that aren't posts they
// are simply missing and every step is skipped.

// A heading counts as "being read" once it rises above this line: 30% of the
// viewport height, but never less than the sticky header plus some room.
const activeLine = () => Math.max(120, window.innerHeight * 0.3)

interface PostState {
  article: HTMLElement
  progressBar: HTMLElement | null
  headings: HTMLElement[]
  tocLinks: Map<string, HTMLAnchorElement[]>
  activeId: string | null
}

let state: PostState | null = null
let backToTopObserver: IntersectionObserver | undefined
let frame = 0

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

function addHeadingAnchors(article: HTMLElement) {
  article.querySelectorAll<HTMLElement>(".prose :is(h2, h3, h4)[id]").forEach(heading => {
    if (heading.querySelector(".heading-anchor")) return

    const anchor = document.createElement("a")
    anchor.className = "heading-anchor"
    anchor.href = `#${heading.id}`
    anchor.textContent = "#"
    anchor.setAttribute("aria-label", `Link to section: ${heading.textContent?.trim() ?? ""}`)
    heading.append(anchor)
  })
}

function setActive(id: string | null) {
  if (!state || state.activeId === id) return

  for (const [slug, links] of state.tocLinks) {
    for (const link of links) {
      if (slug === id) link.setAttribute("aria-current", "true")
      else link.removeAttribute("aria-current")
    }
  }
  state.activeId = id
}

function update() {
  frame = 0
  if (!state) return

  // Progress through the article body, from its top to its bottom edge.
  const rect = state.article.getBoundingClientRect()
  const scrollable = rect.height - window.innerHeight
  const progress = scrollable > 0 ? Math.min(Math.max(-rect.top / scrollable, 0), 1) : 1
  state.progressBar?.style.setProperty("transform", `scaleX(${progress})`)

  // The active section is the last heading that has scrolled past the offset.
  let activeId: string | null = null
  const line = activeLine()
  for (const heading of state.headings) {
    if (heading.getBoundingClientRect().top > line) break
    activeId = heading.id
  }
  setActive(activeId)
}

function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(update)
}

function setupBackToTop() {
  backToTopObserver?.disconnect()
  backToTopObserver = undefined

  const button = document.getElementById("topHeader")
  const postHeader = document.getElementById("header")
  if (!button || !postHeader) return

  backToTopObserver = new IntersectionObserver(([entry]) => {
    const show = !entry.isIntersecting
    button.dataset.show = String(show)
    // While hidden the button is transparent, so keep it out of the tab order.
    button.inert = !show
  })
  backToTopObserver.observe(postHeader)

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
    // Move focus to the top as well, so keyboard users continue from there.
    document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true })
  })
}

function setupPost() {
  setupBackToTop()

  const article = document.querySelector<HTMLElement>("[data-post]")
  if (!article) {
    state = null
    return
  }

  addHeadingAnchors(article)

  const tocLinks = new Map<string, HTMLAnchorElement[]>()
  document.querySelectorAll<HTMLAnchorElement>("[data-toc-link]").forEach(link => {
    const slug = link.dataset.tocLink!
    tocLinks.set(slug, [...(tocLinks.get(slug) ?? []), link])
  })

  // Only headings listed in the table of contents can become active.
  const headings = [...tocLinks.keys()]
    .map(slug => document.getElementById(slug))
    .filter((heading): heading is HTMLElement => heading !== null)

  state = {
    article,
    progressBar: document.querySelector<HTMLElement>("[data-reading-progress]"),
    headings,
    tocLinks,
    activeId: null,
  }
  update()
}

window.addEventListener("scroll", scheduleUpdate, { passive: true })
window.addEventListener("resize", scheduleUpdate, { passive: true })
document.addEventListener("astro:page-load", setupPost)
