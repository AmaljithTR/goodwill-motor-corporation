# Online shopping later
Not part of v1. This records the options and what we do now to keep them open.

## What it adds
Customer accounts, cart, orders, stock, payments, GST invoices, delivery, returns and the matching legal pages. A payment gateway (for example Razorpay) takes card details, so we never store them. Customer login needs its own system; Cloudflare Access is for staff only.

## Options when the time comes
| Option | Best if | Trade-off |
|---|---|---|
| Extend this Cloudflare build | Control and low monthly cost matter | We build and maintain shop features |
| Shopify | Selling quickly matters | Monthly fees; site and admin largely rebuilt there |
| Medusa (open source) with Postgres | Trade pricing, several warehouses, large scale | Separate server hosting and more upkeep |

## Migration effort
- Easy: catalogue export as CSV or SQL; photos copy out of R2.
- Moderate: database to Postgres.
- Significant: moving to Shopify.

## Do now
- Permanent product codes and web addresses.
- Reserve tax and stock fields; store money as whole paise.
- Keep Cloudflare-specific code (database, storage, login) behind small modules.
