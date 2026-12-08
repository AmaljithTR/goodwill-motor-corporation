# Architecture and cost

## Recommended stack
| Layer | Choice | Why |
|---|---|---|
| Framework | Astro + TypeScript | Sends almost no JavaScript; server rendering where needed |
| Admin UI | React islands inside Astro | Rich forms only where staff need them |
| Styling | Tailwind CSS | Small CSS output, consistent tokens |
| Hosting/runtime | Cloudflare Workers | Edge delivery with Indian locations; DDoS protection included |
| Database | Cloudflare D1 (SQLite) + Drizzle | Free tier fits a catalogue; full-text search built in (FTS5) |
| Images | Cloudflare R2 | No egress charges |
| Admin login | Cloudflare Access (email code or Google) | No passwords to store or leak |
| Validation | Zod | One schema for forms, API and import |
| Tests/CI | Vitest, Playwright, GitHub Actions | Acceptance criteria run on every change |

## Shape
    Buyer -> Cloudflare edge (cache, WAF) -> Worker -> D1 (catalogue, search)
                                                  \-> R2 (photos)
    Staff -> Cloudflare Access (login) -> /admin and /api/admin -> same Worker

Catalogue pages are rendered on the server and cached at the edge for up to 60 seconds, so edits appear quickly without a rebuild or cache purging. Photos are resized to WebP in the staff member's browser before upload, which avoids a paid image service.

## Alternatives considered
| Option | Why not first choice |
|---|---|
| Next.js + Supabase + Vercel | Vercel's free plan excludes commercial use; free Supabase projects pause when idle; paid tiers cost about US$20-25/month each |
| WordPress + shared hosting | Cheap to start, but plugin patching is an ongoing security and speed burden |
| Fully static site rebuilt on each edit | Fastest, but edits take minutes and very large catalogues hit file limits |
| VPS with Node and Postgres | Monthly fee plus server patching and backups on us |

## Running cost (estimate)
Prices are from memory (mid-2026) and **must be checked on vendor pages before quoting the customer**.

| Item | Expected |
|---|---|
| Workers, D1, R2, Access (free tiers) | ₹0 |
| Domain (.in or .com) | about ₹800-1,500 per year |
| Email forwarding on own domain (Cloudflare Email Routing) | ₹0 |
| If traffic or server CPU outgrows free tier (Workers Paid) | about US$5 per month |

Development and maintenance fees are separate and not covered here.

## To prove before committing (short spike, Phase 1)
- Server rendering stays within the free plan's per-request CPU limit.
- FTS5 handles partial part-number matches well enough on D1.
- Backup: D1 export does not handle search (virtual) tables, so export base tables only and rebuild the index on restore.
