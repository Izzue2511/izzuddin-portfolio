---
name: award-readiness
description: "Checks whether the portfolio website is technically ready and eligible for The FWA, CSS Winner, the Webby Awards, the Awwwards Developer Award or CSS Design Awards innovation, and prepares the technical part of an entry. Use when the user mentions FWA, Favourite Website Awards, CSS Winner, Webby, Developer Award, or asks if the site is technically ready for awards. For design scoring and entry copy, use award-entry."
---

# Award readiness

Protect the owner's money. A site that fails on a juror's phone is not ready, however good the idea.

## 1. Load
From `${CLAUDE_PLUGIN_ROOT}/references/` (or two folders above this file), read `award-map.md` and
`engineering-bar.md`.

## 2. Check the rules now
Open the award's official page. Confirm eligibility, category, criteria, fee, deadline and refund rule.
Say what differs from the award map. Where a page is silent or unreadable, say "not found". Never fill
the gap from memory or from another award's rules.

## 3. Technical gate
Run **frontend-consult** on the live address, or use one from this conversation. Every line must pass:
- Budgets in `engineering-bar.md`
- Whole site usable by keyboard, with reduced motion and without JavaScript
- No errors, broken links or missing images
- Checked on a real iPhone and a real Android phone. Ask the owner; do not assume.

## 4. Go or no-go
Give one table for the awards asked about: **eligible, gate, fits its criteria, deadline, fee, verdict**.
Any "no" means wait, with the shortest path to "yes". An unknown stays "unknown" and blocks payment
until it is answered. Recommend one award to enter first.

## 5. Technical entry
Write for a juror who builds websites: the problem, the technique chosen, what was rejected and why, and
measured results. Credit libraries, fonts, templates and AI help wherever the form asks or it is
material. Keep to the form's limits and count the characters.

## Never
- Promise or predict a win, or display an award the site does not have
- Buy, trade or fake votes
- Submit, pay or accept terms without the owner's clear yes
