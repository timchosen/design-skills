# 01 Calm shelf

Light and quiet. Products sit on warm grey shelves; one black pill button; amber only for underlines, tags and progress. Adapted from SaaS style 01 Calm commerce.

Working page: `templates/html/01-calm-shelf.html` (plain HTML, any stack)

Working CSS: `templates/astro/styles/calm.css` · Screens: `examples/dashcommerce/calm-*.jpg`

## Fonts
Nunito Sans 300 for display (-0.05em at hero size, never bold); Inter 400–700 for UI, body and prices (tabular numbers).

## Colour
| Token | Value | Use |
|---|---|---|
| Canvas | `#FFFFFF` | Page |
| Shelf | `#F3F2ED` | Product tiles, bands, footer |
| Ink | `#121218` | Text, primary button, cart button |
| Muted | `#55555F` | Secondary text (AA on white and shelf) |
| Amber | `#FFB020` | Underlines, active nav bar, dots |
| Amber text | `#8A5200` | Eyebrows, featured badge text (AA) |

## Header
Black announcement strip, sticky white bar with blur, nav links as pill hovers, black pill "Cart (n)". Mobile: round burger, white panel under the header.

## Home
Shop window on white: light headline, two pill buttons (black, grey), featured product on a big rounded shelf tile with name and price under it. Category tiles as rounded shelves in four warm greys; product grid with no card chrome (tile, then text).

## Product card
Rounded 16px shelf tile, art lifts 4px on hover. Name 16px semibold, type in muted, price in ink. Featured badge: white pill, amber text.

## Listing
White hero, title with an amber underline on the second line, filter chips as grey pills, active chip black.

## Product page
Large rounded shelf, light 3rem title, price in ink, pill quantity input and black pill "Add to cart".

## Cart drawer
White, hairline left edge, soft shadow, pill quantity stepper, black pill checkout.

## Motion
Hover lift on art (0.5s ease), nothing else moves by default.

## Rules
- Keep display weight at 300–400; bold headlines lose the calm.
- Amber is never text on white (contrast); use `#8A5200` for amber-coloured text.
- No card borders or shadows on product cards; the shelf colour does the work.
