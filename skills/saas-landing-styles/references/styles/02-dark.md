# 02 Dark precision

Night mode, hairlines and a product that looks expensive. In the spirit of Linear, Raycast.

Working page: `templates/html/02-dark.html` (any stack) · `templates/astro/components/Dark.astro` (Astro)

## Fonts
Inter Tight 600 for display (-0.045em); Inter 400–600 body; Geist Mono for eyebrows and indexes.

## Colour
| Token | Value |
|---|---|
| Background | `#0A0A0B` |
| Card | `#111113` |
| Line | `#232327` |
| Ink | `#EDEDF0` |
| Muted | `#A1A1AA` |
| Accent | `#8F8FFF` |

## Menu
Sticky translucent bar with blur and a bottom hairline: logo, muted links that brighten on hover, ghost 'Self-host' and solid light 'Get started' (small radius, 8px). Mobile: two-line burger that morphs to an X, full-width sheet.

## Hero
Left-aligned. A pill announcement, kicker, headline with a white-to-grey gradient fill, lede, two buttons. The product admin sits below, tilted back in 3D and fading into the background, with a violet glow behind it; it flattens as you scroll.

## Sections
Four-column stat row with hairlines; feature grid as one bordered box split by hairlines with mono indexes (01–04); small mono chips; migration shown as a log with 'Moved' states; keyboard-key styling (kbd) for steps and shortcuts; pricing as one bordered strip; minimal FAQ with +/–.

## Images
Dark-mode product UI, cropped and masked to fade out. Thin glowing edges. No illustrations.

## Motion
CSS scroll-driven animation (`animation-timeline: view()`) to flatten the tilted screen, with a static fallback. Motion (motion.dev) or GSAP for staggered fades in a full build.

## Rules
- Contrast: muted text must stay at least #A1A1AA on #0A0A0B.
- Use one accent colour only.
- Avoid big rounded cards; edges are 12–14px and hairline borders do the work.
