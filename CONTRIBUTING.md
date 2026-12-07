# Contributing to LinkStack

Thanks for your interest in improving LinkStack. This guide covers local setup, the required checks, and the conventions used in the repository.

## Before you start

- Search the existing issues and pull requests before opening a new one.
- Open an issue first for large changes so the approach can be discussed.
- Do not open a public issue for a security problem. Report it privately to the maintainer.

## Requirements

- Bun
- Node.js 22.23.4 or newer

## Local setup

```bash
git clone https://github.com/muhammad-fiaz/links.git
cd links
bun install
bun run dev
```

The dev server prints the local URL. The site is configured for the `/links` base path.

## Checks

Run these before opening a pull request:

```bash
bun run lint
bun run typecheck
bun run build
```

`bun run build` validates the content, builds the static site to `dist/`, and checks formatting. Use `bun run format` to apply formatting.

## Project layout

- `src/data/profile.ts`: profile and site copy
- `src/data/links.ts`: Support, Explore, and social links
- `src/data/faq.ts`: FAQ questions and answers
- `src/layouts/baselayout.astro`: HTML shell, metadata, and structured data
- `src/pages/index.astro`: page layout
- `src/pages/404.astro`: not-found page for GitHub Pages
- `src/components/`: Astro components and React islands
- `src/scripts/webmcp.ts`: typed WebMCP browser script
- `src/lib/ai-discovery.ts`: generated `llms.txt`, `llms-full.txt`, `faq.json`, AI catalog, and WebMCP manifest
- `src/styles/global.css`: Tailwind theme tokens and base styles
- `public/`: icons, Open Graph image, manifest, and robots.txt

## Content changes

- Keep profile and link data in `src/data/`, not in components.
- Use absolute HTTPS URLs for external links.
- Update `src/site.config.ts` and `astro.config.mjs` together when changing the canonical URL or base path.
- Do not edit generated files in `dist/`.

## Code conventions

- Use TypeScript and keep the strict type check passing.
- Prefer Astro components. Use React only for interactive islands.
- Keep client-side JavaScript small and accessible.
- Follow the existing Tailwind, shadcn/ui, and icon patterns.
- Use semantic HTML, keyboard support, and visible focus states.
- Test layout changes at mobile and desktop widths in light and dark themes.

## Commit messages

Use Conventional Commits:

```text
feat: add a new section
fix: correct the mobile card spacing
docs: update the contributing guide
refactor: simplify the link data builder
chore: update dependencies
```

Keep the subject in the imperative mood and under 72 characters. Use the body to explain why the change is needed.

## Pull requests

- Keep the change focused on one problem.
- Describe the problem, the solution, and any trade-offs.
- Include screenshots or a short recording for UI changes.
- Confirm the checks above pass.
- Link related issues.

## License

By contributing, you agree that your contributions are licensed under the MIT License.
