# Data model (draft)

| Table | Key fields |
|---|---|
| brand | id, name, full_name, aliases (JSON), slug, logo, sort_order, is_active |
| product | id, brand_id, name, slug (unique within the brand), part_number (optional), part_number_norm, description, specs (JSON), price_paise (staff only), status (draft/published/archived), featured, created_at, updated_at |
| product_image | id, product_id, r2_key, alt, sort_order |
| site_setting | key, value |
| receipt | id, number (unique, sequential), customer_name, customer_phone, payment_mode, discount_paise, tax_percent, total_paise, status (paid/unpaid/void), created_by, created_at |
| receipt_line | id, receipt_id, product_id, name, part_number, qty, rate_paise |
| stat_daily | date, metric, key, count |
| audit_log | id, actor_email, action, entity, entity_id, diff (JSON), at |
| product_search | FTS5 index over name, part numbers, brand and its aliases, description |

Also: `staff` (email, role owner/staff).

Rules
- Each product has a permanent code and web address that never get reused.
- Reserve optional `hsn_code`, `tax_percent` and `stock_qty` on product for invoicing and online shopping later; unused in v1.
- No categories. Every product belongs to exactly one brand; the web address is `/brands/<brand>/<product>`. A product line such as "Water pumps" can exist under several brands.
- A "product" can be a product line (as in the customer's presentation) or an individual item; part numbers are optional until the customer has them.
- `part_number_norm` = uppercase with spaces and punctuation removed; search normalises the query the same way.
- Import matches on brand + normalised part number: existing rows update, new rows are created.
- Delete means archive; permanent delete only from archived, and never changes saved receipts.
- Brands with products cannot be removed.
- Money is stored as whole paise. Receipt numbers are assigned by the database in one transaction.
- Public queries never select `price_paise`.
- Later, if needed: `vehicle` and `product_fitment` tables for a vehicle finder.
