# Motion: what to use when

Start with CSS. Add a library only when CSS can't do it cleanly.

| Need | Use |
|---|---|
| Rise-in on scroll, hovers, floats, marquees | CSS transitions/keyframes + one IntersectionObserver (see `layouts/Lab.astro`) |
| Scroll-linked (scrub, pin, grow as you scroll) | CSS scroll-driven animations (`animation-timeline: view()` / named `view-timeline`) with an `@supports not` fallback; GSAP ScrollTrigger when you need precise pinning across browsers |
| Springy UI, layout and shared-element transitions | Motion (motion.dev, formerly Framer Motion) |
| Character or illustration animation | Rive (interactive, small files) or Lottie (After Effects exports) |
| Hand-drawn strokes | SVG `stroke-dasharray` / `stroke-dashoffset` |
| Animated gradient backgrounds | CSS conic/radial gradients rotated with keyframes; a WebGL shader for a Stripe-style mesh |
| Product hero **video** made from code | HyperFrames (HTML and CSS compositions rendered to video) or Remotion (React components rendered to MP4) |

## Rendered video: HyperFrames or Remotion

Both turn code into a video file you put in the hero (style 09) or a feature section.

- **HyperFrames**: write the scene as HTML/CSS. Good when the site is already HTML/CSS and you want to reuse its tokens and components directly.
- **Remotion**: write the scene as React components with frame-based timing (`useCurrentFrame`, `interpolate`, `spring`). Good for longer sequences, data-driven videos and anything you'll re-render often (for example, a new video per release).

Either way:
- Export MP4 (H.264) and WebM, 1080p or lower, under ~3 MB for a hero loop.
- `<video autoplay muted loop playsinline poster="…">`, and show the poster only when `prefers-reduced-motion: reduce`.
- Use the real product UI in the video. Keep it short (6–12 s) and loopable.
- Give it a text alternative nearby; the video shouldn't carry information that isn't on the page.

## Rules

- Content is visible without JavaScript; reveals only hide content after scripts have run.
- `prefers-reduced-motion: reduce` turns animation off (the lab layout does this globally).
- Animate `transform` and `opacity`, not layout properties.
- Durations: 150–250 ms for UI feedback, 500–800 ms for reveals, 6 s+ for ambient loops.
- Pointer effects (tilt, glare) only on `(hover: hover)` devices.
