# AI startup HTML templates

One self-contained homepage per style. No build step, no framework: open any file in a browser.

| File | Style | Built on SaaS template |
|---|---|---|
| `01-dark-precision-ai.html` | Dark precision, AI | `02-dark.html` |
| `02-gradient-wave-ai.html` | Gradient wave, AI | `03-gradient.html` |
| `03-developer-split-ai.html` | Developer split, AI | `06-developer.html` |
| `04-soft-glass-ai.html` | Soft glass, AI | `07-glass.html` |
| `05-calm-commerce-ai.html` | Calm commerce, AI | `01-calm.html` |
| `06-enterprise-trust-ai.html` | Enterprise trust, AI | `08-enterprise.html` |

Each page keeps its SaaS base's fonts, colours, menu (with a `<details>` mobile menu) and section system, and replaces the product screenshots with AI visuals:

- **Hero:** the approved sample from the style board: run trace with approval card (01), prompt with streamed, cited answer (02), terminal run with progress meter (03), model core linking invoice and payment (04), animated invoice-to-payment match (05), architecture diagram with review queue (06). The hero visual is sized with container units, so it scales as one picture.
- **Sections:** how it works (read, match, flag, report), four feature rows each with an AI visual (field extraction, three-way match with reasons, a flag with a suggested fix, a close report), human review rules, security and data controls, integrations, pricing, FAQ, closing call to action, footer.
- **Motion:** CSS only, plus the base template's reveal script. Typing and streaming leave the final text in the page, and everything stops with `prefers-reduced-motion`.

The brand (Tessel), people, figures and prices are made up, and sample data is labelled as such. Replace them with your own, and keep `noindex` while a page is a test. Integration names are generic; list your real ones, and add no customer logos without permission.

To move a style into React, Vue, Svelte, Astro, WordPress or Webflow, see [`../../../saas-landing-styles/references/stacks.md`](../../../saas-landing-styles/references/stacks.md).
