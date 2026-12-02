import { exploreLinks, socialLinks, supportLinks } from "@/data/links"
import { profile } from "@/data/profile"
import { absoluteUrl } from "@/lib/paths"
import { siteConfig } from "@/site.config"
import type { AiCatalog, WebMcpManifest } from "@/types/ai"
import type { PublicLink } from "@/types/links"

const pageUrl = absoluteUrl("/")
const linksJsonUrl = absoluteUrl("/links.json")
const llmsUrl = absoluteUrl("/llms.txt")
const aiCatalogUrl = absoluteUrl("/.well-known/ai-catalog.json")
const webmcpUrl = absoluteUrl("/.well-known/webmcp.json")
const rssUrl = absoluteUrl("/rss.xml")
const sitemapUrl = absoluteUrl("/sitemap-index.xml")
const iconUrl = absoluteUrl("/icon-512.png")

const host = new URL(siteConfig.url).hostname
const siteId = siteConfig.basePath.replace(/^\//, "")
const identifierBase = `urn:air:${host}:${siteId}`

function formatLink({ title, description, href }: PublicLink) {
  const detail = description.endsWith(".") ? description : `${description}.`

  return `- [${title}](${href}): ${detail}`
}

export const llmsText = [
  `# ${profile.name} Links`,
  "",
  `> ${profile.siteDescription}`,
  "",
  `Canonical page: ${pageUrl}`,
  `Author website: ${siteConfig.authorUrl}`,
  `Contact: ${profile.email}`,
  "",
  "## About",
  "",
  profile.aiSummary,
  "",
  "## Pages",
  "",
  formatLink({
    title: "Links",
    description: "Support, explore, and social links in one page",
    href: pageUrl,
  }),
  formatLink({
    title: "Structured link data",
    description: "Machine-readable profile and link list",
    href: linksJsonUrl,
  }),
  "",
  "## Explore",
  "",
  ...exploreLinks.map(formatLink),
  "",
  "## Support",
  "",
  ...supportLinks.map(formatLink),
  "",
  "## Social",
  "",
  ...socialLinks.map(formatLink),
  "",
  "## Agent discovery",
  "",
  `- AI catalog: ${aiCatalogUrl}`,
  `- WebMCP manifest: ${webmcpUrl}`,
  `- RSS feed: ${rssUrl}`,
  `- Sitemap: ${sitemapUrl}`,
  `- Structured data: ${linksJsonUrl}`,
  `- Repository: ${siteConfig.repositoryUrl}`,
  "",
  "## Notes",
  "",
  "This site is static, read-only, and has no accounts or private data. Public links only.",
  "",
].join("\n")

export const aiCatalog: AiCatalog = {
  specVersion: "0.9",
  host: {
    displayName: profile.name,
    identifier: host,
    documentationUrl: llmsUrl,
    logoUrl: iconUrl,
  },
  entries: [
    {
      identifier: `${identifierBase}:dataset`,
      displayName: `${profile.name} profile and link dataset`,
      type: "application/json",
      url: linksJsonUrl,
      description: `Public profile, website, and link list for ${profile.name}.`,
      tags: ["profile", "website", "projects", "links", "public-data"],
    },
    {
      identifier: `${identifierBase}:webmcp`,
      displayName: "Links WebMCP tools",
      type: "application/json",
      url: webmcpUrl,
      description:
        "Read-only WebMCP tools for reading the profile and link list.",
      tags: ["webmcp", "tools"],
    },
    {
      identifier: `${identifierBase}:llms`,
      displayName: "Links LLM description",
      type: "text/plain",
      url: llmsUrl,
      description:
        "Concise, structured description of the site for language models.",
      tags: ["llms", "documentation"],
    },
  ],
}

export const webmcpManifest: WebMcpManifest = {
  version: "1.0.0",
  name: `${profile.name} Links`,
  url: pageUrl,
  description: `Read-only tools for discovering ${profile.name}'s public profile, website, and links.`,
  endpoints: {
    links: linksJsonUrl,
    catalog: aiCatalogUrl,
    llms: llmsUrl,
  },
  tools: [
    {
      name: "get_profile",
      description: `Returns ${profile.name}'s public profile: name, role, short introduction, contact email, and author website.`,
      riskLevel: "low",
      endpoint: linksJsonUrl,
      method: "GET",
      inputSchema: { type: "object", properties: {} },
    },
    {
      name: "get_links",
      description: `Returns the public support, explore (including the website), and social links for ${profile.name}, grouped by section.`,
      riskLevel: "low",
      endpoint: linksJsonUrl,
      method: "GET",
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
    },
  ],
  capabilities: ["json-response", "read-only"],
  compliance: {
    robotsTxt: absoluteUrl("/robots.txt"),
    dataPolicy:
      "Public profile and links only. No personal data is collected or exposed.",
  },
}
