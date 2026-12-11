# 05 Exploded view

Show how it works. Every layer labelled, every claim measurable. In the spirit of Product teardown pages, iFixit, technical keynotes.

Sample: `references/style-board.html#hardware-5` (sample brand: Novu Air).

Working page: `templates/html/05-exploded-view.html` (plain HTML, any stack)

## Fonts
Red Hat Display (900) + Red Hat Mono

## Colour
`#0b2545` · `#5fa8ff` · `#9ef01a` · `#e8f1ff`

## Menu
Slim technical bar: wordmark, a part index with progress segments (Part 02 / 04 · PM2.5 sensor) that advances as you scroll, spec anchors in mono, and a lime Configure button

## Hero
Headline left; right, the purifier pulled apart into layers (grille, sensor, filter, base) with dashed callouts

## Sections
Spec cards in mono, an airflow diagram, a test-method note under every number

## Images
Exploded diagrams, blueprint grids, cutaways; photos only for the final 'assembled' shot

## Motion
Layers separate and rejoin on scroll (GSAP ScrollTrigger timeline); callouts draw in (SVG stroke); Three.js for an interactive model
