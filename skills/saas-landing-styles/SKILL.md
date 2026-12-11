---
name: saas-landing-styles
description: Redesign or build a SaaS / software-product landing page in one of ten tested styles (Calm commerce, Dark precision, Gradient wave, Friendly editorial, Bold blocks, Developer split, Soft glass, Enterprise trust, Scroll story, Illustrated), each with set fonts, menu, hero, section, image and motion patterns. Works with any stack (plain HTML/CSS, React/Next.js, Vue/Nuxt, Svelte, Astro, WordPress, Webflow, Framer). Use when asked to redesign a marketing site or homepage, make it look like a well-known SaaS site, offer design options or variations, set up A/B style tests ("design lab"), or keep SEO intact through a redesign.
---

# SaaS landing styles

Ten landing-page styles for software products, each written down as a set of decisions (fonts, menu, hero, sections, images, motion) and backed by a working page. The decisions are framework-neutral; the working pages come as plain HTML/CSS (`templates/html/`, open in a browser, port to any stack) and as Astro components (`templates/astro/`). The worked example throughout is DashCommerce, an open-source commerce plugin; swap in the client's content.

## When to read what

| You need | Read |
|---|---|
| The full method, from research to pull request | `references/process.md` |
| One style's rules and tokens | `references/styles/NN-name.md` |
| Which motion library or video tool to use | `references/motion.md` |
| SEO checks before and after a redesign | `references/seo.md` |
| Working code to start from, any stack | `templates/html/` (one self-contained file per style) |
| Working code for an Astro site | `templates/astro/` (see its README) |
| Moving a style into React, Vue, Svelte, WordPress or Webflow | `references/stacks.md` |
| A visual board of all ten to show a client | `references/style-board.html` |

## The ten styles

| # | Style | Fonts | Feels like |
|---|---|---|---|
| 01 | Calm commerce | Nunito Sans + Inter | WordPress.com, Tapp |
| 02 | Dark precision | Inter Tight + Inter | Linear, Raycast |
| 03 | Gradient wave | Sora + Inter | Stripe |
| 04 | Friendly editorial | Newsreader + Inter | Notion, Basecamp |
| 05 | Bold blocks | Archivo (condensed) | Gumroad, Mailchimp |
| 06 | Developer split | Geist + Geist Mono | Vercel, Supabase |
| 07 | Soft glass | Manrope | Framer-style AI tools |
| 08 | Enterprise trust | IBM Plex Sans | HubSpot, Intercom |
| 09 | Scroll story | Outfit + Inter | Apple product pages |
| 10 | Illustrated | Lexend | Slack, Loom |

"Feels like" names a familiar look so people can talk about it. Never copy a named site's layout, copy, logo, illustrations or assets.

## How to pick

1. **Audience first.** Developers → 06 or 02. Buyers who need sign-off → 08. Small-business owners → 01, 04 or 10. Consumers and creators → 05 or 07. A launch or flagship product → 09 or 03.
2. **What the product shows well.** A strong UI → 02, 03, 07, 09 (big product shots). Little to show yet → 04, 05, 10 (type and drawings carry it). A CLI or API → 06.
3. **What the team can maintain.** 09 needs rendered product shots or video. 10 needs commissioned illustrations. 01, 04, 06 and 08 need the least art.
4. When unsure, build two or three as a **design lab** (below) and let people use them.

## Default workflow

1. **Research.** Look at 3–4 sites the client admires and their competitors. Note positioning, section order, type and motion, not pixels. (`references/process.md` §1)
2. **Freeze the content.** Put all copy in one content source (a JSON/TS/YAML file, CMS entries, or `templates/astro/lib/landing.ts` as an example). Every style reads from it, so the design is the only variable.
3. **Show options cheaply.** Send the style board (`references/style-board.html`) or two or three lab pages, not ten finished sites.
4. **Build in a lab.** Add `/lab/<style>` pages that are `noindex`, canonical to `/` and kept out of the sitemap, with a bar that steps between styles and sends feedback. Start from `templates/html/<style>.html` and port it into the site's stack (`references/stacks.md`).
5. **Check every page** at 1440px and 390px: no horizontal scroll, no console errors, contrast AA, a working mobile menu, `prefers-reduced-motion` respected. (`scripts/shoot.cjs`, works on any URL)
6. **Protect SEO** before the winner replaces the homepage: same URLs, titles, descriptions, canonical and structured data; one H1 that keeps the main search phrase; no lost internal links. (`references/seo.md`)
7. **Ship as a pull request** with screenshots and the SEO before/after table.

## Rules that apply to every style

- One H1 per page. Keep the search phrase in it (a small kicker line inside the H1 works) even when the big line is a slogan.
- The mobile menu works without JavaScript (`<details>`, or a framework component that renders the same markup), closes when a link is used, and the call to action stays reachable.
- Body text at least 16px; text and controls meet WCAG AA contrast. Check text placed over gradients and glass.
- Motion is progressive: content is visible without JavaScript, reveals only hide content after scripts run, and `prefers-reduced-motion: reduce` turns motion off.
- Use real product screens or clearly drawn placeholders. Never invent customers, logos, quotes, ratings or numbers; mark placeholders as placeholders.
- Fonts from Google Fonts or self-hosted, at most three families, `display=swap`.
- Everything the page claims comes from the product (prices, limits, features). Keep those in one data file.
