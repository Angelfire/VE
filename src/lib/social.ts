import GithubIcon from "@/components/icons/github.svg"
import LinkedInIcon from "@/components/icons/linkedin.svg"
import RssIcon from "@/components/icons/rss.svg"
import TwitterIcon from "@/components/icons/twitter.svg"

export interface SocialLink {
  label: string
  href: string
  icon: typeof GithubIcon
  external: boolean
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Github account",
    href: "https://github.com/angelfire",
    icon: GithubIcon,
    external: true,
  },
  {
    label: "Linkedin account",
    href: "https://www.linkedin.com/in/sabedoya/",
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: "Rss Feed for Velocidad de Escape",
    href: "/rss.xml",
    icon: RssIcon,
    external: false,
  },
  {
    label: "Twitter account",
    href: "https://twitter.com/intent/follow?screen_name=MonsieurHart",
    icon: TwitterIcon,
    external: true,
  },
]
