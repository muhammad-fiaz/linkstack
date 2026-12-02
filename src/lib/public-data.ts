import { exploreLinks, socialLinks, supportLinks } from "@/data/links"
import { profile } from "@/data/profile"
import { siteConfig } from "@/site.config"
import type { LinksPayload, PublicLink } from "@/types/links"

function toPublicLink({ title, description, href }: PublicLink): PublicLink {
  return { title, description, href }
}

export function getLinksPayload(): LinksPayload {
  return {
    profile: {
      name: profile.name,
      role: profile.role,
      intro: profile.intro,
      email: profile.email,
      website: siteConfig.authorUrl,
    },
    links: {
      support: supportLinks.map(toPublicLink),
      explore: exploreLinks.map(toPublicLink),
      social: socialLinks.map(toPublicLink),
    },
  }
}
