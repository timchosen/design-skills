# SEO for storefront redesigns

Run `scripts/seo-snapshot.py` on the old code and on the new, with and without a template active, then `--diff`. Put the table in the pull request.

## Must not change (unless planned)

| Check | Notes for shops |
|---|---|
| URLs | Product, collection, tag and filter URLs (`/shop?type=…`) all keep their paths. |
| Titles and meta descriptions | Product pages usually build them from product data; the layout must still pass them through. |
| Canonical | Points at itself. Any design switch (`?template=`) is stripped from canonical and `og:url`. Filter params keep whatever the shop did before. |
| Structured data | `Product` with `Offer` (price, currency, availability) on every product page; `BreadcrumbList` if present. Hash the JSON-LD before and after. |
| H1 | One per page, unchanged text. Note pre-existing problems (a slider with one H1 per slide) in the PR rather than changing them silently. |
| Internal links | Count per page. Template links add a few; mark them `rel="nofollow"`. |

## Template or theme switching

- Switch with a query parameter that sets a cookie; canonical never includes it.
- Send `Vary: Cookie` when the HTML depends on the cookie, so a cache doesn't serve one visitor's template to another.
- Keep the original theme as the default the crawler sees, unless the owner chose to replace it.

## Watch closely

- Placeholder product art is `aria-hidden` and has no `alt`; real product images keep their `alt` text.
- Fonts load only for the active template (≤ 3 families, `display=swap`).
- Removing the hero slider's background photo in a template doesn't touch the original page's images.
