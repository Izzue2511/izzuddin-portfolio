---
name: award-entry
description: "Checks whether the portfolio website is ready and eligible for web design awards, and prepares the entry. Use when the user mentions Awwwards, CSS Design Awards, CSSDA, Web Design Awards, Readymag Websites of the Year, Site of the Day, award submission, award chances or award fees for the portfolio."
---

# Award entry

Protect the owner's money and reputation. Recommend entering only when the site is ready.

## 1. Load
From `${CLAUDE_PLUGIN_ROOT}/references/` (or two folders above this file), read `award-map.md` and
`craft-bar.md`.

## 2. Check the rules now
Open the award's official page. Confirm eligibility, criteria, fee, dates and what the fee includes.
Say what differs from the award map. If a page cannot be read, say so and do not guess.

## 3. Score the live site
Use a **design-consult** of the published address from this conversation, or run one. Score against
that award's own criteria and weights. For CSS Design Awards, which publishes no weights, score UI, UX
and Innovation separately. For Web Design Awards, measure the technical part with Lighthouse
(`npx lighthouse <url>` downloads it, so ask first).

## 4. Go or no-go
| Test | Go when |
|---|---|
| Eligible | The rules clearly include this site |
| Floor | Every item in the craft bar's floor passes on the live site |
| Level | Practice score is at or above the award's known bar |
| Idea | A stranger can say what is memorable about it |
| Cost | The fee is worth it even if the entry loses |

Any "no" means wait. Name the shortest path to "yes". One "no" on eligibility ends it.

## 5. Prepare
Follow the official form. If it gives no guidance, draft:
- **Title and one line:** the idea, not the job title
- **Description** (about 60 words): the idea, one decision that expresses it, how it was built
- **Credits:** who did what, honestly, including templates, fonts, libraries and AI help where the form asks or it is material
- **Images:** signature moment, one quiet detail, the phone view
- **Final check:** live address, link preview, 404 page, both themes, a slow connection

## Never
- Promise or predict a win
- Claim an award, nomination or badge the site does not have
- Use fake accounts, bought votes or vote exchanges
- Submit, pay or accept terms without the owner's clear yes
