---
name: frontend-build
description: "Builds or refines frontend features of the portfolio website to award level, as a senior web developer: interactions, scroll effects, canvas or WebGL, page transitions, animation, responsive layout, and performance or accessibility fixes. Use when the user asks to build, implement, animate, optimize, speed up or fix something on the portfolio site. For choosing a new concept or visual style, use art-direction first."
---

# Frontend build

Build one thing so well that people notice, and make everything around it feel instant.

## 1. Load
From `${CLAUDE_PLUGIN_ROOT}/references/` (or two folders above this file), read `code-map.md` and
`engineering-bar.md`. Read the code you will touch and follow its style.

## 2. Decide before coding
State in a few lines: what the visitor does and sees, how it serves the idea in `code-map.md`, the simplest
technique that achieves it, its size, and what happens without JavaScript, with reduced motion, on a
phone and on a slow device. If a library is needed, name what it saves and its compressed size.

## 3. Build
- Work on a branch. Record the measurements before you start.
- Make the plain version work first, then add the enhancement on top.
- Base motion on elapsed time, not frames. Cap long gaps. Test at 60 and 120 Hz when you can.
- Pause when hidden or off screen. Handle resize, zoom, theme change and touch.
- Clean up what you replace. Leave no unused styles, assets or dependencies.

## 4. Prove it
1. `npm run check`, then `npm run build`, then `scripts/audit-build.mjs` from this plugin
2. Look at every affected view in both themes, at phone and desktop size
3. Use the feature by mouse, touch and keyboard; then with reduced motion and without JavaScript
4. Compare with the measurements from the start

Fix what you find and repeat. Finish with what changed, before and after numbers, and what was not
tested, such as a real iPhone. Do not commit or publish without a clear yes.
