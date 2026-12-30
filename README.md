# izzuddin-portfolio

Portfolio website of Mohamad Izzuddin, mobile app developer. One static page, built with
[Astro](https://astro.build). It sends no JavaScript to the browser.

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

- **Name, email, links and skills:** `src/data/profile.ts`
- **Projects and SoloSimple's screens:** `src/data/projects.ts`
- **Everything else on the page:** `src/pages/index.astro`
- **Colours:** the variables at the top of `src/styles/site.css`, each with a light and a dark value

SoloSimple's screenshots are in `src/assets/solosimple/`. They come from the app's own screens,
rendered at 393 × 852 by a test in the `solosimple-flutter` repository.

`public/preview.png` (1200 × 630) is the picture shown when someone shares the link.

## Publish

Any static host works. Set `SITE_URL` to the site's address when building, or link previews
will have no picture:

- Build command: `npm run build`
- Output folder: `dist`
- Environment variable: `SITE_URL=https://your-address`
