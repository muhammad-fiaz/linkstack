<h1 align="center">🚀 LinkStack (v2.0.0)</h1>

<p align="center">
  <a href="https://github.com/muhammad-fiaz/links/stargazers">
    <img src="https://img.shields.io/github/stars/muhammad-fiaz/links?style=for-the-badge" alt="GitHub Stars"/>
  </a>
  <a href="https://github.com/muhammad-fiaz/links/network/members">
    <img src="https://img.shields.io/github/forks/muhammad-fiaz/links?style=for-the-badge" alt="GitHub Forks"/>
  </a>
  <a href="https://github.com/muhammad-fiaz/links/issues">
    <img src="https://img.shields.io/github/issues/muhammad-fiaz/links?style=for-the-badge" alt="Issues"/>
  </a>
  <a href="https://github.com/muhammad-fiaz/links/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/muhammad-fiaz/links?style=for-the-badge" alt="License"/>
  </a>
  <a href="https://github.com/muhammad-fiaz/links/commits/main">
    <img src="https://img.shields.io/github/last-commit/muhammad-fiaz/links?style=for-the-badge" alt="Last Commit"/>
  </a>
</p>

<p align="center">
  <img src="./public/og.png" alt="Muhammad Fiaz links preview" width="700"/>
</p>

Production-ready link-in-bio page built with Astro 7, React 19, TypeScript, Tailwind CSS 4, and shadcn/ui.

## Tech Stack

- Framework: Astro 7 (static output)
- Language: TypeScript
- Runtime / Package Manager: Bun
- Styling: Tailwind CSS 4 + shadcn/ui
- State Management: Zustand
- Validation: Zod (`astro/zod`)
- Icons: Lucide + Simple Icons
- Deployment: GitHub Pages via GitHub Actions

## Getting Started

### 1. Install dependencies

```bash
bun install
```

### 2. Configure the site

No environment variables are required. Update the content and metadata:

- `src/data/profile.ts` for the name, role, intro, email, and site metadata
- `src/data/links.ts` for the Support, Explore, and social links
- `src/site.config.ts` and `astro.config.mjs` for the canonical URL and base path

### 3. Run development server

```bash
bun run dev
```

### 4. Quality checks

```bash
bun run lint
bun run typecheck
bun run build
```

## Highlights

- Static-first Astro rendering with one small React island for the theme toggle
- Split desktop layout with a sticky profile panel that becomes a single centered column on mobile
- Light and dark themes with no flash on load, OS detection on first visit, and a persisted choice via Zustand
- Semantic, keyboard-friendly markup with a skip link, focus rings, and reduced-motion support
- Zod-validated profile and link data at build time
- Official Lucide icons plus brand marks from Simple Icons
- SEO ready: canonical URL, Open Graph, Twitter cards, JSON-LD for the profile, links, breadcrumbs, and FAQ, sitemap, RSS, robots, web manifest, and generated icons
- AI discovery generated at build time from the same typed profile, link, and FAQ data: `llms.txt`, `llms-full.txt`, `faq.json`, AI catalog, WebMCP manifest, and `links.json`
- Deployed to GitHub Pages at [muhammad-fiaz.github.io/links](https://muhammad-fiaz.github.io/links/)

## Design

Above the `lg` breakpoint the page uses a split layout: a sticky profile panel sits beside the Support, Explore, and Connect sections. Below that it becomes one column. Surfaces are solid, the teal accent is limited to primary actions, section labels, and the Support card, and movement is disabled when the visitor prefers reduced motion.

## Project structure

```text
src/
  components/          # Astro UI + islands/ for hydrated components
  data/                # Profile, links, FAQ, and icon paths
  types/               # Shared TypeScript types
  validations/         # Zod schemas
  layouts/             # Base HTML/SEO shell
  pages/               # Routes and build-time endpoints (links.json, faq.json, llms.txt)
  scripts/             # Typed browser script for WebMCP tools
  stores/              # Zustand theme state
  styles/              # Tailwind v4 theme tokens and base styles
  site.config.ts       # Site URL, base path, repository metadata
public/                # Icons, OG image, manifest, and robots.txt
```

## Customizing

- **Profile:** edit `src/data/profile.ts` (validated by `src/validations/profile.ts`).
- **Links:** edit the arrays in `src/data/links.ts`; schema validation rejects non-HTTPS URLs, invalid `mailto:` links, duplicates, and unknown icons.
- **FAQ:** edit `src/data/faq.ts` (validated by `src/validations/faq.ts`). The same questions power the page, the FAQPage schema, `llms.txt`, and `faq.json`.
- **Site metadata:** update `src/site.config.ts` and `astro.config.mjs`.
- **Colors and design tokens:** edit the tokens in `src/styles/global.css`.
- **AI discovery:** `llms.txt`, `llms-full.txt`, `faq.json`, the AI catalog, the WebMCP manifest, and `links.json` are generated from `src/data/profile.ts`, `src/data/links.ts`, and `src/data/faq.ts` by `src/lib/ai-discovery.ts`. Update the data, not the generated files.

> The site is configured for a project page at `/links`. If you host it at a different path or domain, update `site` and `base` in `astro.config.mjs`, `src/site.config.ts`, and `public/manifest.webmanifest`.

## Deployment

Pushes to `main` deploy automatically through the GitHub Actions workflow in `.github/workflows/deploy.yml`. Enable **GitHub Pages → Build and deployment → GitHub Actions** in the repository settings.

`bun run build` writes the generated discovery routes to `dist/`:
`llms.txt`, `llms-full.txt`, `faq.json`, `links.json`, `.well-known/ai-catalog.json`, and `.well-known/webmcp.json`.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

- [Open an issue](https://github.com/muhammad-fiaz/links/issues)
- [Submit a pull request](https://github.com/muhammad-fiaz/links/pulls)

## Support

If this project helped you, please star the repository:

https://github.com/muhammad-fiaz/links

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
