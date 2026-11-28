;(() => {
  const context = navigator.modelContext || document.modelContext
  if (!context || typeof context.provideContext !== "function") return

  const dataUrl = new URL("links.json", document.baseURI)
  const load = () => fetch(dataUrl).then((response) => response.json())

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
        execute: async ({ group }) => {
          const data = await load()
          const selected = group ? { [group]: data.links[group] } : data.links
          return { content: [{ type: "text", text: JSON.stringify(selected) }] }
        },
      },
    ],
  })
})()
