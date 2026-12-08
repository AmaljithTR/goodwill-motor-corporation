# Security and performance

## Performance budgets (mobile, 4G)
| Measure | Budget |
|---|---|
| Largest Contentful Paint | under 2.0 s |
| Interaction to Next Paint | under 200 ms |
| Layout shift | under 0.1 |
| JavaScript on public pages | under 30 KB compressed |
| Search suggestions | under 300 ms |
| Lighthouse (all four scores) | 95 or higher |

How: server HTML, edge caching, responsive WebP with set dimensions, lazy loading, self-hosted fonts, no third-party scripts, map as a link rather than an embed.

## Security controls
- Admin behind Cloudflare Access with an allow-list of staff emails; the Worker also verifies the Access token on every admin request. Disable alternate hostnames (`workers.dev`, previews) or protect them too.
- One public write endpoint (anonymous events): fixed list of event types, length limits, rate limited.
- Receipts hold customer names and phones: collect only what is needed, admin access only, covered in the privacy notice, agreed retention period.
- Parameterised queries only; escape search syntax; validate all input with Zod.
- Same-origin check on every admin write.
- Uploads: JPEG/PNG/WebP only, verified by content, size-capped, renamed; no SVG.
- Strict Content-Security-Policy, HSTS, frame blocking, nosniff, referrer policy.
- Neutralise spreadsheet formulas in CSV export.
- Rate limit search; Cloudflare WAF and bot protection on.
- Secrets in Cloudflare/GitHub secret stores; dependency alerts and lockfile; two-factor login on all owner accounts.
- Nightly database backup to R2, restore tested before launch.
- Public visitors: no personal data stored; analytics without cookies. Search terms are stored only as counts, with long digit strings removed.

"Peak" here means meeting these measurable controls. No system is risk free, so dependency updates and a periodic review are part of maintenance.

- Roles are enforced on the server for every admin request, not only hidden in the screens.

## Ownership
Domain and Cloudflare account are registered to the customer; we are added as members.
