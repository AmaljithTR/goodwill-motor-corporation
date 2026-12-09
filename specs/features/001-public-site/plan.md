# 001 Plan

## Framework decision (replaces "Astro" in 02-architecture)
**React Router 7 (framework mode, server rendering) with TypeScript.** The owner chose React. It renders on the server, so pages are fast and readable by search engines, and one codebase can target both hosts.

- Pinned to **7.x**, not 8: Vercel's `@vercel/react-router` adapter only supports 7 (checked 9 Dec 2026). Move to 8 when the adapter does.
- Hono for the admin API arrives with the admin slice. It is not needed for this read-only slice.

## Running on two hosts
| | Vercel (customer demo) | Cloudflare Workers (production) |
|---|---|---|
| Switch | `HOST=vercel` (default) | `HOST=cloudflare` |
| Build | `react-router build` with the Vercel preset | `react-router build` with `@cloudflare/vite-plugin` |
| Entry | adapter's own server entry | `workers/app.ts` |
| Data | sample data in memory | sample data now; D1 binding later |
| Not available | D1, R2 and Access bindings | Node-only libraries |

The app code uses only web-standard APIs (`Request`, `Response`, `fetch`, Web Streams, Web Crypto), so the same pages run on both. Anything host-specific lives in `apps/web/workers/` and the two config files.

## Data layer
`packages/catalogue`: `Catalogue` interface, sample data, search ranking, tests. Pages call `getCatalogue()`; a later slice adds a D1 implementation chosen by the host.

## Dependencies added (and why)
| Package | Why |
|---|---|
| react, react-dom, react-router, @react-router/dev | The framework |
| @vercel/react-router | Vercel adapter (demo host) |
| @cloudflare/vite-plugin, wrangler | Cloudflare build and local runtime |
| @fontsource-variable/archivo | Self-hosted font, no third-party request |
| vitest | Tests for the catalogue |
| playwright (dev only) | Browser checks at several widths |

No Tailwind: the stylesheet is small and handwritten from the design tokens.

## Client JavaScript
Only the parts network (canvas), the theme toggle and the floating contact button. Everything else works without JavaScript.

## Known risks
- Vercel Hobby plan is for non-commercial use; fine for a design demo, but production should not stay on it.
- Pricing and plan limits for both hosts must be re-checked on vendor pages before quoting the customer.
