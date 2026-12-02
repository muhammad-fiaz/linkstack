import type { APIRoute } from "astro"

import { aiCatalog } from "@/lib/ai-discovery"

export const GET: APIRoute = () =>
  new Response(`${JSON.stringify(aiCatalog, null, 2)}\n`, {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  })
