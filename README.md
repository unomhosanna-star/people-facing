# People Facing

A hospitality suite exploring better service delivery systems at both the macro and micro scale.
Lives at hosannaunom.com.

## How it fits together
- **Site:** Next.js (App Router) + TypeScript + Tailwind, in `src/`.
- **Publishing dashboard:** Sanity Studio, at `/studio`. Everything on the site (case studies, essays, videos,
  tools, templates, products, the home page text) is edited there. Changes appear on the site within about a minute.
- **Hosting:** Cloudflare Workers (via OpenNext), deployed automatically from the `main` branch.
- **Launch content:** `src/content/seed.json` (built by `npm run seed` from the old site's case files in `scripts/legacy`).
  It's what the site shows until the dashboard has content, and what the dashboard's **Import launch content** button copies in.

## Adding new kinds of things
`src/lib/taxonomy.ts` lists every content type, side and status. Add a line there and it appears in the
dashboard and the Library filters.

## Environment variables
| Name | What |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SITE_URL` | `https://hosannaunom.com` |

## Commands
- `npm run dev` — local development
- `npm run preview` — run it in the Cloudflare runtime locally
- `npm run deploy` — build and deploy to Cloudflare
