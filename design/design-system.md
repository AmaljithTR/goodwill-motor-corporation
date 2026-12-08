# Design direction (v0.2)

## Idea
Precision parts, shown like precision parts. The signature element is a working belt drive in the hero: pulleys turn at matching surface speed, echoing the power transmission kits displayed at the shop.

| Token | Value | Use |
|---|---|---|
| Night | #06122A | Hero, footer, admin rail |
| Cobalt | #1F56D8 | Primary actions, links |
| Cyan | #38BDE8 | Gradient start, focus ring |
| Violet | #3F3AC0 | Gradient end |
| Paper | #F4F6FB | Page background |
| Ink | #0C1A36 | Text |
| WhatsApp green | #0F7A46 | WhatsApp action only |

- **Type:** Archivo variable (expanded for headings, normal for text); IBM Plex Mono for part numbers. Both self-hosted, SIL Open Font License.
- **Shape:** pill-ended buttons and search, taken from the outline around the logo.
- **Motion:** belt drive and brand strip only; both stop for reduced-motion users.
- **Contact:** one floating button, bottom right on every public screen, opens WhatsApp, Call and Email; closes on a second tap, outside tap or Escape. On product pages the message names the part.
- **Screens:** Home, Catalogue, Product, Brands, About, Contact, search overlay, enquiry list, Admin (products, editor, categories, import, activity).

## Placeholders to replace
- Logo is extracted from the signboard photo; use the original vector file in the build.
- Part artwork is illustrative; use real product photos.
- Products, part numbers, categories and company story are samples.
- "Admin demo" appears in the menu only for the preview.

## Note for build
The animated hero and fonts must stay within the budgets in `specs/04-security-performance.md` (inline SVG, subset fonts).
