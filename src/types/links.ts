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
