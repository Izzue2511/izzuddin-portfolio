# Code map

Read the files each time. Do not rely on a remembered copy.

| Part | Where |
|---|---|
| Content as typed data | `src/data/` |
| Pages | `src/pages/` |
| Shared head and page shell | `src/layouts/Page.astro` |
| The phone, how scrolling picks an app and how it opens | `src/components/Device.astro`, `src/scripts/stage.ts` |
| Dragging, turning over and throwing that phone with a mouse | `src/scripts/grab.ts`, used by `stage.ts` |
| The phone beside the list turning into the street | `src/scripts/hand-over.ts`, used by `stage.ts` and `crossing.ts` |
| SoloSimple's six working screens (`SoloHome`, `Trip`, `Checklist`, `Health`, `Around`, `Halal`) | `src/components/pieces/`, `src/scripts/pieces.ts` |
| What those screens show: the example trip, and the metro and bus lines | `src/data/trip.ts`, `src/data/rides.ts` |
| The full-screen street, walked by scrolling | `src/components/Crossing.astro`, `src/scripts/crossing.ts` |
| The dot that walks on after the street, to the end of the page | `src/scripts/walk.ts` |
| The questions of the story, and the phone that answers them | `src/data/story.ts`, `src/components/Answer.astro`, `src/scripts/arrivals.ts` |
| XiClock's working "Clock In" panel, drawn over its screenshot | `src/components/pieces/ClockIn.astro`, `src/scripts/pieces.ts` |
| The note that is encrypted in the page | `src/scripts/seal.ts` for the page, `src/scripts/sealing.ts` for the encryption |
| Naming the visitor's app at the end | `src/scripts/yours.ts` |
| The menu: scrolls away with the headline, then hides going down and returns going up | `src/scripts/nav.ts` |
| Rows that scroll sideways: position, arrows and keyboard focus | `src/components/Pager.astro`, `src/scripts/scrollers.ts` |
| All styles, with tokens at the top | `src/styles/site.css` |
| Source images | `src/assets/` |
| Hosting headers | `firebase.json` |
| Commands and publishing | `README.md` |

Live site: https://izzuddin-portfolio.web.app

