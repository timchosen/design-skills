# Plain HTML templates

One self-contained page per style. No build step, no framework: open any file in a browser.

| File | Style |
|---|---|
| `01-calm.html` | Calm commerce |
| `02-dark.html` | Dark precision |
| `03-gradient.html` | Gradient wave |
| `04-editorial.html` | Friendly editorial |
| `05-bold.html` | Bold blocks |
| `06-developer.html` | Developer split |
| `07-glass.html` | Soft glass |
| `08-enterprise.html` | Enterprise trust |
| `09-story.html` | Scroll story |
| `10-illustrated.html` | Illustrated |

Each file has:
- the Google Fonts link for its pairing,
- a `<style>` block: reset, shared mini-admin styles, reveal-on-scroll, reduced-motion rules, then the style's own CSS,
- the full homepage (nav with mobile `<details>` menu, hero, stats, features, migration, steps, use cases, developer block, pricing, FAQ, closing, footer),
- a small inline script for reveals (plus the pointer tilt in 07 and the count-up in 08),
- one image: `assets/product-screenshot.webp`.

The words are the DashCommerce example. Replace them, the image and the links, and keep `noindex` while the page is a test. To move a style into React, Vue, Svelte, WordPress or Webflow, see `../../references/stacks.md`.
