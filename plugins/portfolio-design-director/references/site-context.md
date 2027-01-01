# Site context

## Where the truth lives
Read these files each time. Do not rely on a remembered copy.

| What | Where |
|---|---|
| Name and contact links | `src/data/profile.ts` |
| SoloSimple moments and facts, student projects | `src/data/projects.ts` |
| Work apps, jobs and education | `src/data/work.ts` |
| Page structure and remaining copy | `src/pages/index.astro` |
| Colour, type and layout | `src/styles/site.css` |
| The phone and the working pieces | `src/components/Device.astro`, `src/components/pieces/`, `src/scripts/` |
| App screenshots | `src/assets/` |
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
- One static Astro page. Its idea is "Pick an app. Pick it up.": one phone holds the best apps, turns to face the visitor, and runs SoloSimple's six main features (`src/components/pieces/`, `src/scripts/pieces.ts`, no library). It lies on the table at first, is picked up, and turns around to come back as the next app. On larger screens, scrolling through the list picks the app, so nobody has to discover that rows can be pointed at. Pointing, clicking and the keyboard work too. The list is short on purpose: six SoloSimple features, three work apps and one free place. With 20 equal steps, reviewers found that the best ones got lost, and a normal mouse wheel skipped some. The last free place is for the visitor's app. Protect that idea and spend new effort inside it.
- The signature moment is the street at full size (`src/components/Crossing.astro`): the phone beside the list lies flat, opens the street and grows into the whole screen, the visitor is the white dot, scrolling walks them across and the scooters go around them. It happens only once, on that one phone: never show the street earlier on the page, and never add a second phone for it on larger screens. Its headline has a strip of its own that no scooter crosses, because the words promise exactly that. One line under "Slow and steady." says that this is SoloSimple's advice for scooter traffic in Vietnam. Keep it: without it, visitors didn't know what the street has to do with the apps.
- The dot ties the page together after the street, because reviewers found that the later sections felt separate. It walks on into the evening at the start of the check-in story, its light runs out as the time to check in passes, and the check-in is missed. Once the contact hears that the traveler is safe, it comes back, goes beside the page on large windows, and ends in the free place for the visitor's app. It is one dot on one way: don't add a second one, or other decoration that follows the scroll.
- "Who notices if you don't come back?" tells one real decision, from `solosimple-backend/docs/adr/` 0002 and 0003. The messages on the phone are what the server sends, and they arrive one by one as the reader reaches each step. On phones each one appears beside its step. A story from a real tester is still missing: `[needs: what a tester struggled with, and what changed]`.
- The owner chose SoloSimple's six main features, in this order: home, trip planning, the pre-trip checklist, health preparation, getting around (metro and bus), and halal places with mosques. Earlier versions showed smaller tools instead (checking a price, meeting the driver, asking in Vietnamese, going out at night), and the owner asked for those to go. Ask before changing the six.
- The six screens use the app's own words, places, fares and times, on one example trip (`src/data/trip.ts`, `src/data/rides.ts`). Check the app before changing them. Leave out anything that expires, such as a free-fare period.
- The apps' part of the page stays neutral, and each app colours the room behind the phone through its `tint`. After the street, the page keeps to the street's own colours: dark green, lime, cream, and the orange of the scooters. Sections differ in layout, not in colour: the check-in story at night, a lime wall where each fact shows itself, a dark green home screen of icons, the photo edge to edge with jobs and studies beside it, and flat lime at the end. A section of questions and answers was cut because reviewers found that the page turned ordinary after the street; keep any proof beside the claim it supports. Two mistakes to avoid: a tilted phone with a glow in every section (reviewers called it a template), and a new colour for every section (reviewers called it several sites).
- Hup Soon: name only bulk-buy offers, live delivery tracking and e-wallet payment. It has no figure. Ask the owner before adding a feature or a figure.
- The wall of facts ("Under the glass") shows each fact instead of stating it. The visitor's own note is encrypted as they type, the crossing advice is spoken in both languages, every test is a dot, and the signal bars empty. Large numbers in mostly empty cells were tried first, and reviewers said that the energy dropped there. The encryption is real and happens in the page: never replace it with a fake animation, and never send the note anywhere.
- Zetrix Wallet+, Petsmore and XiMobile are in the main list. Maju Home was there before, but reviewers called its screen a grey wall of boxes. The other eleven, with the student work, are under "More apps", after the wall of facts: three large ones with a claim each (MechanicPro, XiClock, Apple Baby House), whose phones are picked up as they come into view, then eight icons on a dark panel, like a phone's home screen, with one phone in front that shows the app that's picked. Equal cards were tried first, then a plain list with a small picture, and reviewers called both a dip in energy. Icons that opened a small, cut-off screenshot came next, and promised more than they showed. Never write that an icon opens the app: it shows a picture of it.
- In the main list, the three work apps have larger rows than SoloSimple's six features, because reviewers thought that the client work looked secondary.
- The figures of Petsmore (18%) and XiMobile (20%) were read by the owner from graphs of user engagement and reported bugs in Google Play Console, from when they started on the app until their changes were out. The page says so under each one. No dates or exact counts are known: don't add any.
- Zetrix Wallet+ shows a test build with a test account, and the page says so. It still lacks a statement of what the owner built: `[needs: one thing the owner built there and may share]`. Show the apps as clean screens, never as banners. Before adding an app to the main list or to the large ones, take one out.
- At the end the visitor can name their own app. The name becomes the icon, its colour and the email's subject, and is not sent or kept anywhere.
- Keep the page complete without JavaScript, the street stoppable, and still under reduced motion. Say what any new script costs.
- Light and dark themes both ship. Review and design both.
- Content belongs in `src/data/`. Move copy there when it repeats or grows.
