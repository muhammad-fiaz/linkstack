import type { Profile } from "@/types/profile"
import { profileSchema } from "@/validations/profile"

export const profile: Profile = profileSchema.parse({
  name: "Muhammad Fiaz",
  role: "Founder, Full-Stack Developer & Open Source Maintainer",
  intro:
    "I build scalable software, developer tools, and modern web applications. Open to collaborating on ambitious projects.",
  email: "contact@muhammadfiaz.com",
  avatarUrl: "https://avatars.githubusercontent.com/u/75434191?v=4",
  avatarAlt: "Muhammad Fiaz wearing sunglasses outdoors",
  siteName: "LinkStack",
  siteTitle: "Muhammad Fiaz | Links, projects & profiles",
  siteDescription:
    "Links to Muhammad Fiaz: founder and full-stack developer building scalable software, developer tools, and modern web applications.",
  aiSummary:
    "Muhammad Fiaz is a founder, full-stack developer, and open source maintainer. He works across TypeScript, Rust, Zig, Python, and Go, building developer tools, AI systems, and modern web applications. He is open to collaborating on ambitious projects.",
  twitterHandle: "@muhammadfiaz_",
})
