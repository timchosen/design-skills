# design-skills

Design skills for redesigning websites: SaaS landing pages and e-commerce storefronts.

## saas-landing-styles

Ten landing-page styles for software products, each written down as decisions (fonts, colours, menu, hero, sections, images, motion) and backed by a working Astro page:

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

See them live: [dashcommerce.dev/lab](https://dashcommerce.dev/lab).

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
    style-board.html        all ten styles on one page, to show a client
  templates/astro/          working design-lab pages for all ten styles
  scripts/shoot.cjs         screenshots at 1440px and 390px, overflow and console checks
```

## ecommerce-storefront-styles

The first niche preset: three storefront styles adapted from the SaaS set for online shops, covering the product grid and cards, collection filters, product page, cart drawer, checkout entry, trust strip, header/footer and a mobile menu that works without JavaScript.

| # | Style | Fonts | Adapted from |
|---|---|---|---|
| 01 | Calm shelf | Nunito Sans + Inter | 01 Calm commerce |
| 02 | Bold blocks | Archivo (condensed) | 05 Bold blocks |
| 03 | Dark precision | Inter Tight + Inter + JetBrains Mono | 02 Dark precision |

They ship as switchable templates (`<html data-template>` plus one CSS file each) on top of the store's existing theme, so cart, checkout and product logic stay untouched. Includes drawn placeholder product art, screenshot / cart-drawer / no-JS menu / axe contrast / SEO snapshot scripts, and before/after shots from the DashCommerce demo.

```
skills/ecommerce-storefront-styles/
  SKILL.md                    when to use, workflow, rules
  references/
    process.md                read the shop → board → token layer → checks → PR, with gotchas
    storefront-parts.md       what each storefront part needs in any style
    styles/01-calm-shelf.md … one file per style
    seo.md                    Product JSON-LD, filter and template params
    style-board.html          the three styles on one store, to show a client
  templates/astro/            templates.ts, ProductArt.astro, shared + per-style CSS
  scripts/                    shoot-store, check-cart-menu, contrast (axe), seo-snapshot
  examples/dashcommerce/      screenshots from the first run
```

### Coming next

More niche presets on the same method: hardware, portfolio, medical, AI startups.

## Licence

MIT
