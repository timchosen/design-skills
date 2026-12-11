# Plain HTML storefronts

One self-contained storefront page per style. No build step, no framework: open any file in a browser.

| File | Style |
|---|---|
| `01-calm-shelf.html` | 01 Calm shelf |
| `02-bold-blocks.html` | 02 Bold blocks |
| `03-dark-precision.html` | 03 Dark precision |

Each page has, in one file:
- announcement strip, sticky header with search and a cart button with a count, and a `<details>` mobile menu that works without JavaScript;
- a shop-window hero with a featured product;
- category tiles and a featured grid of eight product cards (name, type, price, badges from data only: "Featured", "Sold out", a trial length);
- a collection section with filter chips, a sort select and a product count;
- a product detail section: gallery with thumbnails, colour and size as radio buttons, quantity, add to cart, and shipping / returns / care panels with placeholder text;
- a trust strip, a newsletter block and a footer;
- a cart drawer that opens from the cart button. Without JavaScript it opens with `:target` (`#cart`); the small script adds focus, Escape to close and scroll lock.

Product art is drawn in SVG (the same drawings as `templates/astro/components/ProductArt.astro`); swap it for real product photos.

The shop "Fieldhouse Goods", its products, prices, thresholds and policies are made up. Replace them with the store's own data.

**These pages or the Astro files?** The Astro files in `../astro/` are a token layer for restyling an existing store theme without touching its commerce code. These HTML pages are standalone starting points for a new storefront in any stack. To move one into React, Vue, Svelte, WordPress, Shopify or Webflow, see [`../../../saas-landing-styles/references/stacks.md`](../../../saas-landing-styles/references/stacks.md).
