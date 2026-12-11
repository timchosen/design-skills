---
name: ecommerce-storefront-styles
description: Redesign an online shop (storefront) in one of three tested styles (Calm shelf, Bold blocks, Dark precision), or ship them side by side as switchable templates, without touching cart, checkout or product logic. Covers home, collection/listing, product page, cart drawer, header/footer and a no-JS mobile menu, plus placeholder product art, AA contrast, reduced motion and an SEO before/after check. Use when asked to restyle a store, offer storefront design options, add theme/template switching to a shop, or redesign a DTC or demo store.
---

# E-commerce storefront styles

Three storefront looks adapted from `saas-landing-styles` (01 Calm commerce, 05 Bold blocks, 02 Dark precision), first built on the DashCommerce demo store (Astro + EmDash + `@dashcommerce/core`). A shop is not a landing page: the product grid, the product page and the cart do the selling, and the commerce code must keep working untouched.

## When to read what

| You need | Read |
|---|---|
| The full method, from screenshots to pull request | `references/process.md` |
| What each storefront part needs (cards, PDP, filters, cart drawer, trust, photos) | `references/storefront-parts.md` |
| One style's rules and tokens | `references/styles/NN-name.md` |
| SEO for shops (Product JSON-LD, filter and switch params) | `references/seo.md` |
| A board of the three styles to show a client | `references/style-board.html` |
| A standalone storefront page per style, any stack | `templates/html/` (see its README) |
| Working code: template switch, placeholder art, CSS per style | `templates/astro/` (see its README) |
| Screenshot, cart/menu, contrast and SEO checks | `scripts/` |
| Before/after shots from the DashCommerce run | `examples/dashcommerce/` |

## The three styles

| # | Style | Fonts | From | Suits |
|---|---|---|---|---|
| 01 | Calm shelf | Nunito Sans 300 + Inter | 01 Calm commerce | Most shops; least art direction |
| 02 | Bold blocks | Archivo (condensed 900 + 500) | 05 Bold blocks | Merch, gifts, younger buyers |
| 03 | Dark precision | Inter Tight + Inter + JetBrains Mono | 02 Dark precision | Tech goods, digital downloads, premium gear |

The other seven SaaS styles can be adapted the same way; follow `references/storefront-parts.md` for what each part needs.

## Default workflow

1. **Read the shop.** Find the layout, header, footer, every listing page, the product page, the cart page and drawer, checkout. Note which parts are commerce islands (cart, add to cart, variant picker, checkout) and which CSS variables they read.
2. **Shoot the current store** at 1440px and 390px: home, a collection, a product with variants, the cart with an item, the open mobile menu.
3. **Show options cheaply.** Send the style board, filled with the shop's real products and prices. Let the owner pick one, mix parts, or ask for all three as switchable templates.
4. **Build as a token layer, not a rewrite.** Put `data-template="<id>"` on `<html>` and restyle the existing markup from one CSS file per style. Remap the theme's own variables first; only then override structure. (`references/process.md` §4)
5. **Check every page** at both widths: no sideways scroll, no console errors, cart drawer works with an item in it, mobile menu opens without JavaScript, AA contrast (axe), reduced motion. (`scripts/`)
6. **Protect SEO:** same URLs, titles, descriptions, canonical, Product JSON-LD and H1s. Template switches never reach the canonical. (`references/seo.md`)
7. **Ship as a pull request** with screenshots and the SEO table. Don't merge it yourself.

## Rules that apply to every style

- Change the design, not the commerce. Never fork or edit cart, checkout, variant or payment code to get a look; style it through its CSS variables and class names.
- Keep the original theme working as the default unless the owner asks to replace it.
- The mobile menu is a `<details>` element: it opens and closes without JavaScript; scripts only add Escape-to-close, close-on-link and scroll lock.
- One H1 per page; body text at least 16px; AA contrast on prices, badges, muted text and text on accent buttons.
- `prefers-reduced-motion: reduce` turns animation off. Animate transform and opacity only.
- No invented reviews, ratings, stock counts, "bestseller" claims or customer quotes. Badges come from product data (Featured, Sold out, trial length). Placeholder product art is drawn, decorative and only shown when a product has no photo; say so in the PR.
- Prices, shipping thresholds and return windows come from the shop's own data or announcement copy, never retyped from memory.
- At most three font families per style, `display=swap`, loaded only when that style is active.
