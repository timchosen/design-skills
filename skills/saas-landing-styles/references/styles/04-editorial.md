# 04 Friendly editorial

Warm, human and calm. Reads like a well-made notebook. In the spirit of Notion, Basecamp.

Working page: `templates/html/04-editorial.html` (any stack) · `templates/astro/components/Editorial.astro` (Astro)

## Fonts
Newsreader 500 for headlines, quotes and big paragraphs; Inter for UI and body.

## Colour
| Token | Value |
|---|---|
| Paper | `#FFFEFB` |
| Soft | `#F6F3EC` |
| Ink | `#191919` |
| Muted | `#5C5A55` |
| Line | `#E8E3D8` |
| Highlight | `#FFD166` |

## Menu
Plain: logo, text links with a wavy underline on hover, one black square-ish button. Nothing floating. Mobile: outlined 'Menu' that opens a small card.

## Hero
Centred serif headline with hand-drawn doodles that draw themselves. Below: a tab switcher (Storefront / Admin / Subscriptions) that swaps the screen, built with radio inputs so it works without JavaScript.

## Sections
Two-column 'prose' sections: heading left, big serif paragraph and a definition list right. A quote wall with slightly rotated cards. Steps as big grey serif numerals. Use cases as a ruled two-column list. Pricing as a simple table with the recommended row tinted.

## Images
Clean screenshots without shadows, thin borders. Doodles as SVG strokes. Quotes as type, not photos.

## Motion
SVG stroke drawing (stroke-dashoffset) for doodles; crossfade between tabs. Lottie for richer hand-drawn animation in a full build.

## Rules
- Quotes must be real and attributed. Mark placeholders clearly until you have them.
- Keep the serif to headings and pull text; UI stays sans.
- Generous line length limits: about 60–70 characters.
