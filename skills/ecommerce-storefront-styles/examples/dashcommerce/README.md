# DashCommerce demo run

First run of this skill, on [demo.dashcommerce.dev](https://demo.dashcommerce.dev) (Astro + EmDash + `@dashcommerce/core`). The owner asked for all three styles as switchable templates behind a "Templates" menu, with the original dark theme kept as the default.

Files: `<theme>-<page>-<width>.jpg` for `original`, `calm`, `bold`, `precision` × `home`, `shop`, `product`, `cart` × `1440`, `390`, plus `<theme>-drawer-390.jpg` (cart drawer with one item) and `<theme>-menu-390.jpg` (mobile menu open). Desktop shots are cropped to the first 1500px and scaled to 960px wide.

Results: 0 sideways overflow, 0 console errors, 0 axe colour-contrast violations on home, shop, category, product, cart and checkout in all four themes at both widths; mobile menu opens with JavaScript off; titles, descriptions, canonical and Product JSON-LD unchanged.

Product images are drawn placeholders: the demo catalogue has no product photos.
