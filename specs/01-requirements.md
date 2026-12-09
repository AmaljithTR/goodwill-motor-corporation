# Requirements (draft)

## Users
- **Buyers**: workshops, retailers, fleet owners, vehicle owners. Often searching by part number, mostly on phones.
- **Staff**: maintain the catalogue.

## Public site
| Page | Contents |
|---|---|
| Home | Search, brand logo wall, brand network, why choose us, contact |
| Products | Every product from every brand in one list; filter by brand; pagination for large lists |
| Search | By product name or brand (spaces and hyphens ignored), including alternative brand names such as AEPL or Toyo; suggestions while typing |
| Product | Photos, brand, description, specifications, part number when known, more from the same brand, enquiry buttons |
| Brands | A page of all brand logos, and one page per brand with the products under it. There are no categories: the structure is brand, then product |
| About | About us, vision and mission (text from the customer's presentation). Authorisation certificates and awards when the customer supplies the photos |
| Contact | Address, map link, phones, WhatsApp, email, business hours |
| Privacy, Terms, Warranty and returns | Customer-approved wording |
| Page not found | Search box and contact options |

## Enquiry
- Call: `tel:` link. Email: `mailto:` with subject and part number filled in.
- WhatsApp: `wa.me` link with a ready message naming the product and brand (and part number when known).
- **Enquiry list**: collect several parts and send them in one WhatsApp or email message. Kept on the buyer's device; no account.

## Admin portal (staff only)
A separate application on its own address (for example `admin.<domain>`), not linked from the public site.

**Sign-in:** work email plus a one-time code. Only addresses on the staff list get a code. No passwords.

**Roles**
- Owner: everything, including prices, voiding receipts, business details and the staff list.
- Staff: products (without price changes), creating and printing receipts.
- The exact split is to be confirmed (open question 15).

**Products and brands**
- Create, read, update, archive and restore products. Permanent delete only from archived.
- Create, rename and delete brands (name, logo); deletion is blocked while the brand has products.
- Several photos per product, resized automatically; reorder and remove. Draft or published status.
- A staff-only price per product, used on receipts and never shown on the public site.
- CSV import (preview and per-row errors before saving) and export.

**Receipts**
- Pick products, set quantity and rate, discount, optional tax percentage, customer and payment mode.
- Sequential numbers. Saved receipts keep their own copy of names and prices.
- Search by number, customer, phone or date. Daily sales export (CSV) for the accountant.
- Print on A4 or 80 mm thermal paper. Void instead of delete.
- This is a receipt, **not a GST tax invoice** (see open question 12).

**Analytics**
- Visits, enquiry clicks by channel, most viewed products, searches with no results, receipt count and value.
- Periods: 7, 14 and 30 days.

**Also:** change log, business details for receipts, staff list.

## Also standard
Light and dark themes, SEO (clean URLs, sitemap, product and local-business structured data), social share previews, cookie-free analytics, Google Business Profile link, accessibility to WCAG 2.1 AA.

## Not in v1
Online payment, cart and checkout, customer logins, stock management, GST invoicing, sync with billing software, vehicle (make/model/year) finder, Malayalam version, enquiry form. Each can be added later.

## Acceptance (v1)
- A buyer finds a known part number in two actions or fewer.
- A published change is visible on the site within 1 minute.
- Staff can add a product with a photo in under 2 minutes.
- Budgets in `04-security-performance.md` pass.

## Working assumptions
Fewer than 20,000 products; no prices or stock on the public site; vehicle finder in a later phase.
