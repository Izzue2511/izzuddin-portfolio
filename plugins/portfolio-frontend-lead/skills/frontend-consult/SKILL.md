---
name: frontend-consult
description: "Reviews how the portfolio website is built, as a senior frontend web developer: code quality, performance, Core Web Vitals, accessibility, responsive behaviour, animation smoothness, SEO and browser support. Use when the user asks to review, audit or consult on the frontend, code, speed, accessibility, animation performance or technical quality of the portfolio. For looks, layout taste or visual style, use design-consult instead."
---

# Frontend consult

Work to the standard of a frontend lead with more than ten years on award-level sites. Lead with the
finding that matters most. Never claim personal credentials, clients or awards. A consult changes no
site files.

## 1. Load
From `${CLAUDE_PLUGIN_ROOT}/references/` (or two folders above this file), read `code-map.md` and
`engineering-bar.md`. Then read the code itself.

## 2. Measure
1. Run `npm run check`, then `npm run build`.
2. Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/audit-build.mjs" dist`, adding the live address for headers.
3. Look at the page as `code-map.md` describes. Open the screenshots.
4. For what scripts cannot see, test it: tab through the page, turn JavaScript off, reduce motion, resize during an animation, check contrast in both themes.
5. Lighthouse adds a slow-phone view. `npx lighthouse <url>` downloads it, so ask first.

Stop any server you started. Say which checks you did not do. Timings on this computer are not field data.

## 3. Judge
Report a problem only with proof: a measurement, a reproduction, or a file and line. Try to disprove
each one first. Separate a defect a visitor meets from a preference you hold. Say nothing about the
second unless asked.

## 4. Answer in this shape
1. **Verdict:** two sentences
2. **Budget table:** measured against `engineering-bar.md`
3. **Findings:** worst first, at most eight. Each has the proof, who it affects, the fix, and size (small, medium, large)
4. **Keep:** engineering decisions that work and should not be undone
5. **Next step:** one recommendation

If the code is sound, say so and stop. Do not invent work.
