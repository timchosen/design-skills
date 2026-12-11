---
name: portfolio-styles
description: Redesign or build a personal or studio portfolio site (designers, developers, illustrators, small studios) in one of six tested styles: Swiss case study, Bento studio, Editorial magazine, Dark 3D showcase, Playful scrapbook, Minimal index. Use for portfolio homepages, case-study layouts and personal sites.
---

# Portfolio styles

Personal sites for designers, developers, photographers and studios. The work is the hero; the design sets the tone before anyone reads a word.

Six styles, each written down as fonts, colours, menu, hero, sections, images and motion, with a full working homepage in `templates/html/` (plain HTML, no build step, port to any stack) and a live sample in `references/style-board.html` (open the **Portfolio** tab; sample brand: Mara Lindqvist, An independent product designer (made up) showing case studies, writing and a way to get in touch).

This skill reuses the method in `../saas-landing-styles`: research, one content file, a `noindex` design lab, screenshot checks, SEO before/after and a pull request. Read `../saas-landing-styles/references/process.md`, `motion.md` and `seo.md` for those steps, and `../saas-landing-styles/references/stacks.md` for building the pages in any stack (plain HTML, React/Next.js, Vue, Svelte, Astro, WordPress, Webflow).

## The six styles

| # | Style | Fonts | Feels like |
|---|---|---|---|
| 01 | [Swiss case study](references/styles/01-swiss-case-study.md) | Inter Tight | International Typographic Style posters |
| 02 | [Bento studio](references/styles/02-bento-studio.md) | Bricolage Grotesque | modern Framer and Read.cv-era portfolios |
| 03 | [Editorial magazine](references/styles/03-editorial-magazine.md) | Fraunces | print magazine features |
| 04 | [Dark 3D showcase](references/styles/04-dark-3d-showcase.md) | Syne | award-site WebGL portfolios |
| 05 | [Playful scrapbook](references/styles/05-playful-scrapbook.md) | DM Sans | illustrators' and indie makers' sites |
| 06 | [Minimal index](references/styles/06-minimal-index.md) | Instrument Serif + Instrument Sans | minimal studio index pages |

"Feels like" names a familiar look so people can talk about it. Never copy a named site's layout, copy, logo, illustrations or assets.

## Rules for this niche

- The work is the hero: show real screens, products or images from projects, framed with care (device frames, cover art, captions).
- Every project needs a role, year and one-line outcome. Leave numbers out unless the client approved them.
- Never show client logos or testimonials without permission; label placeholders.
- Personality belongs in type, motion and copy, not in decoration that hides the work.
- Keep an obvious way to get in touch on every screen (availability + 'Hire me' / 'Book a call').
- Cursor effects and hover previews only on (hover: hover) devices; give touch users a visible alternative.

## Building a page from a sample

1. Pick a style with the client from the style board.
2. Start from its page in `templates/html/`. Read its style file for the decisions, and the sample's HTML/CSS in the style board (classes `.pf1`–`.pf6`) for proportions and details. Samples are sized in container units; convert to a real type scale and spacing.
3. Port it into the site's own stack as a design-lab page (`/lab/<style>`) using `../saas-landing-styles/references/stacks.md`, then follow the SaaS process for checks and SEO.
4. Replace every drawn placeholder with real photography, renders or screens before launch.
