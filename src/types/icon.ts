import type { brandIconPaths, lucideIconNames } from "@/data/icons"

export type BrandIconName = keyof typeof brandIconPaths
export type LucideIconName = (typeof lucideIconNames)[number]
export type IconName = BrandIconName | LucideIconName
export type SocialIconName =
  | "github"
  | "linkedin"
  | "x"
  | "youtube"
  | "instagram"
  | "facebook"
  | "threads"
  | "dribbble"
  | "behance"
  | "bluesky"
  | "mastodon"
  | "orcid"
