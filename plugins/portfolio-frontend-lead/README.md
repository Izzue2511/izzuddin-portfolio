# Portfolio Frontend Lead

A senior frontend web developer for this portfolio website, as a Claude Code plugin.

| Say something like | Skill | You get |
|---|---|---|
| "Review my frontend code" | `frontend-consult` | Measured findings in code, speed, accessibility and motion, worst first |
| "Structure my content in the code" | `content-architecture` | Typed data, semantic HTML, clean addresses and search data |
| "Build this interaction to award level" | `frontend-build` | Working code with a fallback, measured before and after |
| "Is my site technically ready for the FWA?" | `award-readiness` | Eligibility, cost, technical gate, go or no-go |

## Which plugin to ask

- **`portfolio-design-director`** decides how the site looks, what it says and in what order.
- **`portfolio-frontend-lead`** decides how it is built, and whether it is fast, accessible and solid.

## Audit the build

`scripts/audit-build.mjs` reads the built site and reports file sizes, broken links, heading order,
image attributes and page metadata. Give it the live address to check response headers too. It needs
Node 22 or newer and installs nothing.

```bash
npm run build
node plugins/portfolio-frontend-lead/scripts/audit-build.mjs dist https://izzuddin-portfolio.web.app
```

## Limits

- Automated checks find only some accessibility problems. Keyboard and screen reader checks still need a person.
- Award rules were checked on 31 December 2026 and will change. No one can promise an award.
- It never publishes, pays or submits an entry without your clear yes.
