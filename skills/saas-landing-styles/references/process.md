# Process: from brief to pull request

## 1. Research (an hour, not a week)

- Read 3–4 sites the client names and 2–3 direct competitors. For each, note: the one-line promise, the order of sections, how pricing is shown, the type pairing, the menu pattern and what moves.
- Screenshot them at 1440px and 390px for your own reference. Don't reuse their images or copy.
- Write down what the client's site must keep: product facts, pricing, legal pages, URLs that rank.

## 2. Content first

- Put every word in one content source: a JSON, YAML or TS file, or CMS entries (`templates/astro/lib/landing.ts` shows the shape): nav, hero (kicker, title, highlight, lede, buttons, note), stats, features, migration, steps, use cases, developer block, pricing, FAQs, closing, footer.
- Pull prices, limits and version numbers from the product's own data file, never retype them.
- Facts only. If a number, quote or logo isn't real and approved, leave it out or label it as a placeholder.

## 3. Show options cheaply

- Send `references/style-board.html` (all ten styles shown on one product), or two or three lab pages.
- Ask the client to pick per part if they like: "menu from 06, hero from 03".

## 4. Build in a design lab

A design lab is a set of test pages, one per style, that use the real content and sit beside the live site without competing with it. It works the same in any stack:

- One page per style at `/lab/<style>`, plus an index at `/lab`.
- `<meta name="robots" content="noindex, nofollow">` and `<link rel="canonical" href="https://<site>/">` on every lab page.
- Lab pages left out of the sitemap and the main navigation.
- A small fixed bar on each page: previous, next, feedback (to the contact form with `ref=lab-<style>`), hide.

Start each page from `templates/html/<style>.html` (self-contained: CSS and script inline, one image) and move it into the site's stack. `references/stacks.md` has the steps for React/Next.js, Vue/Nuxt, SvelteKit, Astro, WordPress, Webflow/Framer and static sites. For Astro, `templates/astro/` is ready to copy.

Gotchas seen while building these (most apply to any component framework):

- Frameworks collapse whitespace between elements, so give terminal and code lines `display: block` instead of relying on newlines.
- A shared `section { margin-top }` rule also hits the hero if it shares the class; reset it.
- `.card { background }` beats `pre { background }`; scope code-block colours with the class.
- Clip sideways overflow at `html` (`overflow-x: clip`) so decorative glows don't create a horizontal scroll on phones.
- Astro only: JSX fragments (`<>…</>`) inside `<pre>` break the compiler; keep code samples in a small component.

## 5. Check every page

Run `scripts/shoot.cjs` against any running copy of the pages (dev server, preview deploy, or files opened from disk):

```bash
node scripts/shoot.cjs ./shots http://localhost:3000/lab/calm http://localhost:3000/lab/dark
node scripts/shoot.cjs ./shots file://$PWD/templates/html/01-calm.html
```

It screenshots each page at 1440px and 390px (top and full length, with reveals forced on) and prints horizontal overflow and console errors. Look at every screenshot. Fix, rebuild, shoot again once.

Also check by hand:
- Mobile menu opens, links work, it closes after a tap.
- Tab through the page: focus is visible on every link and button.
- Contrast AA for body text, muted text, text over gradients/glass and button labels.
- With reduced motion on, everything is visible and nothing moves.

## 6. Protect SEO

Follow `references/seo.md` before the winning style replaces the live homepage.

## 7. Ship

- One branch, one pull request, screenshots in the description, the SEO table if the homepage changes.
- Commit as the client or the person who owns the repo; follow the repo's rules about attribution.
- After merge, check the production URL at both widths and the sitemap.
