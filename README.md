# design-skills

Design skills for redesigning websites, starting with SaaS landing pages.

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

### Coming next

Niche presets built on the same method: hardware, portfolio, medical, AI startups.

## Licence

MIT
