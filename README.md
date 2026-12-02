<p align="center">
  <img src="./public/og.png" alt="Muhammad Fiaz links preview" width="700"/>
</p>
<h1 align="center">LinkStack</h1>

<p align="center">
  <a href="https://github.com/muhammad-fiaz/linkstack/stargazers">
    <img src="https://img.shields.io/github/stars/muhammad-fiaz/linkstack?style=for-the-badge&logo=github" alt="GitHub Stars"/>
  </a>
  <a href="https://github.com/muhammad-fiaz/linkstack/forks">
    <img src="https://img.shields.io/github/forks/muhammad-fiaz/linkstack?style=for-the-badge&logo=github" alt="GitHub Forks"/>
  </a>
  <a href="https://github.com/muhammad-fiaz/linkstack/issues">
    <img src="https://img.shields.io/github/issues/muhammad-fiaz/linkstack?style=for-the-badge" alt="Issues"/>
  </a>
  <a href="https://github.com/muhammad-fiaz/linkstack/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/muhammad-fiaz/linkstack?style=for-the-badge" alt="License"/>
  </a>
  <a href="https://github.com/muhammad-fiaz">
    <img src="https://img.shields.io/badge/Author-Muhammad%20Fiaz-blue?style=for-the-badge" alt="Author"/>
  </a>
</p>

**LinkStack** is a fast, accessible "link in bio" page for Muhammad Fiaz. It
collects every important link (projects, profiles, and ways to support the
work) on a single, polished landing page.

Built with **Astro**, a single **React 19** island, **TypeScript**,
**Tailwind CSS v4**, and **shadcn/ui**. Every page is rendered to static HTML.
The only client-side code is the theme toggle island and a small typed WebMCP
script, so the content stays usable without JavaScript.

## Highlights

- Static-first Astro rendering with one small React island (theme toggle)
- Split desktop layout with a sticky profile panel that becomes a single
  centered column on mobile
- Light and dark themes with no flash on load, OS detection on first visit, and
  a persisted choice via Zustand
- Semantic, keyboard-friendly markup with skip link, focus rings, and
  reduced-motion support
- Zod-validated profile and link data at build time (`astro/zod`)
- Official Lucide icons (`@lucide/astro` and `lucide-react`) plus brand marks
  from Simple Icons
- SEO ready: canonical URL, Open Graph, Twitter cards, JSON-LD, sitemap, RSS,
  robots, web manifest, and generated icons
- AI discovery generated at build time from the same typed profile and link
  data: `llms.txt`, AI catalog, WebMCP manifest, and `links.json`
- Deployed to GitHub Pages at
  [muhammad-fiaz.github.io/linkstack](https://muhammad-fiaz.github.io/linkstack/)

## Design

Above the `lg` breakpoint the page uses a split layout: a sticky profile
panel sits beside the Support, Explore, and Connect sections. Below that it
becomes one column. Surfaces are solid, the teal accent is limited to primary
actions, section labels, and the Support card, and movement is disabled when
the visitor prefers reduced motion.

## Project structure

```text
src/
  components/          # Astro UI + islands/ for hydrated components
  data/                # Profile, links, and icon paths
  types/               # Shared TypeScript types
  validations/         # Zod schemas
  layouts/             # Base HTML/SEO shell
  pages/               # Routes and build-time endpoints (links.json, llms.txt)
  scripts/             # Typed browser script for WebMCP tools
  stores/              # Zustand theme state
  styles/              # Tailwind v4 theme tokens and base styles
  site.config.ts       # Site URL, base path, repository metadata
public/                # Icons, OG image, manifest, and robots.txt
```

## Development

Requires **Bun** and **Node.js 22.23.4** or newer.

```bash
bun install
bun dev        # start the dev server
bun run build  # lint, build to dist/, and check formatting
bun run preview
```

Other scripts:

```bash
bun run typecheck  # tsc --noEmit
bun run lint       # lint
bun run format     # format
```

## Customizing

- **Profile:** edit `src/data/profile.ts` (validated by
  `src/validations/profile.ts`).
- **Links:** edit the arrays in `src/data/links.ts`; schema validation rejects
  non-HTTPS URLs, invalid `mailto:` links, duplicates, and unknown icons.
- **Site metadata:** update `src/site.config.ts` and `astro.config.mjs`.
- **Colors and design tokens:** edit the tokens in `src/styles/global.css`.
- **AI discovery:** `llms.txt`, the AI catalog, the WebMCP manifest, and
  `links.json` are generated from `src/data/profile.ts` and
  `src/data/links.ts` by `src/lib/ai-discovery.ts`. Update the data, not the
  generated files.

> The site is configured for a project page at `/linkstack`. If you host it at a
> different path or domain, update `site` and `base` in `astro.config.mjs`,
> `src/site.config.ts`, and `public/manifest.webmanifest`.

## Deployment

Pushes to `main` deploy automatically through the GitHub Actions workflow in
`.github/workflows/deploy.yml`. Enable **GitHub Pages → Build and deployment →
GitHub Actions** in the repository settings.

`bun run build` writes the generated discovery routes to `dist/`:
`llms.txt`, `links.json`, `.well-known/ai-catalog.json`, and
`.well-known/webmcp.json`.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
