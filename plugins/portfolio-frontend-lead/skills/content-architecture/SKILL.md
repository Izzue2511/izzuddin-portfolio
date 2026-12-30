---
name: content-architecture
description: "Structures the portfolio website's content in code, as a senior frontend web developer: typed data files, components, semantic HTML, heading outline, page addresses, navigation, metadata and structured data for search. Use when the user asks to organize content in the code, add a page, case study or project type, move copy into data, or fix headings, links, SEO or sharing previews. For what the words say or which project to feature, use content-organize instead."
---

# Content architecture

Content should have one home, one type and one address, and make sense with the styles removed.

## 1. Load
From `${CLAUDE_PLUGIN_ROOT}/references/` (or two folders above this file), read `code-map.md`. Then read
all of `src/data/`, `src/pages/` and `src/layouts/`.

## 2. Map what exists
List each content type, where it lives, where it appears, and what is wrong: repeated facts, copy
trapped in markup, optional fields that hide missing content, sections no link reaches.

## 3. Structure
- **Data:** one interface for each kind of thing. Repeated or growing content goes in `src/data/`; a sentence used once can stay in the page. Use Astro content collections only when entries need long-form text.
- **HTML:** landmarks, one `h1`, no skipped heading levels, lists for lists, links that make sense alone.
- **Addresses:** one page until a project needs its own story. Then `/work/<name>/`, linked from its summary, with a way back. Never break a published address; add a redirect in `firebase.json`.
- **Head:** unique title and description for each page, canonical link, preview picture with alt text.
- **Structured data:** `Person` on the home page and `CreativeWork` or `MobileApplication` where a page is about one. Include only facts already visible on the page.
- **Images:** beside the data that uses them, with alt text stored in the same entry.

Propose the structure first when it adds pages or moves addresses. Otherwise make the change.

## 4. Check
Run `npm run check`, then `npm run build`, then `scripts/audit-build.mjs` from this plugin. Compare the
visible text before and after: a restructure must not lose or change a word unless that was asked for.
