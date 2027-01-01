# Site context

## Where the truth lives
Read these files each time. Do not rely on a remembered copy.

| What | Where |
|---|---|
| Name and contact links | `src/data/profile.ts` |
| SoloSimple's six features and facts, student projects | `src/data/projects.ts` |
| The story of why SoloSimple exists | `src/data/story.ts` |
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
- One static Astro page. Its idea is "Pick an app. Pick it up.": one phone holds the best apps, turns to face the visitor, and runs SoloSimple's six main features (`src/components/pieces/`, `src/scripts/pieces.ts`, no library). It lies on the table at first, is picked up, and turns around to come back as the next app. On larger screens, scrolling through the list picks the app, so nobody has to discover that rows can be pointed at. Pointing, clicking and the keyboard work too. With a mouse, the phone can also be dragged, turned over and thrown, and comes back as the next app (`src/scripts/grab.ts`). That's an extra: nothing may depend on it. The list is short on purpose: six SoloSimple features, three work apps and one free place. With 20 equal steps, reviewers found that the best ones got lost, and a normal mouse wheel skipped some. The last free place is for the visitor's app. Protect that idea and spend new effort inside it.
- The signature moment is the street at full size (`src/components/Crossing.astro`): the phone beside the list lies flat, opens the street and grows into the whole screen, the visitor is the white dot, scrolling walks them across and the scooters go around them. It happens only once, on that one phone: never show the street earlier on the page, and never add a second phone for it on larger screens. It builds to a peak: the lanes fill up on the way across and the lights get brighter, so the last steps are the hardest. Riders differ in what they carry, their helmets and their shade, because reviewers found that identical scooters looked like a pattern. Its headline has a strip of its own that no scooter crosses, because the words promise exactly that. One line under "Slow and steady." says that this is SoloSimple's advice for scooter traffic in Vietnam. Keep it: without it, visitors didn't know what the street has to do with the apps.
- The dot ties the page together after the street, because reviewers found that the later sections felt separate. It walks on into the night scene that opens the story, along a path from Hanoi to Saigon that counts the days of the trip, and arrives at "Yes, I can." Then it goes beside the page in windows at least 1101 px wide, where the margin has room for it and its label, and ends in the free place for the visitor's app. Narrower windows only show it again at the end: a dot without its label looked like a mistake. It is one dot on one way: don't add a second one, or other decoration that follows the scroll.
- "Can I do this alone?" tells why the owner built SoloSimple, in the owner's own terms: to give people the confidence to travel solo, especially the first time. The words before the questions name what the six features above already show: preparing, planning, rides within a budget, and travel for Muslims. Only three questions follow, each answered by a screen of the app: no signal, scams, and phrases for talking with people. There were eight at first. The owner had the safety check-in removed, then agreed to cut the four that repeated the six features, which reviewers named as the page's weakest point: don't bring them back. A story from a real tester is still missing: `[needs: what a tester struggled with, and what changed]`.
- Every count and phrase in the story, and every fare on the six screens, comes from the app's content pack (`solosimple-content/vietnam/`). Check it there before changing one. The app compares rides and then opens the ride app: never write that it books a ride itself, follows buses live or shows live prices.
- The owner chose SoloSimple's six main features, in this order: home, trip planning, the pre-trip checklist, health preparation, getting around (metro and bus), and halal places with mosques. Earlier versions showed smaller tools instead (checking a price, meeting the driver, asking in Vietnamese, going out at night), and the owner asked for those to go. The owner also had the Vietnamese sentences for feeling unwell taken off the page: leave health sentences out. Ask before changing the six.
- The six screens use the app's own words, places, fares and times, on one example trip (`src/data/trip.ts`, `src/data/rides.ts`). Check the app before changing them. Leave out anything that expires soon.
- In the apps' part of the page, the app that's open fills the whole window with its `tint`, spreading from the phone. Reviewers didn't find the neutral first screen memorable. Dark ink has to stay readable on every tint, and light ink on its dark version, so measure both when adding an app. SoloSimple's six tints are one family from lime to green, so that the colour only changes completely when the app does. "Your app" has no colour, because nobody has made it yet, and the street opens from there without a seam. On phones the last work app's colour runs on behind the phone until the street covers it. After the street, the page keeps to the street's own colours: dark green, lime, cream, and the orange of the scooters. There are two exceptions: "More apps" takes the colour of the picked app, and the end takes a colour only once the visitor names their app. Sections differ in layout, not in colour: the story's question at night, a lime wall with the note that gets encrypted, a home screen of icons in the picked app's colour, the photo edge to edge with jobs and studies beside it, and a plain end that waits for a name. A section of questions and answers was cut because reviewers found that the page turned ordinary after the street; keep any proof beside the claim it supports. Two mistakes to avoid: a tilted phone with a glow in every section (reviewers called it a template), and a new colour for every section (reviewers called it several sites).
- Hup Soon: name only bulk-buy offers, live delivery tracking and e-wallet payment. It has no figure except its downloads on Google Play. Ask the owner before adding a feature or a figure.
- "Under the glass" shows one fact instead of stating many: the visitor's own note is encrypted as they type. The crossing advice spoken aloud, a dot for every test and emptying signal bars stood beside it before. They went because reviewers found the second half too busy, and the story now says what they said. The encryption is real and happens in the page: never replace it with a fake animation, and never send the note anywhere.
- Zetrix Wallet+, Petsmore and XiMobile are in the main list. Maju Home was there before, but reviewers called its screen a grey wall of boxes. The other eleven, with the student work, are under "More apps", after the note: icons like a phone's home screen, with one phone that shows the app that's picked, and that app's colour edge to edge. A dark panel in a cream section was there before, and reviewers found it the plainest part of the page. Work comes first, by downloads, so the phone never opens on student work. The whole section has to fit in a window 768 px high. Equal cards were tried first, then a plain list with a small picture, and reviewers called both a dip in energy. Icons that opened a small, cut-off screenshot came next, and promised more than they showed. Three large pictures above the icons repeated the phone once more and made the page long. Letters in place of missing icons looked unfinished, so four icons were drawn from the apps' screens: `[needs: the real icons of MechanicPro, Street Food, XP Fit and Sleepy, if there are any]`. Never write that an icon opens the app: it shows a picture of it. The owner asked for a link to Google Play or to the Figma file beside each app that has one. HomeCampus links to its design file only, never to its code.
- In the main list, SoloSimple is one large entry with its six features as short rows under it, and the three work apps have larger rows. Reviewers thought that the client work looked secondary and came too late, so the six features also take a shorter part of the scroll.
- XiMobile's 20% was read by the owner from the graph of reported bugs in Google Play Console, from when they started on the app until their fixes were out, and the page says so. No dates or exact counts are known: don't add any. Petsmore has no figure except its downloads on Google Play: an earlier "18% more renewals" was a guess by the owner, so it was taken off the page. Never put it back, and never show a figure that nobody measured.
- Zetrix Wallet+ shows the chat screen of a test build with test accounts, and the page says so. It replaced the home screen, whose small test balance looked odd. The owner built that chat and agreed to say so. Claim nothing else there without asking. Show the apps as clean screens, never as banners. Before adding an app to the main list, take one out.
- At the end the visitor can name their own app. The name becomes the icon, its colour and the email's subject, and is not sent or kept anywhere.
- Keep the page complete without JavaScript, the street stoppable, and still under reduced motion. Say what any new script costs.
- Light and dark themes both ship. Review and design both.
- Content belongs in `src/data/`. Move copy there when it repeats or grows.
