# Hardware HTML templates

One self-contained homepage per hardware style. No build step, no framework: open any file in a browser.

| File | Style |
|---|---|
| `01-pure-product.html` | Pure product |
| `02-spec-sheet.html` | Spec sheet |
| `03-dark-cinematic.html` | Dark cinematic |
| `04-bold-dtc.html` | Bold DTC |
| `05-exploded-view.html` | Exploded view |
| `06-home-editorial.html` | Home editorial |

Each file has:
- the Google Fonts link for its pairing and a `noindex` robots tag (remove it when the page goes live),
- one `<style>` block: reset, reveal-on-scroll, reduced-motion rules, then the style's own CSS,
- a full product homepage: sticky nav with a `<details>` mobile menu, hero, highlights, how it works, specs table, rooms or use cases, a buy block, FAQ, closing call to action and footer,
- a small inline script for scroll reveals (plus the part index in `05-exploded-view.html`),
- the product drawn in CSS, so there are no image files. Replace the drawings with real renders or photography.

Motion is CSS-first and switches off with `prefers-reduced-motion`. Content stays visible without JavaScript.

**The brand (Novu Air), specs, prices, offers, test notes and copy are all made up. Replace them.** Placeholder prices and terms are labelled as placeholders on the page.

To move a style into React, Vue, Svelte, Astro, WordPress, Webflow or Shopify, see [`../../../saas-landing-styles/references/stacks.md`](../../../saas-landing-styles/references/stacks.md).
