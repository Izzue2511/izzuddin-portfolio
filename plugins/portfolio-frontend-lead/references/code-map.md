# Code map

Read the files each time. Do not rely on a remembered copy.

| Part | Where |
|---|---|
| Content as typed data | `src/data/` |
| Pages | `src/pages/` |
| Shared head and page shell | `src/layouts/Page.astro` |
| The phone, and how it opens apps | `src/components/Device.astro`, `src/scripts/stage.ts` |
| Working pieces of SoloSimple | `src/components/pieces/`, `src/scripts/pieces.ts` |
| The menu stepping aside while scrolling | `src/scripts/nav.ts` |
| Keyboard focus for rows that scroll sideways | `src/scripts/scrollers.ts` |
| All styles, with tokens at the top | `src/styles/site.css` |
| Source images | `src/assets/` |
| Hosting headers | `firebase.json` |
| Commands and publishing | `README.md` |

Live site: https://izzuddin-portfolio.web.app

## Decisions to respect
- Keep `animation-timeline` in a rule with its own selector. The minifier folds it into `animation`, which browsers reject.
- Static Astro, no framework runtime. Interaction is plain TypeScript.
- The idea is "Pick an app. Pick it up." Engineering serves it.
- Run `npm run check` and `npm run build` one after the other. They share a cache and fail together.
- `git push` does not publish. Publishing is a separate step that needs the owner's yes.
- Facts about jobs, results and clients come only from the owner. Never invent or round them up.

## Looking at the page
`plugins/portfolio-design-director/scripts/inspect.mjs <url> <folder>` takes screenshots and measures
loading in six views. If that plugin is missing, use the browser tools available, or say what you
could not see.
