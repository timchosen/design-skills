# Astro design-lab template

Astro versions of all ten styles, taken from dashcommerce.dev. They expect an Astro 5+ site. For any other stack, start from `../html/` and `../../references/stacks.md`.

## Copy into a site

| From | To |
|---|---|
| `lib/landing.ts`, `lib/lab-styles.ts` | `src/lib/` |
| `layouts/Lab.astro` | `src/layouts/` |
| `components/*.astro` | `src/components/lab/` |
| `pages/lab/*.astro` | `src/pages/lab/` |

Then:

1. **Content.** Rewrite `landing.ts` for the client. It imports `PLANS`, `MIGRATION`, `contactHref` and `usd` from `./plans` and `SOFTWARE_VERSION` from `./site`; point those at the client's own data or inline the values.
2. **Image.** Several styles import `../../assets/dashcommerce-demo-storefront.webp`. Replace it with a screenshot of the client's product (about 1800px wide, WebP).
3. **Contact link.** `Lab.astro` builds the Feedback link with `contactHref("general")`; change it to the client's contact page.
4. **Sitemap.** Add to `@astrojs/sitemap` in `astro.config.mjs`:
   ```js
   sitemap({ filter: (page) => !/\/lab(\/|$)/.test(page) })
   ```
5. **Prerender.** The lab pages set `export const prerender = true`, so they work on static and server output.
6. Build, then check with `scripts/shoot.cjs`.

## Files

- `layouts/Lab.astro`: head (noindex, canonical `/`, per-style Google Fonts), reset, reveal-on-scroll script, mini-admin CSS, switcher bar, reduced-motion rules.
- `components/AdminMock.astro`: a small product dashboard, recoloured with `--ub --ui --ul --ua --um`.
- `components/CodeLines.astro`: the install/config sample as lines (safe inside `<pre>`).
- `components/<Style>.astro`: one full homepage per style, with scoped CSS.
- `pages/lab/index.astro`: the list of styles. `pages/lab/[style].astro`: one route per style.
