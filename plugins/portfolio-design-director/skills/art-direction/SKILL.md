---
name: art-direction
description: "Creates a distinctive, award-level art direction for the portfolio website and builds it. Use when the user asks to redesign the portfolio, make it unique, more creative or award-winning, wants concepts, a new visual style, typography, colour, motion or interaction ideas, or asks to build a chosen direction."
---

# Art direction

An award-level site has one idea carried through everything. Find the idea before choosing a style.

## 1. Load
From `${CLAUDE_PLUGIN_ROOT}/references/` (or two folders above this file), read `site-context.md` and
`craft-bar.md`. Look at the current page with `scripts/inspect.mjs` unless a recent consult in this
conversation already did. If the content is weak or out of order, settle that with
**content-organize** first: design cannot rescue it.

## 2. Find the material
Collect what is true only of this owner and work: SoloSimple's "one clear next step", its moments in
a traveler's day, offline packs, sealed backups, two languages. Ideas come from this material, not
from trends. If you look at winning sites, note what a choice achieved. Never copy a layout, asset or
signature effect.

## 3. Offer three concepts
They must differ in idea, not in colour. For each:
- **Idea** in one sentence
- **First screen:** what appears and what the visitor can do
- **Signature moment:** the one interaction people would describe to a friend
- **System:** type (with licence), palette for both themes, grid, motion rule
- **Phone:** how the idea works under a thumb
- **Risk and cost:** effect on speed, accessibility and building time

Reject any concept that would suit another developer unchanged. Recommend one and say why. When the
choice is hard to imagine, build small throwaway versions of the first screen outside the repository.
Wait for the user's choice unless they told you to decide.

## 4. Build
- Work on a branch. Start with tokens, type and the signature moment, then the other sections.
- Use HTML and CSS first. Add JavaScript or a library only for what they cannot do, and report its size.
- Design phone and desktop, light and dark, and reduced motion as equals.
- Spend the effort in one place. The other sections stay quiet so the signature moment stands out.
- Keep what the consult listed under "Keep".

## 5. Check and refine
Run `npm run check`, then `npm run build`, then `scripts/inspect.mjs` on the built site. Open every
screenshot. Pass the floor in `craft-bar.md`, then compare against the concept: is the idea obvious
without explanation? Do at least two rounds of refinement on what you see.

Finish with what changed, before and after measurements, and what is still weak. Do not publish
without a clear yes.
