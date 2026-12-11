# Storefront parts: what each needs in any style

A landing page sells one idea; a storefront sells many things and then has to take the money. These are the parts every style has to cover, and what each must keep.

## Announcement bar
- Shop facts only: shipping threshold, returns window, payment provider. Take the wording from the shop's own settings.
- If it scrolls, the first message also exists as plain text for screen readers, and reduced motion stops it.

## Header
- Logo left, categories, account and cart right. The cart button shows the item count.
- Desktop: category dropdown or mega menu that opens on hover **and** keyboard focus (`:focus-within`).
- Mobile: `<details>` menu, summary as the burger that morphs to ×, panel hung under the header. Links, sub-categories and account inside. Closes on link tap (script) and works without script.
- If the shop offers template switching, a "Templates" dropdown/group with swatches; mark the current one with `aria-current`. Mark the switch links `rel="nofollow"`.

## Home
- One shop window, not a 92vh slider: headline (the H1 the shop already had), one line, two buttons, and the featured product drawn large with its name and price.
- Collections (bento or tiles), the product grid, one promise banner, journal if the shop has one, a trust strip.
- CMS backgrounds (gradients, photos) give way to the template's grounds, or the template decides how to keep them legible.

## Product card (home, shop, category, tag, related)
- Square image tile, name, type or short descriptor, price. Badges only from data: Featured, Sold out, trial length.
- Tiles vary their ground every few cards so a grid of placeholders doesn't read as one block.
- Hover is quiet: a slight lift or a scale of the art. No hidden "View" overlays that hide the price on touch screens.
- Prices in tabular numbers; never wrap a price.

## Collection / listing
- Title (the page's H1), description, count.
- Filters as chips or tabs that are links (`?type=…`), with counts; the active one filled. Filters must stay crawlable and keep their URLs.
- Sibling categories as a chip row.

## Product page
- Gallery left (sticky on desktop), details right: title (H1), price, variant picker, quantity and add to cart in one row, SKU and stock under it.
- Category and tag chips, related products, back link.
- Keep the commerce island's markup; restyle its inputs (`select`, `input[type=number]`) and button through classes and tokens.
- If a product has no photo, drawn placeholder art, not a fake photo.

## Cart drawer and cart page
- Line: name, line total, quantity stepper, remove. Total, a full-width checkout button, "View cart" and "Clear cart".
- The drawer must be checked with an item in it at both widths.
- Cart page: breadcrumb, title, the cart island, the payment note.

## Checkout entry
- Step numbers, form fields at 16px, one primary button. Text on the accent colour must stay readable.
- Payment is the provider's (Stripe here): don't restyle inside its iframe.

## Trust and shipping
- Four short facts from the shop's data (shipping, secure checkout, returns, instant downloads). No invented guarantees or numbers.

## Footer
- Brand, link columns, newsletter, social, legal row. Check the legal row's contrast; it is usually the dimmest text on the site.

## Product photography (treatment per style)

| Style | Ground | Light | Crop |
|---|---|---|---|
| Calm shelf | Warm grey `#F3F2ED`, flat | Soft, no hard shadow | Centred, 60% of tile |
| Bold blocks | Flat colour tile (pink, blue, yellow, mint) inside a 3px frame | Flat, cut-out | Centred, slightly larger |
| Dark precision | Black with one soft top light (radial) | Single spot from above | Centred, floating, soft floor shadow |

Until real photos exist, `ProductArt.astro` draws a simple object per product type in the template's ink colour, decorative and hidden in the original theme.
