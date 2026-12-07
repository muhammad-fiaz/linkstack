import { faqs } from "@/data/faq"
import { exploreLinks, socialLinks, supportLinks } from "@/data/links"
import { profile } from "@/data/profile"
import { absoluteUrl } from "@/lib/paths"
import { siteConfig } from "@/site.config"
import type { AiCatalog, WebMcpManifest } from "@/types/ai"
import type { FaqItem, FaqPayload } from "@/types/faq"
import type { PublicLink } from "@/types/links"

const pageUrl = absoluteUrl("/")
const linksJsonUrl = absoluteUrl("/links.json")
const faqJsonUrl = absoluteUrl("/faq.json")
const llmsUrl = absoluteUrl("/llms.txt")
const llmsFullUrl = absoluteUrl("/llms-full.txt")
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

function formatFaq({ question, answer }: FaqItem) {
  return `### ${question}\n\n${answer}`
}

const identityLines = [
  `- Name: ${profile.name}`,
  `- Role: ${profile.role}`,
  `- Email: ${profile.email}`,
  `- Website: ${siteConfig.authorUrl}`,
  `- Repository: ${siteConfig.repositoryUrl}`,
  `- Focus: TypeScript, Rust, Zig, Python, Go, developer tools, AI systems, and web applications`,
  `- Availability: Open to collaborating on ambitious projects`,
]

const faqSection = [
  "## Frequently asked questions",
  "",
  ...faqs.flatMap((faq) => [formatFaq(faq), ""]),
]

const linkSections = [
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
]

const endpointLines = [
  `- AI catalog: ${aiCatalogUrl}`,
  `- WebMCP manifest: ${webmcpUrl}`,
  `- FAQ data: ${faqJsonUrl}`,
  `- Full LLM description: ${llmsFullUrl}`,
  `- RSS feed: ${rssUrl}`,
  `- Sitemap: ${sitemapUrl}`,
  `- Structured data: ${linksJsonUrl}`,
  `- Repository: ${siteConfig.repositoryUrl}`,
]

const notesLines = [
  "## Notes",
  "",
  "This site is static, read-only, and has no accounts or private data. Public links only.",
  `The canonical page is ${pageUrl}. The no-slash URL redirects to the canonical trailing-slash URL.`,
]

export const llmsText = [
  `# ${profile.name} Links`,
  "",
  `> ${profile.siteDescription}`,
  "",
  `Canonical page: ${pageUrl}`,
  `Author website: ${siteConfig.authorUrl}`,
  `Contact: ${profile.email}`,
  "",
  "## Identity",
  "",
  ...identityLines,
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
    title: "FAQ data",
    description: "Machine-readable questions and answers about Muhammad Fiaz",
    href: faqJsonUrl,
  }),
  formatLink({
    title: "Structured link data",
    description: "Machine-readable profile and link list",
    href: linksJsonUrl,
  }),
  "",
  ...linkSections,
  "",
  ...faqSection,
  "",
  "## Agent discovery",
  "",
  ...endpointLines,
  "",
  ...notesLines,
  "",
].join("\n")

export const llmsFullText = [
  `# ${profile.name} Links`,
  "",
  `> ${profile.siteDescription}`,
  "",
  `Canonical page: ${pageUrl}`,
  `Author website: ${siteConfig.authorUrl}`,
  `Contact: ${profile.email}`,
  `Repository: ${siteConfig.repositoryUrl}`,
  `License: ${siteConfig.licenseUrl}`,
  "",
  "## Identity",
  "",
  ...identityLines,
  "",
  "## About",
  "",
  profile.aiSummary,
  "",
  "## What this site is",
  "",
  `This is a single-page link hub for ${profile.name}. It is built with Astro, React, TypeScript, and Tailwind CSS, and deployed as a static site on GitHub Pages under ${siteConfig.basePath}.`,
  "",
  "The page groups links into Support, Explore, and Connect sections. Support covers GitHub Sponsors. Explore covers the portfolio, website, ORCID, and WakaTime. Connect covers GitHub, LinkedIn, X, YouTube, Instagram, Facebook, Threads, Dribbble, Behance, Bluesky, and Mastodon.",
  "",
  "## Structured data",
  "",
  "The page publishes JSON-LD for a WebSite, ProfilePage, Person, BreadcrumbList, ItemList, and FAQPage. The same profile and FAQ data also power the machine-readable endpoints below.",
  "",
  ...linkSections,
  "",
  ...faqSection,
  "",
  "## Machine-readable endpoints",
  "",
  ...endpointLines,
  "",
  ...notesLines,
  "",
].join("\n")

export const faqPayload: FaqPayload = {
  profile: {
    name: profile.name,
    url: siteConfig.authorUrl,
    email: profile.email,
  },
  page: pageUrl,
  faqs,
}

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
      identifier: `${identifierBase}:faq`,
      displayName: `${profile.name} FAQ`,
      type: "application/json",
      url: faqJsonUrl,
      description: `Questions and answers about ${profile.name}, his work, contact details, and ways to support him.`,
      tags: ["faq", "profile", "questions", "public-data"],
    },
    {
      identifier: `${identifierBase}:webmcp`,
      displayName: "Links WebMCP tools",
      type: "application/json",
      url: webmcpUrl,
      description:
        "Read-only WebMCP tools for reading the profile, links, and FAQ.",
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
    {
      identifier: `${identifierBase}:llms-full`,
      displayName: "Links full LLM description",
      type: "text/plain",
      url: llmsFullUrl,
      description:
        "Expanded profile, link, FAQ, and endpoint reference for language models.",
      tags: ["llms", "documentation", "faq"],
    },
  ],
}

export const webmcpManifest: WebMcpManifest = {
  version: "1.1.0",
  name: `${profile.name} Links`,
  url: pageUrl,
  description: `Read-only tools for discovering ${profile.name}'s public profile, links, and FAQ.`,
  endpoints: {
    links: linksJsonUrl,
    faq: faqJsonUrl,
    catalog: aiCatalogUrl,
    llms: llmsUrl,
    llmsFull: llmsFullUrl,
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
    {
      name: "get_faq",
      description: `Returns frequently asked questions and answers about ${profile.name}, his work, contact details, and ways to support him.`,
      riskLevel: "low",
      endpoint: faqJsonUrl,
      method: "GET",
      inputSchema: { type: "object", properties: {} },
    },
  ],
  capabilities: ["json-response", "read-only"],
  compliance: {
    robotsTxt: absoluteUrl("/robots.txt"),
    dataPolicy:
      "Public profile, links, and FAQ only. No personal data is collected or exposed.",
  },
}
