export interface AiCatalogHost {
  displayName: string
  identifier: string
  documentationUrl: string
  logoUrl: string
}

export interface AiCatalogEntry {
  identifier: string
  displayName: string
  type: string
  url: string
  description: string
  tags: string[]
}

export interface AiCatalog {
  specVersion: string
  host: AiCatalogHost
  entries: AiCatalogEntry[]
}

export type WebMcpRiskLevel = "low" | "medium" | "high"

export interface WebMcpToolInputSchema {
  type: "object"
  properties: Record<string, unknown>
}

export interface WebMcpTool {
  name: string
  description: string
  riskLevel: WebMcpRiskLevel
  endpoint: string
  method: "GET"
  inputSchema: WebMcpToolInputSchema
}

export interface WebMcpManifest {
  version: string
  name: string
  url: string
  description: string
  endpoints: {
    links: string
    faq: string
    catalog: string
    llms: string
    llmsFull: string
  }
  tools: WebMcpTool[]
  capabilities: string[]
  compliance: {
    robotsTxt: string
    dataPolicy: string
  }
}
