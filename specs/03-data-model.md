# Data model (draft)

| Table | Key fields |
|---|---|
| category | id, parent_id (null = top level), name, slug, image, sort_order, is_active |
| brand | id, name, slug, logo, is_active |
| product | id, category_id, brand_id, name, slug, part_number, part_number_norm, description, specs (JSON), status (draft/published/archived), featured, created_at, updated_at |
| product_image | id, product_id, r2_key, alt, sort_order |
| site_setting | key, value |
| audit_log | id, actor_email, action, entity, entity_id, diff (JSON), at |
| product_search | FTS5 index over name, part numbers, brand, category, description |

Rules
- Two visible levels (category, sub-category). Products belong to a sub-category.
- `part_number_norm` = uppercase with spaces and punctuation removed; search normalises the query the same way.
- Import matches on brand + normalised part number: existing rows update, new rows are created.
- Delete means archive. Categories with products cannot be removed.
- Later, if needed: `vehicle` and `product_fitment` tables for a vehicle finder.
