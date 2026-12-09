# 001 Public site: first slice

Status: draft, approved to start by the owner on 9 Dec 2026.

## Goal
A buyer can find a part by category, sub-category, brand or search, then enquire by WhatsApp, phone or email. This slice runs on **sample data only** and is for the customer demo.

## In scope
- Pages: home, catalogue (search and filters), product, brands, about, contact, not found.
- Search by part number or name; filter by category, sub-category and brand; pagination.
- Enquiry buttons on every product and a floating contact button: WhatsApp (message prefilled with product name and part number), call, email.
- Home page: hero search, category shortcuts, connected parts network, three-step explainer, contact call-to-action.
- Light and dark themes (light by default), reduced-motion respected, keyboard usable.
- `robots.txt`, `sitemap.xml`, page titles and descriptions, product structured data (no prices).
- Runs on **both** Vercel (demo) and Cloudflare Workers (production) from one codebase.

## Out of scope (later slices)
Admin portal, login, database, image upload, analytics events, receipts, enquiry list (multi-part), vehicle-based search, online shopping.

## Acceptance criteria
1. Typing a part number with or without dashes or spaces finds the product (`sample1001`, `SAMPLE-1001`).
2. A category, sub-category or brand filter narrows the results and the address reflects it (shareable link).
3. A search with no results says so and offers WhatsApp.
4. Every product page has working WhatsApp, call and email links with the product and part number in the message.
5. A category with no listed products still opens and shows "Online listing coming soon" with a WhatsApp button.
6. The network on the home page lists every category and brand, works with touch and keyboard, and pauses when off screen.
7. No horizontal scroll from 320 px to 1920 px.
8. `npm run build` succeeds for both hosts, and the Cloudflare build passes a dry-run deploy check.
9. All sample parts are obviously fake (`SAMPLE-...`) and the site says it is a design preview.

## Data rules
- Money is not shown (enquire only).
- The data layer is an interface (`Catalogue`) so the sample data can be replaced by D1 without touching pages.
- Contact numbers read from the signboard photo are **unconfirmed** until the customer verifies them.
