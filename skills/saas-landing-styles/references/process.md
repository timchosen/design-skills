# Process: from brief to pull request

## 1. Research (an hour, not a week)

- Read 3–4 sites the client names and 2–3 direct competitors. For each, note: the one-line promise, the order of sections, how pricing is shown, the type pairing, the menu pattern and what moves.
- Screenshot them at 1440px and 390px for your own reference. Don't reuse their images or copy.
- Write down what the client's site must keep: product facts, pricing, legal pages, URLs that rank.

## 2. Content first

- Put every word in one content file (`templates/astro/lib/landing.ts`): nav, hero (kicker, title, highlight, lede, buttons, note), stats, features, migration, steps, use cases, developer block, pricing, FAQs, closing, footer.
- Pull prices, limits and version numbers from the product's own data file, never retype them.
- Facts only. If a number, quote or logo isn't real and approved, leave it out or label it as a placeholder.

## 3. Show options cheaply

- Send `references/style-board.html` (all ten styles shown on one product), or two or three lab pages.
- Ask the client to pick per part if they like: "menu from 06, hero from 03".

## 4. Build in a design lab

Copy `templates/astro/` into the site (see its README). It gives you:

- `/lab` index and `/lab/<style>` pages that read the shared content.
- `noindex, nofollow`, canonical to `/`, and a sitemap filter, so the lab never competes with the real homepage.
- A switcher bar (previous / next / feedback / hide). Feedback goes to the contact form with `ref=lab-<style>`.
- Shared helpers: `AdminMock` (a small product screen recoloured per style with CSS variables) and `CodeLines`.

Gotchas found while building these:

- Astro's compiler can choke on JSX fragments (`<>…</>`) inside `<pre>`; keep code samples in a small component, or use a `div` with `white-space: pre`.
- Astro collapses whitespace between elements, so give terminal lines `display: block` instead of relying on newlines.
- `section.wrap { margin-top }` rules also hit the hero if it shares the class; reset it.
- `.card { background }` beats `pre { background }`; scope code-block colours with the class.
- Clip sideways overflow at `html` (`overflow-x: clip`) so decorative glows don't create a horizontal scroll on phones.

## 5. Check every page

Run `scripts/shoot.cjs` against a local build:

```bash
npm run build
npx serve .vercel/output/static -l 4411   # or your adapter's static output
node scripts/shoot.cjs http://localhost:4411 ./shots calm dark gradient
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
