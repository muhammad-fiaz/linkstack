import type { APIRoute } from "astro"

import { webmcpManifest } from "@/lib/ai-discovery"

export const GET: APIRoute = () =>
  new Response(`${JSON.stringify(webmcpManifest, null, 2)}\n`, {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  })
