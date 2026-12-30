# Portfolio Design Director

A senior UI/UX design director for this portfolio website, as a Claude Code plugin.

| Say something like | Skill | You get |
|---|---|---|
| "Consult me on my portfolio design" | `design-consult` | A review of the rendered site, practice scores and the few changes that matter most |
| "Organize my portfolio content" | `content-organize` | What to keep, cut, move and rewrite, using only facts you can back up |
| "Give me an award-level redesign" | `art-direction` | Three different concepts, one recommendation, then a working build |
| "Is my site ready for Awwwards?" | `award-entry` | Eligibility, cost, go or no-go, and a draft entry |

You can also call one directly, for example `/portfolio-design-director:design-consult`.

## Measure the site

`scripts/inspect.mjs` opens a page in Chrome or Edge, takes screenshots at phone, tablet and desktop
sizes in light and dark, and measures loading, layout shift, overflow and small tap targets.
It needs Node 22 or newer and installs nothing.

```bash
node plugins/portfolio-design-director/scripts/inspect.mjs http://localhost:4321 <output-folder>
```

## Limits

- LinkedIn blocks automated reading. Paste the profile text, or save it as a PDF and share that.
- Scores are practice scores. No one can promise an award.
- Award rules were checked on 31 December 2026 and will change. The plugin checks them again before advising you to pay.
- Readymag's award appears to be only for sites built in Readymag. This site is built with Astro.
- It never submits an entry, pays a fee or publishes the site without your clear yes.
