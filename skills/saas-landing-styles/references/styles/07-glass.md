# 07 Soft glass

Light, airy and modern. Frosted panels over soft colour. In the spirit of Framer-style AI tools.

Working page: `templates/html/07-glass.html` (any stack) · `templates/astro/components/Glass.astro` (Astro)

## Fonts
Manrope 800 for display (-0.055em); Manrope 400–700 body.

## Colour
| Token | Value |
|---|---|
| Background | `#F5F3FF` |
| Ink | `#1E1B3A` |
| Muted | `#565273` |
| Violet | `#6D5DFC` |
| Orb cyan | `#67E8F9` |
| Orb pink | `#F9A8D4` |

## Menu
A floating frosted pill, centred and sticky, with logo, links and a dark pill button. Mobile: round icon button that opens a frosted card.

## Hero
Centred headline over large blurred orbs that drift. The admin sits in a frosted panel that tilts slightly toward the pointer, with a soft glare, and a storefront card floats off its corner.

## Sections
A dense bento of frosted cards mixing features and stats; frosted chips; migration as a glowing-dot list; gradient icon squares for steps; frosted pricing with a gradient 'featured' card; FAQ inside one frosted panel.

## Images
Frosted glass UI over blurred colour; no hard shadows; inner 1px white edges.

## Motion
Drifting orbs (CSS), pointer tilt and glare (a few lines of JS), springy hovers (cubic-bezier overshoot). Motion for spring physics in a full build.

## Rules
- backdrop-filter is expensive: keep glass panels few on mobile.
- Check text contrast where orbs pass behind text.
- Keep shadows tinted with the accent, not grey.
