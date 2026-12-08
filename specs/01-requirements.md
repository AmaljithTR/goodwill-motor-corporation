# Requirements (draft)

## Users
- **Buyers**: workshops, retailers, fleet owners, vehicle owners. Often searching by part number, mostly on phones.
- **Staff**: maintain the catalogue.

## Public site
| Page | Contents |
|---|---|
| Home | Search, categories, authorised brands, about summary, contact |
| Catalogue | Category > sub-category > product; filter by brand; sort; pagination |
| Search | By name, part number (spaces and hyphens ignored), brand, category; suggestions while typing |
| Product | Photos, part number, brand, description, specifications, related items, enquiry buttons |
| Brands | One page per brand with its products |
| About | Company story, why choose us |
| Contact | Address, map link, phones, WhatsApp, email, business hours |
| Privacy, 404 | Standard |

## Enquiry
- Call: `tel:` link. Email: `mailto:` with subject and part number filled in.
- WhatsApp: `wa.me` link with a ready message naming the product, part number and page link.
- **Enquiry list**: collect several parts and send them in one WhatsApp or email message. Kept on the buyer's device; no account.

## Admin (staff only)
- Create, read, update, archive and restore products.
- Manage categories, sub-categories and brands.
- Upload several photos per product; resized automatically.
- Draft or published status.
- Bulk import and export (CSV/Excel) with a preview and per-row errors before saving.
- Change log: who changed what, and when.
- Edit contact details and business hours.

## Also standard
SEO (clean URLs, sitemap, product and local-business structured data), social share previews, cookie-free analytics, Google Business Profile link, accessibility to WCAG 2.1 AA.

## Not in v1
Online payment, cart and checkout, customer logins, live stock or price sync with billing software, vehicle (make/model/year) finder, Malayalam version, enquiry form. Each can be added later.

## Acceptance (v1)
- A buyer finds a known part number in two actions or fewer.
- A published change is visible on the site within 1 minute.
- Staff can add a product with a photo in under 2 minutes.
- Budgets in `04-security-performance.md` pass.
