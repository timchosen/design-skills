---
name: ai-startup-styles
description: Redesign or build a landing page for an AI product or AI startup (agents, assistants, copilots, AI infrastructure) in one of six styles that reuse the SaaS set's foundations with AI-native graphics and animation: streaming answers, agent run traces, terminal runs, model cores, match links and system diagrams.
---

# AI startup styles

The SaaS styles, reworked for AI products. Fonts, colours, menus and sections stay close to their SaaS originals; what changes is how the product is shown: prompts that type and stream answers, agent steps that tick through, run logs, model cores, animated matches and human-approval cards.

Six styles, each written down as fonts, colours, menu, hero, sections, images and motion, with a full working homepage in `templates/html/` (plain HTML, no build step, port to any stack) and a live sample in `references/style-board.html` (open the **AI startups** tab; sample brand: Tessel, AI agents that reconcile invoices for finance teams. Made up for these samples).

This skill reuses the method in `../saas-landing-styles`: research, one content file, a `noindex` design lab, screenshot checks, SEO before/after and a pull request. Read `../saas-landing-styles/references/process.md`, `motion.md` and `seo.md` for those steps, and `../saas-landing-styles/references/stacks.md` for building the pages in any stack (plain HTML, React/Next.js, Vue, Svelte, Astro, WordPress, Webflow).

## The six styles

| # | Style | Fonts | Feels like |
|---|---|---|---|
| 01 | [Dark precision, AI](references/styles/01-dark-precision-ai.md) | Inter Tight | Linear, Raycast, AI presentation |
| 02 | [Gradient wave, AI](references/styles/02-gradient-wave-ai.md) | Sora | Stripe, AI presentation |
| 03 | [Developer split, AI](references/styles/03-developer-split-ai.md) | Geist | Vercel, Supabase, AI presentation |
| 04 | [Soft glass, AI](references/styles/04-soft-glass-ai.md) | Manrope | Framer-style AI tools |
| 05 | [Calm commerce, AI](references/styles/05-calm-commerce-ai.md) | Nunito Sans | WordPress.com, Tapp, AI presentation |
| 06 | [Enterprise trust, AI](references/styles/06-enterprise-trust-ai.md) | IBM Plex Sans | HubSpot, Intercom, AI presentation |

"Feels like" names a familiar look so people can talk about it. Never copy a named site's layout, copy, logo, illustrations or assets.

## Rules for this niche

- Start from a SaaS style (see `../saas-landing-styles`) and keep its fonts, colours, menu and section system; change only the hero graphics and motion.
- Show the AI doing the job: a prompt and streamed answer, an agent's steps, a run trace, a match with its reasons. Avoid abstract brains and robots.
- Every output shown should explain itself (sources, reasons, a review step). Human approval is a feature to show, not hide.
- Never invent benchmarks, accuracy figures, customers or logos. Label sample data as sample data.
- Streaming and typing effects must leave the final text in the DOM so it is readable without motion and by screen readers.
- Rendered demo video (HyperFrames or Remotion) of the real product beats a faked animation once the product exists.

## Building a page from a sample

1. Pick a style with the client from the style board.
2. Start from its page in `templates/html/`. Read its style file for the decisions, and the sample's HTML/CSS in the style board (classes `.ai1`–`.ai6`) for proportions and details. Samples are sized in container units; convert to a real type scale and spacing.
3. Port it into the site's own stack as a design-lab page (`/lab/<style>`) using `../saas-landing-styles/references/stacks.md`, then follow the SaaS process for checks and SEO.
4. Replace every drawn placeholder with real photography, renders or screens before launch.
