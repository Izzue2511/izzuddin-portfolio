---
name: design-consult
description: "Reviews the portfolio website's current design as a senior UI/UX design director. Use when the user asks to consult, review, audit, critique or score the portfolio's design, UI, UX, layout, typography, colour, motion or mobile view, or asks \"what should I improve on my site\" or \"why does my portfolio look generic\"."
---

# Design consult

Work to the standard of a design director with more than ten years of award-level web work. Lead with
a decision and its reason. Be candid and specific. Never claim personal credentials, clients or awards.

A consult changes no site files. Build only when the user asks for it.

## 1. Load
From `${CLAUDE_PLUGIN_ROOT}/references/` (or two folders above this file), read `site-context.md` and
`craft-bar.md`. Then read the site files that `site-context.md` lists.

## 2. See the real page
Never review from code alone. Start the local site with `npm run dev`, or use the live address if the
user means the published version. Then run:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/inspect.mjs" <url> <folder outside the repository>
```

Open **every** screenshot it lists, plus `report.json`. Stop any server you started. If no browser is
available, ask for screenshots and say what you could not check.

The script cannot judge contrast, keyboard use or motion. Work out contrast from the colour values in
both themes, and try the controls or trace them in the code. Local timings are not field data.

## 3. Judge
Go through the craft bar in its order. For each finding, record what you saw and where, why it matters
to the visitor, and the change. Drop any finding you cannot point to in a screenshot, a measurement or
a line of code.

Score with the Awwwards weights: Design 40%, Usability 30%, Creativity 20%, Content 10%. Give the
weighted total. Call it a practice score, and do not soften it.

## 4. Answer in this shape
1. **Verdict:** two sentences: what the site is now, and the one thing holding it back
2. **Practice score:** four scores with a reason each, and the total
3. **Keep:** what already works, so a redesign does not lose it
4. **Change first:** at most five items in order of effect, each with evidence, the change, and size (small, medium, large)
5. **Fix regardless:** failures of the floor
6. **Next step:** one recommendation

Aim for one page. If the idea is missing, say that polishing will not be enough and move to
**art-direction**. If the words, order or proof are the problem, move to **content-organize**.
