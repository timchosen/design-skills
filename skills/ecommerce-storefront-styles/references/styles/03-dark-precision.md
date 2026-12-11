# 03 Dark precision

Night mode with hairlines. Products spot-lit on a dark stage, SKUs and prices in mono, one lime accent. Adapted from SaaS style 02 Dark precision.

Working page: `templates/html/03-dark-precision.html` (plain HTML, any stack)

Working CSS: `templates/astro/styles/precision.css` · Screens: `examples/dashcommerce/precision-*.jpg`

## Fonts
Inter Tight 600 for display (-0.045em, white-to-grey gradient fill on big titles); Inter 400–600 body; JetBrains Mono for eyebrows, types, SKUs, prices, chips and the announcement line.

## Colour
| Token | Value | Use |
|---|---|---|
| Background | `#0A0A0B` | Page |
| Card | `#111113` / `#0E0E10` | Panels, menu |
| Hairline | `#232327` | Borders |
| Ink | `#EDEDF0` | Text |
| Muted | `#A1A1AA` | Secondary text (keep at least this light) |
| Lime | `#C6F36D` | Primary button, eyebrows, active states |
| Stage | radial `#26262C → #0C0C0E` | Product tiles |

## Header
Hairline announcement line in mono; translucent bar with blur and a bottom hairline; muted links; outlined "Cart" with the count in lime mono. Mobile: outlined burger, black panel.

## Home
Shop window on a faint radial glow: gradient-filled headline, lime primary button and an outlined secondary; featured product on a spot-lit stage card with a faint lime halo.

## Product card
Hairline box, 14px radius, stage tile, mono type label and price. Hover: border brightens, card rises 2px.

## Listing
Hairline hero with a corner glow; filter chips in mono with hairline borders; active chip lime text and an olive border.

## Product page
Stage tile, gradient title, mono price and SKU, lime "Add to cart".

## Cart drawer
Black, hairline edge, deep shadow, mono totals, lime checkout.

## Motion
Card rise and border brighten on hover; nothing ambient. A scroll-driven flatten of the hero card is possible (`animation-timeline: view()`) with a static fallback.

## Rules
- One accent only. Lime on black passes AA; lime text on dark grey panels must be checked.
- Muted text no darker than `#A1A1AA` on `#0A0A0B`; dim legal links need lifting (category "All products" link failed at 4.26:1 until raised).
- Edges 8–14px. Hairlines carry the layout; no big soft shadows except the drawer.