## Decisions to respect
- Keep `animation-timeline` in a rule with its own selector. The minifier folds it into `animation`, which browsers reject.
- The street reads the scroll position and never takes it over. It stops drawing off screen, has a stop button, and is a still picture under reduced motion. Its cost, measured in desktop Chrome at phone size with the CPU slowed 4x: 1.8 ms a frame, 3.6 ms at the 95th percentile.
- Anything a script reveals must already have its place in the HTML. Adding the pager from a script moved the page on slow phones.
- Sections after the street use `content-visibility: auto`. They look empty in full-page screenshots taken without scrolling. Their estimated heights (`--likely` in `site.css`) must stay close to the real ones, or links to a section land in the wrong place. Measure them again after changing a section's content. Measuring anything inside one of them makes the browser lay it out, and load its fonts: until it's near the window, scripts may only measure the section itself.
- Two phones look like one at the hand-over: the one beside the list and the one the street draws. They must match in size and place when one replaces the other. `hand-over.ts` works that out, and its timing has to match the overlap of the two sections in the stylesheets.
- Resize the street's window and the phone's rim with `clip-path`, never with `inset` or `width`. Browsers count those as the page jumping.
- Every place in the list gets a part of the scroll larger than one click of a mouse wheel (`STEP` in `stage.ts`), so that none is skipped. SoloSimple's six get a shorter part than the rest (`SHORT`), so that the work apps come sooner. The chosen row must also stay inside the window while its part lasts: check this at 1024 × 768, where the list is tallest. Test it with single wheel clicks of 100 px and more, never only with small steps.
- In the full-size street, the dot passes only between whole words. Splitting a word made the headline look misspelled.
- In the street, scooters are kept apart, and away from the dot, by `untangle` in `crossing.ts`. It limits how fast it may push and turn a scooter, because without those limits they jump. They also slow down behind others early enough not to bunch up, and the dot waits instead of stepping into a scooter beside it. After a change, measure overlaps, bunching and sudden moves over several minutes of traffic, never only in one picture.
- On small windows the street's phone rises from below, lying down. `crossing.ts` tilts it with `--tilt`, and stands it up as it fills the screen. Its near end is then wider than the window, so `.crossing` clips it sideways. Without that, the whole page scrolls sideways on phones. Lying down it also looks shorter, so `--raise` lifts it towards the text above.
- `part()` in `crossing.ts` moves the headline's words aside for the dot, and keeps them inside the page margin.
- The note under the glass uses the browser's own encryption (HKDF-SHA256, then AES-256-GCM), which exists only on a secure address or on localhost. Anywhere else, and without JavaScript, the example from `src/data/projects.ts` stays. The page has its own salt and label: never copy the app's into this public repository.
- The icons under "More apps" are radio buttons in labels, so picking one works without JavaScript and with the arrow keys. All eleven phones and texts are in the same grid cells, and only the picked one is visible, so nothing moves when another is picked. The colour behind them is a layer of the picked `li` (`::before`), clipped to a circle that grows from the phone.
- `walk.ts` draws one dot in front of the page, fixed to the window, and only reads the scroll position. At the end of the street it takes the place of the street's own dot in the same frame (`.you.left`), so the two must match in size and place. After a jump over the street, sections still find their heights, so it keeps measuring until they stand still. Under reduced motion and without JavaScript there is no dot, and the evening is a still picture.
- `--ground` in `site.css` is the only place that turns an app's `--tint` into a background. Use it for every new area in an app's colour. "More apps" and the footer also have a solid background under the coloured layer. Keep it: contrast tools read only the solid colour.
- On phones, `.crossing` continues the colour of the work app in view (`--now`, set by `scrollers.ts`). Put space between the apps and the street inside `.work` or `.crossing`, never in `.stage`: its own colour showed there as a strip.
- Keep `animation-timeline` and `animation-range` in a rule of their own. The minifier folds them into the `animation` shorthand otherwise, and browsers reject that.
- `@keyframes` names are shared by the whole page, like class names. Search for a name before using it.
- While the street opens, `crossing.ts` sets `--gone` on the stage. The words beside the phone and the clock on it fade with it, so that the street never cuts through them. The other app icons fade earlier, with `--flat`, while the phone lies down.
- The pictures beside the list are drawn ahead in `load` in `stage.ts`, and shown together with the phone (`decoding = 'sync'`). Without that, a busy computer showed an empty phone for about half a second.
- The phone's working screens have their own short class names, such as `.card` and `.big`, and `.tile` belongs to the wall of facts. Styles in `site.css` reach them all, so search `src` for a name before using it for something new.
- `src/data/rides.ts` is separate from `src/data/trip.ts` because the browser needs it to work out a ride. Keep everything else in `trip.ts`, which is only used while building.
- A button with `data-open` inside a phone screen opens another place in the list, so the home screen leads to the other features. `stage.ts` handles it.
- On phones, SoloSimple's six screens are all in one row, so `.piece` uses `content-visibility: auto` there, for a quicker first paint. After loading, `pieces.ts` draws the other screens one by one. Without that second step, a fast swipe showed an empty screen for a few frames.
- A row in the list keeps its height when it is chosen. Without that, the list twitches as scrolling changes the app.
- The clock over a work screenshot takes its colour from `lightTop` in `src/data/work.ts`, never from the page's theme.
- Static Astro, no framework runtime. Interaction is plain TypeScript.
- The idea is "Pick an app. Pick it up." Engineering serves it.
- Run `npm run check` and `npm run build` one after the other. They share a cache and fail together.
- `git push` does not publish. Publishing is a separate step that needs the owner's yes.
- Facts about jobs, results and clients come only from the owner. Never invent or round them up.

## Looking at the page
`plugins/portfolio-design-director/scripts/inspect.mjs <url> <folder>` takes screenshots and measures
loading in six views. If that plugin is missing, use the browser tools available, or say what you
could not see.
