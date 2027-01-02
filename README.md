# izzuddin-portfolio

Portfolio website of Mohamad Izzuddin, mobile app developer. One static page, built with
[Astro](https://astro.build). The idea: "Pick an app. Pick it up." One phone holds the apps,
and SoloSimple's six main features work on its screen: home, trip planning, the pre-trip checklist,
health preparation, getting around by metro and bus, and halal places and mosques. On larger screens, scrolling through the list opens
its ten places in order, and each fills the window with its own colour. The phone can also be dragged with a mouse, turned over, and thrown to get the next app. After the last one, the same phone opens a street, grows until it fills the whole screen, and scrolling
walks the visitor across. The last free place on the phone is for the
visitor's app, and at the end they can name it. In "Under the glass", visitors can write a note and see it encrypted the way SoloSimple
encrypts a trip. The white dot that crossed the street walks on into the story of why
SoloSimple exists, told as three questions of somebody about to travel alone, and ends in the free place at the bottom. The other eleven apps
are further down, under "More apps": a home screen of icons, with one phone that shows the app you pick, and the section takes that app's colour. The page takes
32 KB of JavaScript (13 KB compressed) and no library. Apps can be picked and
everything can be read without it.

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

- **Name, email and links:** `src/data/profile.ts`
- **SoloSimple's six features in the list, its facts, and student projects:** `src/data/projects.ts`
- **The story of SoloSimple:** the three questions, their answers and what the phone shows are in `src/data/story.ts`. The words before
  them are in `src/pages/index.astro`. Counts and phrases come from the app's content, so change both together
- **What SoloSimple's screens show:** the example trip, its checklist, health steps and halal places are in
  `src/data/trip.ts`. The metro line and the two bus routes are in `src/data/rides.ts`
- **Your photo:** `src/assets/profile/izzuddin.webp`, shown across the whole "About" section. Its background
  was recoloured to the section's dark green in `src/styles/site.css`, so change both together
- **Work apps, jobs and education:** `src/data/work.ts`. Give an app `lightTop: true` when the top of its
  screenshot is light, so that the clock drawn over it is dark. `lead: true` puts it in the main list. The others
  go under "More apps", as icons beside a phone that shows the one that's picked. Work apps come first there, those with the most downloads at the front. Student projects with a `figure`, a number or a few words,
  come before the others. `url` links an app to Google Play, and a student project to its Figma file. The number of icons is written out in `src/pages/index.astro` ("Eleven more"), so change it when you add or remove an app
- **App icons on the last home screen and under "More apps":** `src/assets/icons/`, 200 × 200. Those of MechanicPro,
  Street Food, XP Fit and Sleepy were drawn for this page from the apps' screens. Replace them if the real ones turn up
- **Everything else on the page:** `src/pages/index.astro`
- **The phone:** `src/components/Device.astro`. How scrolling picks an app, and how the
  phone turns and opens it, is in `src/scripts/stage.ts`. Dragging and throwing it is in `src/scripts/grab.ts`
- **A note on where a figure comes from, or what a screen shows:** `source` in `src/data/work.ts`. Only the apps in
  the main list show it
- **The full-screen street:** `src/components/Crossing.astro` and `src/scripts/crossing.ts`. The timing of the phone
  turning into it is in `src/scripts/hand-over.ts`
- **The dot that walks on after the street:** `src/scripts/walk.ts`. The evening it walks into is at the start of the
  story in `src/pages/index.astro`, and `--night` in `src/styles/site.css` sets how long it takes
- **The screens that answer the questions:** `src/components/Answer.astro`, shown below each question on phones and on one phone
  beside them on larger screens. `src/scripts/arrivals.ts` changes that phone's screen as you scroll
- **The note that gets encrypted:** `src/scripts/seal.ts` for the page, `src/scripts/sealing.ts` for the encryption.
  It all happens in the browser, and nothing is sent
- **"1 of 4" and its arrows on phones:** `src/components/Pager.astro` and `src/scripts/scrollers.ts`
- **How the menu steps aside while scrolling:** `src/scripts/nav.ts`
- **Naming your app at the end:** `src/scripts/yours.ts`. The name goes into the email's subject and nowhere else
- **The working pieces:** `src/components/pieces/`, with their behaviour in `src/scripts/pieces.ts`. Their
  words, places, fares and times come from the SoloSimple app and its content, so change both together
- **Page not found:** `src/pages/404.astro`
- **Colours:** the variables at the top of `src/styles/site.css`, most with a light and a dark value. An app's own
  colour is its `tint`, and `--ground` in the same file turns it into a background for both themes. On phones the browser's own
  bar has the first app's, written out as `top` in `src/pages/index.astro`, so change it when another app comes first

SoloSimple's screens are built in code, so they have no screenshots to replace. The screens in `src/assets/work/` are original
screenshots, 900 wide. So are the five in `src/assets/student/`. To replace one, keep the file name. XiClock's has a working
button drawn over its "Clock In" panel (`src/components/pieces/ClockIn.astro`), so move that too if the panel moves. Before adding a
screenshot, remove the phone's own status bar, any test-build label, anyone's personal details and any real business figures.
The sales on XiMobile's screen are samples, so a new screenshot needs samples too.

`public/preview.png` (1200 × 630) is the picture shown when someone shares the link.

## Get design and code advice

This repository has two Claude Code plugins of its own:

- [`portfolio-design-director`](plugins/portfolio-design-director/README.md) reviews the design,
  organizes the content, proposes redesigns and prepares award entries.
- [`portfolio-frontend-lead`](plugins/portfolio-frontend-lead/README.md) reviews the code, speed and
  accessibility, structures content in code, builds features and checks technical award readiness.

## Publish

The site is live at https://mohamadizzueddin.web.app, on Firebase Hosting's free plan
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

The old address, https://izzuddin-portfolio.web.app, is a second site in the same project. It holds no
files and redirects every page to the new address. Keep it, so that old links still work: Firebase
never lets a deleted site's name be used again.

If the address changes, update `site` in `astro.config.mjs`, and the site name and the redirect in
`firebase.json`.
