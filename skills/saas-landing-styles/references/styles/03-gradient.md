# 03 Gradient wave

Colour that moves. Polished, premium and a little bold. In the spirit of Stripe.

Working page: `templates/html/03-gradient.html` (any stack) · `templates/astro/components/Gradient.astro` (Astro)

## Fonts
Sora 700 for display (-0.04em); Inter body; JetBrains Mono for code.

## Colour
| Token | Value |
|---|---|
| Navy ink | `#0A2540` |
| Muted | `#425466` |
| Soft | `#F6F9FC` |
| Violet | `#635BFF` |
| Mesh | `#FF8A5B → #FF5CA8 → #7B61FF → #2FD3C2 → #FFCB57` |

## Menu
Transparent over the gradient, white text. A 'Products' dropdown opens a white card with features (rotates in from the top). Navy pill call to action. Mobile: frosted 'Menu' pill.

## Hero
Diagonal, skewed band of slowly rotating conic gradient behind the top of the page. Headline left in navy (multiply blend), copy, navy button and a violet text link. Right: a desktop admin layered behind a phone checkout, both with deep soft shadows, drifting slightly out of step.

## Sections
Stats with a violet left rule; slanted section bands (skewY -6deg) in soft grey and navy; white feature cards with gradient icon tiles; code block with file tabs; numbered gradient circles for steps; FAQ as a two-column Q&A grid; closing band on a blurred, darkened gradient.

## Images
Layered screens (desktop + phone), deep layered shadows, gradient icon tiles.

## Motion
CSS rotating conic gradient (or a WebGL mesh like Stripe's for a full build), drift on layered screens, dropdown rotate-in.

## Rules
- Text on the gradient: navy with multiply, or white on the dark end only. Check contrast at every breakpoint.
- Keep the gradient to the hero and the closing band.
- Shadows are layered: a large soft one plus a tighter dark one.
