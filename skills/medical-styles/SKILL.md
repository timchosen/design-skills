---
name: medical-styles
description: Redesign or build a website for a clinic, practice, telehealth service or specialist health service in one of six tested styles: Clinical trust, Warm community care, Accessible public service, Telehealth app, Premium private practice, Specialist and research. Use for healthcare homepages and booking-led sites where accessibility and plain language matter.
---

# Medical styles

Clinics, practices and health services. Trust, clarity and booking come first; motion stays gentle and switches off for anyone who asks for less.

Six styles, each written down as fonts, colours, menu, hero, sections, images and motion, with a full working homepage in `templates/html/` (plain HTML, no build step, port to any stack) and a live sample in `references/style-board.html` (open the **Medical** tab; sample brand: Riverbend Family Clinic, A made-up primary-care clinic with online and video booking).

This skill reuses the method in `../saas-landing-styles`: research, one content file, a `noindex` design lab, screenshot checks, SEO before/after and a pull request. Read `../saas-landing-styles/references/process.md`, `motion.md` and `seo.md` for those steps, and `../saas-landing-styles/references/stacks.md` for building the pages in any stack (plain HTML, React/Next.js, Vue, Svelte, Astro, WordPress, Webflow).

## The six styles

| # | Style | Fonts | Feels like |
|---|---|---|---|
| 01 | [Clinical trust](references/styles/01-clinical-trust.md) | Figtree 800 for headlines | Modern US primary-care chains, Zocdoc |
| 02 | [Warm community care](references/styles/02-warm-community-care.md) | Nunito 800 for headlines, Nunito 600–700 for UI | Community health centres, One Medical's warmth |
| 03 | [Accessible public service](references/styles/03-accessible-public-service.md) | Atkinson Hyperlegible 700/400 throughout | GOV.UK and NHS service pages |
| 04 | [Telehealth app](references/styles/04-telehealth-app.md) | DM Sans 700 for headlines | Modern telehealth and banking apps |
| 05 | [Premium private practice](references/styles/05-premium-private-practice.md) | Cormorant Garamond 400 for headlines, Jost 400–500 spaced capitals for UI | Boutique private clinics, Aesop-style restraint |
| 06 | [Specialist and research](references/styles/06-specialist-and-research.md) | Source Serif 4 600 for headlines, Source Sans 3 for UI, IBM Plex Mono for labels and data | Academic medical centres, research institutes |

"Feels like" names a familiar look so people can talk about it. Never copy a named site's layout, copy, logo, illustrations or assets.

## Rules for this niche

- Accessibility first: WCAG AA minimum (aim for AAA on body text), 44px+ tap targets, plain language, visible focus.
- Lead with the task people come for: book, change or cancel, find a location, urgent help. Put urgent-help guidance where people can see it.
- No health claims, outcome statistics, invented clinicians or credentials, or reviews. Label placeholders clearly.
- Motion is minimal and purposeful (a confirmation tick, an 'open now' pulse) and fully off with reduced motion.
- Photography must be real and consented; the board's drawings and duotones are placeholders.
- Check local rules for health advertising and privacy before launch.

## Building a page from a sample

1. Pick a style with the client from the style board.
2. Start from its page in `templates/html/`. Read its style file for the decisions, and the sample's HTML/CSS in the style board (classes `.md1`–`.md6`) for proportions and details. Samples are sized in container units; convert to a real type scale and spacing.
3. Port it into the site's own stack as a design-lab page (`/lab/<style>`) using `../saas-landing-styles/references/stacks.md`, then follow the SaaS process for checks and SEO.
4. Replace every drawn placeholder with real photography, renders or screens before launch.
