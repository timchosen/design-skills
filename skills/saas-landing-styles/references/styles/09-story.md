# 09 Scroll story

Cinematic. One idea per screen, the product shown huge. In the spirit of Apple product pages.

Working page: `templates/html/09-story.html` (any stack) · `templates/astro/components/Story.astro` (Astro)

## Fonts
Outfit 700–800 very large (-0.04 to -0.06em); Inter body.

## Colour
| Token | Value |
|---|---|
| Black | `#000000` |
| Light section | `#F5F5F7` |
| Text | `#F5F5F7 / #1D1D1F` |
| Muted | `#A1A1A6 / #6E6E73` |
| Blue | `#0071E3` |
| Warm accent | `#FF9F0A` |

## Menu
Thin sticky blurred bar: product name, small links, a small blue pill. Mobile: '⋯' opens a full-width sheet with large links.

## Hero
Giant centred headline with a silver gradient, lede, a blue button and a blue text link. Then a pinned section: the product shot scales up from small and dark to full size as you scroll, with a caption fading in. This is the slot for a rendered hero video.

## Sections
Full-height scenes alternating black and light: one feature per scene with a giant gradient word, one number per scene (0%, 6, 8+, MIT), a chip line, steps with huge grey numerals, pricing and FAQ.

## Images
Large rendered product shots and short rendered videos (HyperFrames or Remotion). Few, big, high quality.

## Motion
Pinned, scroll-scrubbed scenes. CSS scroll timelines with a static fallback here; GSAP ScrollTrigger in a full build. Hero video rendered with HyperFrames or Remotion.

## Rules
- This style needs real renders; without them it looks empty.
- Keep each scene to one idea and one sentence.
- Make sure the page still reads top to bottom with motion off.
