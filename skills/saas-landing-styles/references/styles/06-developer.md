# 06 Developer split

Code first and precise. Builders see how it works straight away. In the spirit of Vercel, Supabase.

Working page: `templates/html/06-developer.html` (any stack) · `templates/astro/components/Developer.astro` (Astro)

## Fonts
Geist 600 for display (-0.05em); Geist body; Geist Mono for eyebrows, code, tags and versions.

## Colour
| Token | Value |
|---|---|
| Background | `#FFFFFF` |
| Soft | `#FAFAFA` |
| Line | `#EAEAEA` |
| Ink | `#0B0B0B` |
| Muted | `#5F5F5F` |
| Green | `#11A36A` |

## Menu
Compact bar: logo, a docs search with ⌘K hint, links, a GitHub link, black 'Get started'. Mobile: full-screen sheet.

## Hero
Split on a faint grid background: version pill, kicker, headline, lede, buttons and the install command; right, a terminal that types the command and prints results line by line.

## Sections
Bordered metric strip; bento grid (one big card with the admin); runtime tabs (Cloudflare / Vercel / Node) showing config; migration as a code diff (+/−); steps in one bordered strip; hosts as a muted logo row; pricing with limits as tick lists.

## Images
Terminals, code, diffs and config files are the imagery. Product UI appears once, small.

## Motion
CSS steps() typing, lines appearing on a timer; radio-input tabs. Motion for richer sequences.

## Rules
- Code must be real and runnable.
- Mono only for code-like text; headings stay in Geist.
- Keep the green for success states and eyebrows.
