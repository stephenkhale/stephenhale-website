# Archived pages

Old pages taken off stephenhale.com on 2026-11-14. They're kept here (outside
`src/`, so they aren't built into the site) in case they're wanted again.

| Page | Old URL | Layout |
|---|---|---|
| `pages/resume-old.htm` | `/resume-old` | Updated |
| `pages/finance-calculator.htm` | `/finance-calculator` | Updated |
| `pages/experiment-es6-snake.htm` | `/experiment/es6-snake` | Updated |
| `pages/solar/solar-calculator.htm` | `/solar/calculator` (was already not loading) | Empty |

`website-theme/` mirrors the theme folder: the pages plus the layouts
(`Legacy`, `Updated`, `Empty`), partials (`sidebar`, `google-analytics`) and
content (`resume/`) that only these pages used. Their CSS/JS is still in the
theme's `assets/` folder.

**To restore a page:** move it and the layout/partials/content it uses back
into `src/themes/website-theme/`, then push and deploy.

`rendered/` holds the HTML each page served on 2026-11-14, as a snapshot. The
snapshots link to stylesheets on the live site, so they may look unstyled
when opened locally.
