# Site context

## Where the truth lives
Read these files each time. Do not rely on a remembered copy.

| What | Where |
|---|---|
| Name, contact links, questions and answers | `src/data/profile.ts` |
| Projects, SoloSimple moments and facts | `src/data/projects.ts` |
| Shops, work apps, jobs and education | `src/data/work.ts` |
| Page structure and remaining copy | `src/pages/index.astro` |
| Colour, type and layout | `src/styles/site.css` |
| Lanes of giant words | `src/components/Lanes.astro`, `src/scripts/lanes.ts` |
| App screenshots | `src/assets/solosimple/` |
| Commands and publishing | `README.md` |

Live site: https://izzuddin-portfolio.web.app

## Who it is for
Working assumption until the owner says otherwise:
1. **Hiring managers and tech leads** deciding in under a minute whether to talk to a mobile developer
2. **People with an app to build** deciding whether one person can take it from idea to release
3. **Award juries**, who matter only after the first two are served

## What makes this owner different
SoloSimple is the strongest evidence: one person designed and built the app, its API and its content
system. The smaller apps show range, not depth. Treat them accordingly.

## Facts
- Use only facts in the repository or supplied by the owner in the conversation.
- LinkedIn refuses automated reading (HTTP 999). Ask for pasted text or the profile's "Save to PDF" file. Do not try to get around the block.
- If LinkedIn and the site disagree on a date, title or number, show both and ask which is right.
- Never invent employers, users, downloads, ratings, testimonials or results. Write `[needs: ...]` where a fact is missing.
- Employer work can be confidential. Ask before naming clients or showing internal screens.

## Technical ground
- One static Astro page. Its idea is "Everything goes around you": giant words run in lanes and bend around a dot, as Saigon's traffic bends around someone crossing (`src/scripts/lanes.ts`, about 5 KB, no library). In the first screen the dot is the visitor. At the end it is the "Email me" button. Protect that idea and spend new effort inside it.
- The colours are SoloSimple's own: deep green, lime, sand. Large figures use a serif, as the app does.
- Keep the page complete without JavaScript, the letters stoppable, and still under reduced motion. Say what any new script costs.
- Light and dark themes both ship. Review and design both.
- Content belongs in `src/data/`. Move copy there when it repeats or grows.
