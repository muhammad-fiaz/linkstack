import rss from "@astrojs/rss"
import type { APIContext } from "astro"

import { profile } from "@/data/profile"
import { siteConfig } from "@/site.config"

export const GET = (context: APIContext) =>
  rss({
    title: profile.siteTitle,
    description: profile.siteDescription,
    site: new URL(`${siteConfig.basePath}/`, context.site ?? siteConfig.url)
      .href,
    items: [
      {
        title: "Muhammad Fiaz links and website",
        description: profile.intro,
        link: siteConfig.canonical,
        pubDate: new Date(),
        categories: ["Profile", "Portfolio", "Links"],
      },
    ],
    customData: "<language>en</language>",
  })
