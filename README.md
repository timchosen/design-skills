# design-skills

Design skills for redesigning websites: ten SaaS landing-page styles, three e-commerce storefront styles, and six styles each for hardware, portfolio, medical and AI startup sites. Every style is written down as decisions (fonts, colours, menu, hero, sections, images, motion) with a live sample. The skills work with any stack: plain HTML/CSS, React/Next.js, Vue/Nuxt, Svelte, Astro, WordPress, Webflow or Framer.

| Skill | Styles | For |
|---|---|---|
| [saas-landing-styles](skills/saas-landing-styles) | 10 | Software and SaaS marketing sites (working pages in plain HTML and Astro) |
| [ecommerce-storefront-styles](skills/ecommerce-storefront-styles) | 3 | Online shops: product grid, collection, product page, cart drawer |
| [hardware-styles](skills/hardware-styles) | 6 | Physical products, devices, DTC hardware |
| [portfolio-styles](skills/portfolio-styles) | 6 | Designers, developers, studios |
| [medical-styles](skills/medical-styles) | 6 | Clinics, practices, telehealth, specialist services |
| [ai-startup-styles](skills/ai-startup-styles) | 6 | AI products and agents, built on the SaaS foundations |

The niche skills reuse the SaaS skill's method (research, one content file, a design lab, screenshot checks, SEO before/after), so install them together.

## saas-landing-styles

Ten landing-page styles for software products, each written down as decisions (fonts, colours, menu, hero, sections, images, motion) and backed by a working page in plain HTML (open in a browser, port to any stack) and in Astro:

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

It also covers the method around them: research, a single content file, a `noindex` design lab for testing styles side by side, screenshot checks, motion choices (CSS, Motion, GSAP, Rive/Lottie, HyperFrames, Remotion) and an SEO before/after checklist.

![The ten SaaS styles](docs/screenshots/saas.jpg)

_The working pages in [`skills/saas-landing-styles/templates/html/`](skills/saas-landing-styles/templates/html), as they open in a browser._

### Install

As a plugin:

```
/plugin marketplace add timchosen/design-skills
/plugin install design-skills@design-skills
```

Or copy `skills/saas-landing-styles` into a project's `.claude/skills/` folder (or `~/.claude/skills/` for all projects).

### Layout

```
skills/saas-landing-styles/
  SKILL.md                  how to pick a style and the default workflow
  references/
    process.md              research → content → lab → checks → PR
    styles/01-calm.md …     one file per style: fonts, colours, menu, hero, sections, images, motion, rules
    motion.md               which motion library or video tool to use
    seo.md                  what to check before and after a redesign
    stacks.md               moving a style into React, Vue, Svelte, Astro, WordPress, Webflow
    style-board.html        all ten styles on one page, to show a client
  templates/html/           one self-contained HTML page per style, no build step
  templates/astro/          the same pages as an Astro design lab
  scripts/shoot.cjs         screenshots of any URL at 1440px and 390px, overflow and console checks
```

## ecommerce-storefront-styles

Three storefront styles adapted from the SaaS set for online shops, covering the product grid and cards, collection filters, product page, cart drawer, checkout entry, trust strip, header/footer and a mobile menu that works without JavaScript.

![The three storefront styles](docs/screenshots/storefront.jpg)

_The working pages in [`skills/ecommerce-storefront-styles/templates/html/`](skills/ecommerce-storefront-styles/templates/html), as they open in a browser. Before/after shots from the DashCommerce demo are in [`examples/dashcommerce/`](skills/ecommerce-storefront-styles/examples/dashcommerce)._

| # | Style | Fonts | Adapted from |
|---|---|---|---|
| 01 | Calm shelf | Nunito Sans + Inter | 01 Calm commerce |
| 02 | Bold blocks | Archivo (condensed) | 05 Bold blocks |
| 03 | Dark precision | Inter Tight + Inter + JetBrains Mono | 02 Dark precision |

They come as plain HTML pages (one self-contained file per style, any stack) and as switchable templates for an existing store (`<html data-template>` plus one CSS file each) on top of its theme, so cart, checkout and product logic stay untouched. Includes drawn placeholder product art, screenshot / cart-drawer / no-JS menu / axe contrast / SEO snapshot scripts, and before/after shots from the DashCommerce demo.

```
skills/ecommerce-storefront-styles/
  SKILL.md                    when to use, workflow, rules
  references/
    process.md                read the shop → board → token layer → checks → PR, with gotchas
    storefront-parts.md       what each storefront part needs in any style
    styles/01-calm-shelf.md … one file per style
    seo.md                    Product JSON-LD, filter and template params
    style-board.html          the three styles on one store, to show a client
  templates/html/             one self-contained storefront page per style, no build step
  templates/astro/            templates.ts, ProductArt.astro, shared + per-style CSS
  scripts/                    shoot-store, check-cart-menu, contrast (axe), seo-snapshot
  examples/dashcommerce/      screenshots from the first run
```

## hardware-styles

Pure product, Spec sheet, Dark cinematic, Bold DTC, Exploded view, Home editorial. Sample brand: Novu Air, a made-up air purifier.

![The six hardware styles](docs/screenshots/hardware.jpg)

_The working pages in [`skills/hardware-styles/templates/html/`](skills/hardware-styles/templates/html), as they open in a browser._

## portfolio-styles

Swiss case study, Bento studio, Editorial magazine, Dark 3D showcase, Playful scrapbook, Minimal index. Sample: Mara Lindqvist, a made-up product designer.

![The six portfolio styles](docs/screenshots/portfolio.jpg)

_The working pages in [`skills/portfolio-styles/templates/html/`](skills/portfolio-styles/templates/html), as they open in a browser._

## medical-styles

Clinical trust, Warm community care, Accessible public service, Telehealth app, Premium private practice, Specialist and research. Sample: Riverbend Family Clinic (made up). No health claims, invented clinicians or reviews; accessibility first.

![The six medical styles](docs/screenshots/medical.jpg)

_The working pages in [`skills/medical-styles/templates/html/`](skills/medical-styles/templates/html), as they open in a browser._

## ai-startup-styles

The SaaS styles with AI-native graphics and motion: Dark precision, Gradient wave, Developer split, Soft glass, Calm commerce and Enterprise trust, each showing the AI at work (streamed answers, agent run traces, terminal runs, match links, system diagrams). Sample: Tessel, made-up AI agents for finance teams.

![The six AI startup styles](docs/screenshots/ai.jpg)

_The working pages in [`skills/ai-startup-styles/templates/html/`](skills/ai-startup-styles/templates/html), as they open in a browser._

Each niche skill has a `SKILL.md`, one file per style in `references/styles/`, a full working homepage per style in `templates/html/` (plain HTML, no build step), and the style board in `references/style-board.html`.

## Coming next

More niches on the same method.

## Licence

MIT
