# izzuddin-portfolio

Portfolio website of Mohamad Izzuddin, mobile app developer. One static page, built with
[Astro](https://astro.build). The idea: everything goes around you. Giant words run across the screen in
lanes and steer around a dot, the way Saigon's traffic steers around someone crossing. That advice is
also what SoloSimple teaches. It takes about 5 KB of JavaScript and no library. Everything can be read
and used without it.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
```

| Command | What it does |
|---|---|
| `npm run check` | Type-checks the project |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site |

Run `check` and `build` one after the other: they share a cache and fail when run together.

Astro 7 needs Node 22.23 or newer. The `node` dev dependency supplies it to the npm scripts,
so an older Node on the computer still works.

## Change the content

- **Name, email, links and the questions with answers:** `src/data/profile.ts`
- **Projects, SoloSimple's screens and facts:** `src/data/projects.ts`
- **Work apps, shops, jobs and education:** `src/data/work.ts`
- **Everything else on the page:** `src/pages/index.astro`
- **The lanes of giant words:** `src/components/Lanes.astro` holds the words, and `src/scripts/lanes.ts`
  moves them. A link or button placed inside becomes the dot they go around
- **Page not found:** `src/pages/404.astro`
- **Colours:** the variables at the top of `src/styles/site.css`, most with a light and a dark value

SoloSimple's screenshots are in `src/assets/solosimple/`. They come from the app's own screens,
rendered at 393 × 852 by a test in the `solosimple-flutter` repository.

`public/preview.png` (1200 × 630) is the picture shown when someone shares the link.

## Get design and code advice

This repository has two Claude Code plugins of its own:

- [`portfolio-design-director`](plugins/portfolio-design-director/README.md) reviews the design,
  organizes the content, proposes redesigns and prepares award entries.
- [`portfolio-frontend-lead`](plugins/portfolio-frontend-lead/README.md) reviews the code, speed and
  accessibility, structures content in code, builds features and checks technical award readiness.

## Publish

The site is live at https://izzuddin-portfolio.web.app, on Firebase Hosting's free plan
(Firebase project `izzuddin-portfolio`). Pushing to GitHub doesn't publish. To publish:

```bash
npm run check
npm run build
firebase deploy --only hosting
```

`firebase.json` sends a `Content-Security-Policy` that allows scripts, styles, images and fonts from
this site only. To add anything from elsewhere, such as analytics or a video, allow it there first.
No local server sends that header, so a blocked file only shows once the site is online. After
publishing a change like that, open the live page and look for errors in the browser's console.

If the address changes, update `site` in `astro.config.mjs`.
