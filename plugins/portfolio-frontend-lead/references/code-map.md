# Code map

Read the files each time. Do not rely on a remembered copy.

| Part | Where |
|---|---|
| Content as typed data | `src/data/` |
| Pages | `src/pages/` |
| Shared head and page shell | `src/layouts/Page.astro` |
| Lanes of giant words and their script | `src/components/Lanes.astro`, `src/scripts/lanes.ts` |
| Keyboard focus for the row that scrolls sideways | `src/scripts/scrollers.ts` |
| All styles, with tokens at the top | `src/styles/site.css` |
| Source images | `src/assets/` |
| Hosting headers | `firebase.json` |
| Commands and publishing | `README.md` |

Live site: https://izzuddin-portfolio.web.app

## Decisions to respect
- Static Astro, no framework runtime. Interaction is plain TypeScript.
- The idea is "Everything goes around you". Engineering serves it.
- Run `npm run check` and `npm run build` one after the other. They share a cache and fail together.
- `git push` does not publish. Publishing is a separate step that needs the owner's yes.
- Facts about jobs, results and clients come only from the owner. Never invent or round them up.

## Looking at the page
`plugins/portfolio-design-director/scripts/inspect.mjs <url> <folder>` takes screenshots and measures
loading in six views. If that plugin is missing, use the browser tools available, or say what you
could not see.
