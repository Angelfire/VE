# Velocidad de Escape

Personal blog built with [Astro](https://astro.build) 7, Tailwind CSS 4 and MDX. Live at [velocidadescape.com](https://velocidadescape.com).

Requires Node.js 22+ and [pnpm](https://pnpm.io).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                       | Action                                       |
| :---------------------------- | :------------------------------------------- |
| `pnpm install`                | Installs dependencies                        |
| `pnpm dev`                    | Starts local dev server at `localhost:4321`  |
| `pnpm build`                  | Type-checks and builds the production site   |
| `pnpm preview`                | Previews the build locally, before deploying |
| `pnpm new "<title>" -c <cat>` | Creates a new post (run `pnpm new --help`)   |
| `pnpm astro ...`              | Runs Astro CLI commands like `astro add`     |

## Content

Posts live in `src/content/blog/<category>/` as Markdown or MDX. Each post needs `title`, `slug`, `description`, `pubDate` and optionally `tags` in its frontmatter (see `src/content.config.ts`).
