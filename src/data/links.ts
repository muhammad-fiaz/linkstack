import type { ActionLink, SocialLink } from "@/types/links"
import { actionLinksSchema, socialLinksSchema } from "@/validations/links"

const supportLinksData = [
  {
    id: "sponsor",
    title: "Sponsor",
    description: "Support my open-source work on GitHub Sponsors",
    href: "https://github.com/sponsors/muhammad-fiaz",
    icon: "heart",
    featured: true,
  },
] as const

const exploreLinksData = [
  {
    id: "portfolio",
    title: "Portfolio",
    description: "Explore my personal portfolio",
    href: "https://muhammadfiaz.com",
    icon: "globe",
  },
  {
    id: "website",
    title: "Website",
    description: "Visit my website",
    href: "https://muhammad-fiaz.github.io",
    icon: "rocket",
  },
  {
    id: "orcid",
    title: "ORCID",
    description: "My ORCID researcher profile",
    href: "https://orcid.org/0009-0001-5935-7878",
    icon: "idCard",
  },
  {
    id: "wakatime",
    title: "WakaTime",
    description: "My coding activity stats",
    href: "https://wakatime.com/@muhammadfiaz",
    icon: "clock",
  },
] as const

const socialLinksData = [
  {
    id: "github",
    title: "GitHub",
    description: "Open source projects & contributions",
    href: "https://github.com/muhammad-fiaz",
    icon: "github",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    description: "Connect with me professionally",
    href: "https://www.linkedin.com/in/muhammad-fiaz-",
    icon: "linkedin",
  },
  {
    id: "x",
    title: "X (Twitter)",
    description: "Follow me for updates",
    href: "https://x.com/muhammadfiaz_",
    icon: "x",
  },
  {
    id: "youtube",
    title: "YouTube",
    description: "Subscribe for videos and updates",
    href: "https://www.youtube.com/@muhammad_fiaz",
    icon: "youtube",
  },
  {
    id: "instagram",
    title: "Instagram",
    description: "Follow my creator updates",
    href: "https://www.instagram.com/muhammadfiaz.co",
    icon: "instagram",
  },
  {
    id: "facebook",
    title: "Facebook",
    description: "Connect on Facebook",
    href: "https://www.facebook.com/TheMuhammadFiaz",
    icon: "facebook",
  },
  {
    id: "threads",
    title: "Threads",
    description: "Follow my threads on Instagram",
    href: "https://www.threads.com/@muhammadfiaz.co",
    icon: "threads",
  },
  {
    id: "dribbble",
    title: "Dribbble",
    description: "My design shots",
    href: "https://dribbble.com/muhammadfiaz",
    icon: "dribbble",
  },
  {
    id: "behance",
    title: "Behance",
    description: "My design portfolio",
    href: "https://www.behance.net/muhammad-fiaz/",
    icon: "behance",
  },
  {
    id: "bluesky",
    title: "Bluesky",
    description: "Follow me on Bluesky",
    href: "https://bsky.app/profile/muhammadfiaz.bsky.social",
    icon: "bluesky",
  },
  {
    id: "mastodon",
    title: "Mastodon",
    description: "Follow me on mastodon.social",
    href: "https://mastodon.social/@muhammadfiaz",
    icon: "mastodon",
  },
] as const

export const supportLinks: ActionLink[] =
  actionLinksSchema.parse(supportLinksData)

export const exploreLinks: ActionLink[] =
  actionLinksSchema.parse(exploreLinksData)

export const socialLinks: SocialLink[] =
  socialLinksSchema.parse(socialLinksData)

export const allLinks: ActionLink[] = [
  ...supportLinks,
  ...exploreLinks,
  ...socialLinks,
]

function assertUniqueLinks(
  links: readonly { id: string; href: string }[],
  group: string,
) {
  const ids = new Set<string>()
  const hrefs = new Set<string>()

  for (const link of links) {
    if (ids.has(link.id)) {
      throw new Error(`[links:${group}] Duplicate id "${link.id}"`)
    }
    if (hrefs.has(link.href)) {
      throw new Error(`[links:${group}] Duplicate href "${link.href}"`)
    }
    ids.add(link.id)
    hrefs.add(link.href)
  }
}

assertUniqueLinks(supportLinks, "support")
assertUniqueLinks(exploreLinks, "explore")
assertUniqueLinks(socialLinks, "social")
assertUniqueLinks(allLinks, "all")

export function isExternalHref(href: string) {
  return href.startsWith("https://")
}
