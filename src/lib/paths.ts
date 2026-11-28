const base = import.meta.env.BASE_URL.replace(/\/$/, "")

/**
 * Resolve a public asset or route against Astro's configured base path.
 * `withBase("/og.png")` → `/links/og.png`
 */
export function withBase(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`

  return `${base}${normalized}`
}
