import type { IconName, SocialIconName } from "@/types/icon"

export interface ActionLink {
  id: string
  title: string
  description: string
  href: string
  icon: IconName
  featured: boolean
}

export interface SocialLink extends Omit<ActionLink, "icon" | "featured"> {
  icon: SocialIconName
  featured: false
}

export type LinkGroup = "support" | "explore" | "social"

export interface PublicLink {
  title: string
  description: string
  href: string
}

export interface PublicProfile {
  name: string
  role: string
  intro: string
  email: string
  website: string
}

export interface LinksPayload {
  profile: PublicProfile
  links: Record<LinkGroup, PublicLink[]>
}
