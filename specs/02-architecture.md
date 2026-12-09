# Architecture and cost

## Recommended stack
| Layer | Choice | Why |
|---|---|---|
| Framework | React Router 7 (framework mode) + TypeScript | Server-rendered React; builds for Vercel (demo) and Cloudflare Workers (production). See `docs/hosting.md` |
| Admin UI | React (same stack, second app) | Rich forms only where staff need them |
| Styling | Tailwind CSS | Small CSS output, consistent tokens |
| Hosting/runtime | Cloudflare Workers | Edge delivery with Indian locations; DDoS protection included |
| Database | Cloudflare D1 (SQLite) + Drizzle | Free tier fits a catalogue; full-text search built in (FTS5) |
| Images | Cloudflare R2 | No egress charges |
| Admin login | Cloudflare Access (email code or Google) | No passwords to store or leak |
| Analytics | Cloudflare Web Analytics for visits; own anonymous events (enquiry click, product view, empty search) in D1 or Workers Analytics Engine | Feeds the admin dashboard without tracking people |
| Receipt printing | Browser print with A4 and 80 mm layouts | No print server or driver software of our own |
| Validation | Zod | One schema for forms, API and import |
| Tests/CI | Vitest, Playwright, GitHub Actions | Acceptance criteria run on every change |

## Shape
    Buyer -> Cloudflare edge (cache, WAF) -> Worker -> D1 (catalogue, search)
                                                  \-> R2 (photos)
    Staff -> Cloudflare Access (email code) -> admin.<domain> (separate Worker) -> same D1 and R2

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
- Event volume stays within free write limits (store daily totals, not one row per event).
- The thermal printer model prints the 80 mm layout correctly from the browser.
- Whether dashboard visit figures can be read from Cloudflare Web Analytics, or must be counted by our own events.
- Server rendering stays within the free plan's per-request CPU limit.
- FTS5 handles partial part-number matches well enough on D1.
- Backup: D1 export does not handle search (virtual) tables, so export base tables only and rebuild the index on restore.

## Open decision: framework
| Option | Good | Trade-off |
|---|---|---|
| Astro with React components (table above) | Fastest public pages, strong for search engines | Page layouts use Astro's own syntax |
| React Router (server rendered) with Hono | One familiar way of writing everything | More JavaScript on phones: the public budget would rise from 30 KB to about 100 KB |

Choose React Router if whoever maintains the site knows React well. A plain single-page app is not suitable for the public pages. Workers is not a full Node.js server: Node compatibility mode covers much of it, but not packages needing native binaries.

## Cloudflare services and free limits
From memory; verify on Cloudflare's pricing pages.

| Service | Job | Free allowance |
|---|---|---|
| Workers | Website and backend | 100,000 requests a day, 10 ms CPU each; static files do not count |
| D1 | Data and search | 500 MB per database, 5 million rows read and 100,000 written a day |
| R2 | Photos and backups | 10 GB, 1 million writes and 10 million reads a month; likely needs a payment card |
| Access | Staff sign-in | Up to 50 users |
| DNS, SSL, CDN, DDoS | Domain, HTTPS, speed, protection | Included |
| WAF | Attack and abuse rules | Basic rules and one rate limit |
| Web Analytics | Visits without cookies | Included |
| Email Routing | Domain address forwarded to Gmail | Receiving and forwarding only |

**At launch:** move to Workers Paid (about US$5 a month). Hitting a free daily limit can make the site return errors until it resets.

## Environments, deploys and backups
- Local (simulated with `wrangler`), staging (behind login, for customer review) and production, each with its own data.
- Private GitHub repo; GitHub Actions tests and deploys to staging; production needs approval.
- D1 point-in-time restore (about 7 days free, 30 paid) plus a nightly export to R2.
- Cloudflare account and domain in Goodwill's name with their card; developer added as member.
- Cloudflare API token is stored in GitHub secrets by a person, never committed or shared in chat.

## Cloudflare compared with AWS
For this catalogue Cloudflare is simpler and cheaper (about ₹0 to US$5 a month, against roughly US$15-40 on AWS with a managed database). AWS suits heavier needs such as billing or inventory sync and large background jobs. Figures are rough estimates.
