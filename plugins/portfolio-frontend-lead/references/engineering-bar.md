# Engineering bar

Budgets and rules for this site. The Core Web Vitals and WCAG lines are published standards. The rest
are working budgets set for this project.

## Budgets
| Measure | Limit |
|---|---|
| Largest Contentful Paint | 2.5 s |
| Interaction to Next Paint | 200 ms |
| Cumulative Layout Shift | 0.1 |
| JavaScript on first load, compressed | 30 KB; justify anything above 10 KB |
| CSS, compressed | 15 KB |
| First load in all | 300 KB on a phone |
| Animation work each frame | under 8 ms on a mid-range phone |

A budget may be broken for an idea that earns it. Say so, with the number.

## Always
- **HTML first.** Content and links work before any script runs. Use the native element before ARIA.
- **Motion.** Prefer CSS, then the Web Animations API, then canvas, then a library. Animate `transform` and `opacity`. Stop work that is off screen. Honour `prefers-reduced-motion`. Anything that moves by itself for more than five seconds needs a stop control.
- **Scroll.** Never take over scrolling. Read it, do not replace it.
- **Images.** Width and height set, sized for their slot, modern format, lazy below the first screen, never lazy for the largest first-screen image.
- **Fonts.** Self-hosted WOFF2, few weights, preload only what the first screen needs.
- **Accessibility.** WCAG 2.2 AA: keyboard, visible focus, 4.5:1 text contrast, 24 px targets, names on every control.
- **Browsers.** Current Chrome, Edge, Firefox and Safari, including iPhone. New CSS needs a sensible fallback.
- **Code.** Typed, small modules, no dead code, no dependency that a few lines replace.

## What technical juries notice
Work that feels immediate, survives a slow phone, stays smooth while scrolling, and has care in places
few people look: focus states, no-script view, resizing in the middle of an animation, the 404 page.
A heavy 3D scene on a slow page is not craft.
