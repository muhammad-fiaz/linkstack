// @ts-check
import { defineConfig } from "astro/config"

import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"

// https://astro.build/config
export default defineConfig({
  site: "https://muhammad-fiaz.github.io",
  base: "/linkstack",
  trailingSlash: "always",
  integrations: [react(), sitemap()],
  image: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
