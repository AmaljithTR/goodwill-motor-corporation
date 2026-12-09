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
- **Navigation:** floating glass pill bar; light and dark themes (follows the device, with a toggle).
- **Motion:** belt drive, aurora backdrop with pointer tilt, brand strip, scroll-driven exploded bearing, scroll-filled tagline, card spotlight, page transitions with the part image carrying over. All reduce or stop for reduced-motion users.
- **Contact:** one floating button, bottom right on every public screen, opens WhatsApp, Call and Email. On product pages the message names the part.
- **Public screens:** Home, Catalogue, Product, Brands, About, Contact, search overlay, enquiry list.
- **Admin portal (`admin.html`):** email-code sign-in, Dashboard, Products, Categories, Brands, Receipts (A4 and 80 mm print), Activity, Settings. Calmer than the public site.
- **Chart colours:** #1F56D8, #1BAF7A, #EDA100 (colour-blind checked; legend and table view provided).

## Placeholders to replace
- Logo is extracted from the signboard photo; use the original vector file in the build.
- Part artwork is illustrative; use real product photos.
- Products, part numbers, categories and company story are samples.
- Admin sign-in is simulated: no email is sent. Analytics figures and prices are samples.

## Note for build
The animated hero and fonts must stay within the budgets in `specs/04-security-performance.md` (inline SVG, subset fonts).

## Alternative direction: v2 (`prototype-v2.html`, `admin-v2.html`)
Final choice between v1 and v2 is pending.
- Charcoal background, Goodwill blue hero panel with dot texture and rising glow.
- Dashed section rules, thin-bordered grids, tabbed brand window, category tabs, category shortcuts and popular searches in the hero.
- Connected parts network: a drifting mesh of soft points filling the section, in the colours of the page (white in light mode). Categories, brands and sub-categories are linked; tapping one traces its connections. Nodes and links come from the product list (from the database in the live site). Brands with no listing appear faintly.
- Scroll-driven exploded bearing, carried over from v1.
- Light by default with a dark toggle. Layout ideas were inspired by cloudflare.com; colours, text and graphics are our own.
- Same features and sample data as v1.
