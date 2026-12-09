# 001 Public site: first slice

Status: updated 9 Dec 2026 after the customer's presentation (WEBSITE.pptx) and flyer (Goodwill1.pdf). The site has **no categories**: it has brands, and products under each brand.

## Goal
A buyer can find a brand, see the products under it, or search, then enquire by WhatsApp, phone or email. This slice runs on **sample data only** (the real brand and product-line names from the presentation, with no photos yet) and is for the customer demo.

## Structure
Brand, then product. Example: Gates > Timing belts. The same product line can sit under more than one brand (Gates and GMB both have Water pumps), so a product is identified by brand and name: `/brands/gates/water-pumps`.

## In scope
- Pages: home, brands, brand (its products), product, products (search and brand filter), about (about, vision, mission), contact, not found.
- 18 brands with logos cut from the flyer: Gates, NBC, Auto-Lek, AMP, VIR, Acey (AEPL), Hi-Q, Hilux, Tata TRAD (Toyo), Lumin Eye, Peco, MDS, Adon, Sheller, GMB, SKF, Prag, Tata Ficosa.
- Home page: hero with search, logo wall of all brands, connected network (brands, tap to fan out their products), why choose us, contact call-to-action.
- Search by product name or brand, including aliases (AEPL, Toyo); filter by brand; pagination.
- Enquiry buttons on every product and a floating contact button: WhatsApp (message prefilled with product and brand), call, email.
- Light and dark themes (light by default; logos always on white tiles), reduced motion respected, keyboard usable.
- `robots.txt`, `sitemap.xml`, page titles and descriptions, product structured data (no prices).
- Runs on **both** Vercel (demo) and Cloudflare Workers (production) from one codebase.

## Out of scope (later slices)
Admin portal, login, database, image upload, analytics events, receipts, enquiry list (multi-part), vehicle-based search, online shopping. Authorisation and Awards pages wait for the customer's photos.

## Acceptance criteria
1. The home page shows all 18 brand logos; each opens that brand's page listing its products.
2. Searching a product name, a brand name or an alias (AEPL, Toyo) finds the right products; every word typed must match.
3. A search with no results says so and offers WhatsApp.
4. Every product page has working WhatsApp, call and email links naming the product and brand.
5. The same product line under two brands opens separate pages; a product under the wrong brand is a 404.
6. The network on the home page lists every brand, fans out its products on tap, works with touch and keyboard, and pauses when off screen.
7. The word "category" appears nowhere on the site and `/catalog` no longer exists.
8. No horizontal scroll from 320 px to 1920 px.
9. `npm run build` succeeds for both hosts, and the Cloudflare build passes a dry-run deploy check.
10. Product photos show a "photo coming soon" picture until real photos exist.
