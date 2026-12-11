# SEO: keep rankings through a redesign

Run this before and after, on the live site and on the preview, and put the table in the pull request.

## Must not change (unless planned)

| Check | How |
|---|---|
| URLs | List every URL in the sitemap before and after; diff them. Any removed URL needs a 301/308 redirect. |
| Titles and meta descriptions | Fetch each page, extract `<title>` and `meta[name=description]`; diff. |
| Canonical and robots | `link[rel=canonical]` points at itself; no new `noindex` on real pages. |
| Structured data | JSON-LD blocks still present and valid (Organization, SoftwareApplication, FAQPage, BreadcrumbList…). |
| Internal links | Count inbound internal links per URL before and after; nothing important loses links. |

## Watch closely

| Check | Why |
|---|---|
| One H1 per page, still containing the main search phrase | Slogan headlines often drop the keyword. Put the phrase in a small kicker line inside the same H1. |
| Word count on key pages | Design-led pages shed copy. Keep the explanatory paragraphs; move them, don't delete them. |
| Key phrase counts | Count the 3–5 phrases the page ranks for (e.g. "commerce plugin", "EmDash"). Large drops need a reason. |
| Images | Real `alt` text on meaningful images, `alt=""` on decorative ones, width/height set (no layout shift). |
| Performance | Largest image `fetchpriority="high"`, fonts ≤ 3 families with `display=swap`, CLS ≈ 0. |

## Design lab pages

- `noindex, nofollow` on every lab page.
- Canonical to `/` (the page the variants are testing).
- Excluded from the sitemap (Astro: `@astrojs/sitemap` `filter`; Next.js: leave out of `app/sitemap.ts`; WordPress: the SEO plugin's exclude list; Webflow/Framer: hide from sitemap per page).
- Not linked from the main navigation.

When a style wins, rebuild the homepage from the content file in that style, then run the table above against the old homepage.
