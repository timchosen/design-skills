# Plain HTML templates: portfolio styles

One self-contained homepage per style. No build step, no framework: open any file in a browser.

| File | Style |
|---|---|
| `01-swiss-case-study.html` | Swiss case study |
| `02-bento-studio.html` | Bento studio |
| `03-editorial-magazine.html` | Editorial magazine |
| `04-dark-3d-showcase.html` | Dark 3D showcase |
| `05-playful-scrapbook.html` | Playful scrapbook |
| `06-minimal-index.html` | Minimal index |

Each file has:
- the Google Fonts link for its pairing and `noindex` while it is a test page,
- one `<style>` block: reset, reveal-on-scroll, reduced-motion rules, drawn project screens, then the style's own CSS,
- a full homepage: nav with a `<details>` mobile menu and availability or call-to-action, hero, selected work (role, year, one-line outcome), a featured case study, about, services or process, notes, contact and footer,
- a small inline script for reveals (06 adds the hover preview on pointer devices; without it the second project's preview shows).

Mara Lindqvist, her projects, team sizes and the email address are made up, and every project screen is a CSS drawing standing in for real work. Replace them all before launch; don't add client logos or quotes without permission.

To move a style into React, Vue, Svelte, Astro, WordPress or Webflow, see [`../../../saas-landing-styles/references/stacks.md`](../../../saas-landing-styles/references/stacks.md).
