# Astro storefront templates

Working code from the DashCommerce demo (Astro 6, EmDash, `@dashcommerce/core`). It adds switchable templates on top of an existing store theme without touching its commerce islands.

## Files

| File | Copy to | What it does |
|---|---|---|
| `lib/templates.ts` | `src/lib/` | Template list (id, name, blurb, fonts, swatches), `resolveTemplate()` from `?template=` or the `dc_template` cookie, `templateHref()`, `stripTemplateParam()` |
| `components/ProductArt.astro` | `src/components/` | Drawn placeholder product (mug, tee, box, files, bundle, tag, bag) chosen from type and title. Hidden in the original theme |
| `styles/shared.css` | `src/styles/templates/` | Placeholder art, hero as one shop window, CMS backgrounds → template grounds, text-on-accent fixes, reduced motion |
| `styles/calm.css`, `bold.css`, `precision.css` | `src/styles/templates/` | One file per style: token remap first, then structure |

The style files target DashCommerce starter class names (`product-card`, `pcard`, `cat-card`, `tag-card`, `related-card`, `pdp-*`, `dc-*`, `hero-*`, `bento-*`, `sh-*`, `cc-banner-*`, `footer-*`). On another theme, keep the token blocks and rewrite the selectors.

## Wire it up

**Layout** (`src/layouts/Shop.astro` or your base layout):

```astro
---
import { resolveTemplate, stripTemplateParam } from "../lib/templates";
import "../styles/templates/shared.css";
import "../styles/templates/calm.css";
import "../styles/templates/bold.css";
import "../styles/templates/precision.css";

const { canonical: canonicalProp = Astro.url.toString() } = Astro.props;
const template = resolveTemplate(Astro.url, Astro.cookies);   // null = original theme
const canonical = stripTemplateParam(canonicalProp);          // ?template= never reaches canonical
Astro.response.headers.set("Vary", "Cookie");
---
<html lang="en" data-template={template?.id}>
  <head>
    <link rel="canonical" href={canonical} />
    {!template && <link href="…original theme fonts…" rel="stylesheet" />}
    {template?.fonts && <link href={`https://fonts.googleapis.com/css2?${template.fonts}&display=swap`} rel="stylesheet" />}
```

The page must be server-rendered (or the cookie read client-side) for the switch to follow the visitor.

**Header**: a Templates dropdown built from `STORE_TEMPLATES` with `templateHref(Astro.url, t.id)`, `rel="nofollow"` and `aria-current` on the active one. The trigger is a `<button>` so the dropdown opens on `:focus-within`.

**Mobile menu** on `<details>`:

```astro
<details class="mobile-nav" data-mobile-nav>
  <summary class="nav-trigger" aria-label="Menu"><span></span><span></span><span></span></summary>
  <div class="mobile-nav-panel"> …links, templates group, account… </div>
</details>
```

```css
.nav-trigger { list-style: none; }
.nav-trigger::-webkit-details-marker { display: none; }
.mobile-nav-panel { position: absolute; top: 100%; left: 0; right: 0; max-height: calc(100dvh - 64px); overflow-y: auto; }
.mobile-nav[open] .nav-trigger span:nth-child(1) { transform: translateY(5.5px) rotate(45deg); } /* …burger → × */
```

The header must be `position: sticky` (it becomes the containing block). A small script adds close-on-link, Escape and a body scroll lock on the `toggle` event.

**Placeholder art**: render `<ProductArt type={…} title={…} />` inside each image box only when there is no product image:

```astro
{c.image ? <Image image={c.image} alt={c.title} /> : <ProductArt type={c.type} title={c.title} />}
```

## Check

See `../../scripts/`: `shoot-store.cjs`, `check-cart-menu.cjs`, `contrast.cjs`, `seo-snapshot.py`.
