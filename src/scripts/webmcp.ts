import type { FaqPayload } from "@/types/faq"
import type { LinkGroup, LinksPayload } from "@/types/links"

interface WebMcpToolResult {
  content: Array<{ type: "text"; text: string }>
}

interface WebMcpTool {
  name: string
  description: string
  inputSchema: {
    type: "object"
    properties: Record<string, unknown>
  }
  execute: (input?: { group?: LinkGroup }) => Promise<WebMcpToolResult>
}

interface WebMcpContext {
  provideContext: (context: { tools: WebMcpTool[] }) => void
}

type WebMcpNavigator = Navigator & { modelContext?: WebMcpContext }
type WebMcpDocument = Document & { modelContext?: WebMcpContext }

const context =
  (navigator as WebMcpNavigator).modelContext ??
  (document as WebMcpDocument).modelContext

if (context && typeof context.provideContext === "function") {
  const dataUrl = new URL("links.json", document.baseURI)
  const faqUrl = new URL("faq.json", document.baseURI)
  let pending: Promise<LinksPayload> | undefined
  let faqPending: Promise<FaqPayload> | undefined

  const load = () => {
    pending ??= fetch(dataUrl).then((response) => {
      if (!response.ok) {
        throw new Error(
          `Failed to load ${dataUrl.pathname}: ${response.status}`,
        )
      }

      return response.json() as Promise<LinksPayload>
    })

    return pending
  }

  const loadFaq = () => {
    faqPending ??= fetch(faqUrl).then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load ${faqUrl.pathname}: ${response.status}`)
      }

      return response.json() as Promise<FaqPayload>
    })

    return faqPending
  }

  context.provideContext({
    tools: [
      {
        name: "get_profile",
        description:
          "Returns Muhammad Fiaz's public profile: name, role, short introduction, contact email, and author website.",
        inputSchema: { type: "object", properties: {} },
        execute: async () => {
          const data = await load()

          return {
            content: [{ type: "text", text: JSON.stringify(data.profile) }],
          }
        },
      },
      {
        name: "get_links",
        description:
          "Returns the public support, explore (including the website), and social links for Muhammad Fiaz, grouped by section.",
        inputSchema: {
          type: "object",
          properties: {
            group: {
              type: "string",
              enum: ["support", "explore", "social"],
              description: "Optional link group. Omit to return every group.",
            },
          },
        },
        execute: async (input) => {
          const data = await load()
          const group = input?.group
          const selected =
            group && group in data.links
              ? { [group]: data.links[group] }
              : data.links

          return {
            content: [{ type: "text", text: JSON.stringify(selected) }],
          }
        },
      },
      {
        name: "get_faq",
        description:
          "Returns frequently asked questions and answers about Muhammad Fiaz, his work, contact details, and ways to support him.",
        inputSchema: { type: "object", properties: {} },
        execute: async () => {
          const data = await loadFaq()

          return {
            content: [{ type: "text", text: JSON.stringify(data) }],
          }
        },
      },
    ],
  })
}
