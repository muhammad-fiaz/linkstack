import type { APIRoute } from "astro"

import { faqPayload } from "@/lib/ai-discovery"

export const GET: APIRoute = () =>
  new Response(`${JSON.stringify(faqPayload, null, 2)}\n`, {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  })
