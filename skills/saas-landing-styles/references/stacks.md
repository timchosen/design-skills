# Building a style in any stack

Every style is plain HTML and CSS at heart. Start from `templates/html/<style>.html`: it is one self-contained file (CSS and the small scripts inline, one image in `templates/html/assets/`). Open it in a browser to see the page, then move it into the site's stack.

## What every port keeps

- **Tokens.** The CSS custom properties at the top of each style (`--ink`, `--dim`, `--line`, accent colours) become the theme: CSS variables, Tailwind theme values, a theme.json, or Webflow/Framer variables.
- **Fonts.** The Google Fonts link in `<head>`, or self-hosted files with `font-display: swap`.
- **Content.** One content source (JSON, YAML, TS module or CMS entries) that every section reads from.
- **Mobile menu.** A `<details>` element works everywhere without JavaScript; a framework menu must render a real button with `aria-expanded` and close on navigation.
- **Reveal-on-scroll.** The inline IntersectionObserver script adds `.in` to `[data-rv]` elements. Content is hidden only after the script runs, and `prefers-reduced-motion` turns it off.
- **Lab head tags.** `noindex, nofollow`, a canonical to the live page, and no sitemap entry while the page is a test.

## Per stack

| Stack | How |
|---|---|
| **Static HTML** | Use the file as is. Replace the copy and image; keep the `<head>` tags. |
| **React / Next.js** | One component per section; move the `<style>` block into a CSS Module or global CSS (or translate to Tailwind using the tokens). Put the reveal script in a `useEffect` client component. Next.js: `export const metadata = { robots: { index: false }, alternates: { canonical: "/" } }` and leave `/lab` out of `app/sitemap.ts`. Use `next/image` for the screenshot. |
| **Vue / Nuxt** | One SFC per section with `<style scoped>`; reveal script in `onMounted`. Nuxt: `useHead({ meta: [{ name: "robots", content: "noindex, nofollow" }], link: [{ rel: "canonical", href: "/" }] })` and exclude `/lab/**` in the sitemap module. |
| **SvelteKit** | Components with scoped `<style>`; reveal in `onMount`; head tags in `<svelte:head>`; exclude `/lab` from the sitemap route. |
| **Astro** | Copy `templates/astro/` (see its README); it already has the lab routes, layout and sitemap filter. |
| **WordPress** | Block theme: create a page pattern or template per style, tokens in `theme.json`, CSS in the theme stylesheet, reveal script enqueued in the footer. Classic theme: a page template per style. Set lab pages to noindex in the SEO plugin and exclude them from its sitemap. |
| **Webflow / Framer** | Rebuild visually: tokens as variables, fonts in site settings, sections as components, the reveal as the tool's scroll interaction (respecting reduced motion). Lab pages: turn off indexing per page and hide them from the sitemap. |
| **Shopify / other theme systems** | Sections become theme sections with settings for the copy; tokens in the theme settings; lab pages as unlisted pages with noindex. |

## After porting

Run `scripts/shoot.cjs` on the ported pages, compare with the template at 1440px and 390px, and check the menu, focus states and reduced motion by hand.
