import { siteConfig } from "@/site.config"

const base = import.meta.env.BASE_URL.replace(/\/$/, "")

/**
 * Resolve a public asset or route against Astro's configured base path.
 * `withBase("/og.png")` → `/linkstack/og.png`
 */
export function withBase(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`

  return `${base}${normalized}`
}

/**
 * Resolve a public route to an absolute URL on the production origin.
 * `absoluteUrl("/og.png")` → `https://muhammad-fiaz.github.io/linkstack/og.png`
 */
export function absoluteUrl(path = "/") {
  return new URL(withBase(path), siteConfig.url).href
}
