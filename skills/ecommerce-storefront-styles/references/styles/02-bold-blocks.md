# 02 Bold blocks

Loud and playful. Condensed uppercase, 3px outlines, solid offset shadows, colour tiles and sticker prices. Buttons press in. Adapted from SaaS style 05 Bold blocks.

Working page: `templates/html/02-bold-blocks.html` (plain HTML, any stack)

Working CSS: `templates/astro/styles/bold.css` · Screens: `examples/dashcommerce/bold-*.jpg`

## Fonts
Archivo 900 at width 65–80% (`font-stretch`), uppercase, for display, buttons, nav and labels; Archivo 500–800 sentence case for body.

## Colour
| Token | Value | Use |
|---|---|---|
| Ink | `#111111` | Outlines, shadows, text, primary button |
| Yellow | `#FFE14D` | Hero and listing blocks, price stickers |
| Pink | `#FF5C8A` | Cart button, section bands, title highlight, button shadow |
| Blue tint | `#A5D8FF` | Tiles, footer |
| Pink tint | `#FFB3C7` | Tiles, product page stage |
| Mint | `#C9F2DC` | Tiles |

## Header
Black strip with yellow uppercase messages; white bar with a 3px bottom rule, uppercase links with a yellow hover block; pink outlined "CART (n)" with a hard shadow. Mobile: outlined square burger.

## Home
Yellow hero block, stacked uppercase headline, outlined eyebrow label; featured product in a framed, slightly rotated tile with a pink "FEATURED" sticker that wobbles; black marquee of categories; pink section band; outlined colour tiles for categories.

## Product card
White card, 3px outline, 6px solid shadow; colour tile per position; price as a yellow sticker with an outline. Hover: card moves up-left, shadow grows.

## Listing
Yellow hero with outline rule; filter chips as outlined uppercase boxes; active chip black with yellow text.

## Product page
Pink stage in a frame with a 10px shadow; uppercase title; price sticker tilted −2°; outlined inputs; black "ADD TO CART" with a pink shadow.

## Cart drawer
White with a 3px left rule and a solid shadow; yellow header strip; lines split by 2px rules; outlined stepper.

## Motion
Buttons press in (shadow collapses, 100ms); sticker wobble (2.6s); marquee. All off under reduced motion.

## Rules
- Shadows are solid, never blurred.
- Uppercase for headings, labels, buttons only; body stays sentence case.
- Text on pink is ink, never white (contrast). The black legal row in the footer needs white text forced (scoped styles win otherwise).
- Stickers say what the data says ("Featured", a trial length), never "New" or "Bestseller" unless that is a real tag.
