import type { APIRoute } from "astro"

import { getLinksPayload } from "@/lib/public-data"

export const GET: APIRoute = () =>
  new Response(JSON.stringify(getLinksPayload()), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  })
