export interface SocialLink {
  /** Short visible text, shown on a keycap. */
  name: string
  /** Accessible name and tooltip. */
  label: string
  href: string
  external: boolean
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    label: "GitHub account",
    href: "https://github.com/angelfire",
    external: true,
  },
  {
    name: "LinkedIn",
    label: "LinkedIn account",
    href: "https://www.linkedin.com/in/sabedoya/",
    external: true,
  },
  {
    name: "X",
    label: "X (Twitter) account",
    href: "https://twitter.com/intent/follow?screen_name=MonsieurHart",
    external: true,
  },
  {
    name: "RSS",
    label: "RSS feed for Velocidad de Escape",
    href: "/rss.xml",
    external: false,
  },
]
