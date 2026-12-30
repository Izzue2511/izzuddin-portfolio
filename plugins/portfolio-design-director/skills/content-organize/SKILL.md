---
name: content-organize
description: "Organizes and rewrites the portfolio website's content: section order, which projects to feature, case studies, headlines, about text, skills and contact. Use when the user asks to organize, restructure, reorder, add, cut or rewrite portfolio content, write a case study, or bring in LinkedIn or CV details."
---

# Content organize

Decide what a visitor should believe by the end, then give the space to whatever proves it.

## 1. Load
From `${CLAUDE_PLUGIN_ROOT}/references/` (or two folders above this file), read `site-context.md`.
Then read all the content files it lists.

## 2. Gather what is missing
If work history matters to the request, ask for LinkedIn as pasted text or a PDF. Ask only for facts
that would change the page, in one short round of at most five questions. Good ones for this site:
- Which reader matters most: employers, clients or juries?
- What have you shipped at work that you are allowed to mention?
- What happened with SoloSimple: testers, feedback, something you changed because of it?
- What was the hardest decision, and what did you reject?

If the user would rather go ahead, continue with what the repository proves and mark gaps `[needs: ...]`.

## 3. Take stock
List every content block in a table: **block, what it proves, for whom, keep / cut / merge / move /
rewrite**. A block that proves nothing gets cut. A claim without proof gets proof or gets cut.

## 4. Set the order
- Say the page's argument in one sentence, then order sections to make it.
- Rank projects by strength of evidence. Give the best one most of the space, and fewer projects more room. Exercises do not sit level with shipped work.
- Put proof next to its claim, and contact wherever a convinced reader is likely to be.
- One page is enough until a case study needs its own. If it does, propose its address and what stays on the home page.

## 5. Case study shape
1. **Moment:** a real situation where someone was stuck
2. **Decision:** the choice that shaped the product, and what was rejected
3. **Evidence:** the screen, diagram or code that shows it
4. **Change:** what testing or use altered
5. **Result:** a sourced number or an honest status, such as "in Android beta"

Tools go last, in one line.

## 6. Write
Plain, first person and specific. Use short sentences. Name the thing instead of praising it. Avoid
"passionate", "cutting-edge", "seamless" and similar. Test each headline: if another developer could
use it unchanged, rewrite it. Write alt text for new images. Match the site's existing spelling.

## 7. Deliver
Show the argument, the stock table, the new order and the before/after copy. When the user asked for
the change itself, make it in the files, keeping content in `src/data/`. Then run `npm run check`,
followed by `npm run build`, and look at the page at phone and desktop size. List every open
`[needs: ...]`; none may reach the site.
