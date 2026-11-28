import type { APIRoute } from "astro"

import { exploreLinks, socialLinks, supportLinks } from "@/data/links"
import { profile } from "@/data/profile"

export const GET: APIRoute = () => {
  const body = {
    profile: {
      name: profile.name,
      role: profile.role,
      intro: profile.intro,
      email: profile.email,
      website: "https://muhammadfiaz.com",
    },
    links: {
      support: supportLinks.map(({ title, description, href }) => ({
        title,
        description,
        href,
      })),
      explore: exploreLinks.map(({ title, description, href }) => ({
        title,
        description,
        href,
      })),
      social: socialLinks.map(({ title, description, href }) => ({
        title,
        description,
        href,
      })),
    },
  }

  return new Response(JSON.stringify(body), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  })
}
