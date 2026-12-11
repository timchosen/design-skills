---
name: hardware-styles
description: Redesign or build a website for a physical product or device (consumer hardware, gadgets, home appliances, DTC products) in one of six tested styles: Pure product, Spec sheet, Dark cinematic, Bold DTC, Exploded view, Home editorial. Use for hardware launch pages, product homepages and device storefront heroes.
---

# Hardware styles

Physical products sold online: the object has to look real, the specs have to be clear, and buying has to feel safe. Six ways to show one device.

Six styles, each written down as fonts, colours, menu, hero, sections, images and motion, with a full working homepage in `templates/html/` (plain HTML, no build step, port to any stack) and a live sample in `references/style-board.html` (open the **Hardware** tab; sample brand: Novu Air, A made-up smart air purifier, used in every sample).

This skill reuses the method in `../saas-landing-styles`: research, one content file, a `noindex` design lab, screenshot checks, SEO before/after and a pull request. Read `../saas-landing-styles/references/process.md`, `motion.md` and `seo.md` for those steps, and `../saas-landing-styles/references/stacks.md` for building the pages in any stack (plain HTML, React/Next.js, Vue, Svelte, Astro, WordPress, Webflow).

## The six styles

| # | Style | Fonts | Feels like |
|---|---|---|---|
| 01 | [Pure product](references/styles/01-pure-product.md) | Plus Jakarta Sans | Apple product pages |
| 02 | [Spec sheet](references/styles/02-spec-sheet.md) | Space Grotesk | Teenage Engineering, Nothing |
| 03 | [Dark cinematic](references/styles/03-dark-cinematic.md) | Instrument Serif | Bang & Olufsen, Dyson, premium camera launches |
| 04 | [Bold DTC](references/styles/04-bold-dtc.md) | Bricolage Grotesque | Allbirds-era DTC brands, Gumroad |
| 05 | [Exploded view](references/styles/05-exploded-view.md) | Red Hat Display | Product teardown pages, iFixit, technical keynotes |
| 06 | [Home editorial](references/styles/06-home-editorial.md) | Fraunces | Interior magazines, Vitsœ, Our Place |

"Feels like" names a familiar look so people can talk about it. Never copy a named site's layout, copy, logo, illustrations or assets.

## Rules for this niche

- The product is the hero. Show it large, lit and in context; one product shot per screen is better than many small ones.
- Specs are content: give them their own typographic system (mono or tabular figures) and keep units consistent.
- Prices, offers and ratings come from the shop's data. Label any placeholder price or offer as a placeholder.
- Use real product renders or photography in production; CSS drawings in the board are stand-ins.
- Hero renders and turntables: rendered video (HyperFrames or Remotion) or a 3D viewer (three.js / model-viewer) with a still poster for reduced motion.
- Don't claim certifications, test results or awards you can't link to.

## Building a page from a sample

1. Pick a style with the client from the style board.
2. Start from its page in `templates/html/`. Read its style file for the decisions, and the sample's HTML/CSS in the style board (classes `.hw1`–`.hw6`) for proportions and details. Samples are sized in container units; convert to a real type scale and spacing.
3. Port it into the site's own stack as a design-lab page (`/lab/<style>`) using `../saas-landing-styles/references/stacks.md`, then follow the SaaS process for checks and SEO.
4. Replace every drawn placeholder with real photography, renders or screens before launch.
