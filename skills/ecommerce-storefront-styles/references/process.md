# Process: storefront redesign, from screenshots to pull request

Written from the first run on the DashCommerce demo (Astro 6, EmDash 1.5, `@dashcommerce/core` 0.3). The steps are stack-neutral; the code in `templates/astro/` is Astro.

## 1. Read the shop first (30 minutes)

List, with file paths:

- **Layout** (head, fonts, canonical, JSON-LD slot) and **shared parts**: announcement bar, header, mega menu, mobile menu, footer.
- **Listing pages**: home grid, `/shop` with filters, category, tag, related products. Each usually has its own card markup and class names (`product-card`, `pcard`, `cat-card`, `tag-card`, `related-card` in DashCommerce). Style them as one family.
- **Product page**: gallery or placeholder, the details island (title, price, variant picker, quantity, add to cart), taxonomy chips, related.
- **Cart**: the drawer island, the cart page island, checkout page.
- **Commerce islands**: which are React/JS islands, which CSS variables they read (`--surface`, `--text`, `--gold`, `--accent-on`, `--border` …) and which colours they hard-code. This decides how much a token remap gets you for free.
- **CMS-driven colour**: hero slides, banners, section bands and category tiles often carry inline `style="background: …"` from the CMS. A template has to override these with `!important` or they win.

Then screenshot the live store at 1440px and 390px (home, a collection, a product with variants, the cart with an item, the open mobile menu).

## 2. Freeze the content

The shop's real products, prices and trust copy go on the board and in the build. Pull them from the seed or the live site: product names and prices, the free-shipping threshold, returns window, payment provider. Nothing else.

## 3. Show options cheaply

Fill `references/style-board.html` with the shop's products. It shows each style's header, hero, collection chips, product grid, trust strip, product page and cart drawer on the same content. Ask the owner to pick one, mix parts, or keep all three as switchable templates (what the DashCommerce owner chose).

## 4. Build as a token layer

1. **Switch.** `lib/templates.ts` resolves the template from `?template=<id>` (stored in a cookie) and the layout sets `<html data-template="<id>">`. Load each style's fonts only when it is active; skip the original theme's fonts when a template is on.
2. **Remap tokens.** In `styles/<style>.css`, redefine the original theme's variables under `html[data-template="<id>"]`. On DashCommerce this alone restyled the cart drawer, cart page, checkout sidebar and product details islands, because core reads `--surface`, `--text`, `--gold`, `--accent-on` and `--border`.
3. **Shared structure** (`styles/shared.css`): placeholder art, the hero reworked into one shop window, CMS backgrounds replaced by template grounds, text-on-accent fixes, reduced motion, `overflow-x: clip`.
4. **Style rules.** Then the look: type, buttons, cards, chips, badges, header, drawer, footer.
5. **Header.** Add the Templates menu (desktop dropdown, mobile group) and rebuild the mobile menu on `<details>`.
6. **Placeholder art.** `ProductArt.astro` draws a mug, tee, box, files, bundle, tag or bag from the product's type and title. Render it only where a product has no image; it is hidden in the original theme.

### Gotchas found on the first run

- **Astro scoped CSS outranks you on descendant selectors.** Astro adds the scope attribute to every compound: `.footer-bottom p` becomes `.footer-bottom[data-astro-cid-x] p[data-astro-cid-x]`, specificity (0,3,1). `html[data-template="bold"] .footer-bottom p` is (0,2,2) and loses. Add a class to your selector, or use `!important` on that one property.
- **`:is()` takes the highest specificity in its list.** One `.a:hover .b` inside a long `:is(...)` raises every selector in it, and later, more specific template rules stop winning. Use `:where()` for broad shared lists.
- **Text on the accent colour is hard-coded.** The original theme draws `#0b0b0b` text on gold in a dozen places (buttons, featured badges, active filter, newsletter button, checkout step numbers). When a template's accent turns black, that text disappears. Collect them in one rule that uses `var(--accent-on)`.
- **Inline CMS backgrounds** (gradients on cards, slides, category heroes) need `background: var(--tile) !important`.
- **`backdrop-filter` on a sticky header** makes the header the containing block for `position: fixed` children. A fixed mobile drawer inside it gets clipped. Hang the menu panel `position: absolute; top: 100%` under the header instead; the summary (now an ×) stays tappable, so it closes without JavaScript.
- **A CSS import that didn't exist yet** can stick as a failed module in the dev server until the importing file changes. Create the files before importing them, or touch the layout.
- **Adding to cart may open the drawer itself.** Test scripts should check for the drawer before clicking the cart button.
- **Badges that read "New".** A sticker over the featured product should say what the data says ("Featured"), not imply a launch date.

## 5. Check every page

```bash
BASE=http://localhost:4321 node scripts/shoot-store.cjs calm shots/calm / /shop /category/x /shop/a-product /cart
BASE=http://localhost:4321 node scripts/check-cart-menu.cjs calm shots/calm /shop/a-product
BASE=http://localhost:4321 node scripts/contrast.cjs "/,/shop,/shop/a-product,/cart,/checkout" calm bold precision original
```

Run for every template and for `original`. Look at every screenshot. Fix, then shoot again once. Also run the repo's own type check and build for every deploy target.

## 6. Protect SEO

`scripts/seo-snapshot.py` on the old code and the new, then `--diff`. See `references/seo.md`.

## 7. Ship

One branch, one pull request: what changed, how to switch templates, screenshots (before, each template, both widths, drawer and menu), the SEO table, what was checked, and anything you found but didn't fix (pre-existing bugs go in a list, not in this diff). Commit as the repo owner's chosen identity and follow their attribution rules. Don't merge.
