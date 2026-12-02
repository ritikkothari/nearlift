# NearLift

Local marketing for small businesses: market reports, 4-week ad plans, Instagram, offline and website help.

Built with Next.js (App Router). The page design was carried over unchanged from the "NearLift – Preview (new design)" prototype.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Variable | What it's for |
|---|---|
| `ANTHROPIC_API_KEY` | Live market reports, plans and translations (Claude). Without it, the sample report and plan still work. |
| `ADMIN_KEY` | Sign in at `/admin` to see website and ads requests in the inbox. |

## How it's put together

| Path | What it is |
|---|---|
| `app/_content/body.html` | Page markup |
| `app/globals.css` | All styles |
| `public/nearlift/app.js` | Page behaviour (tabs, forms, reports, plans, exports, translations) |
| `public/nearlift/claude-shim.js` | Gives the page script the `window.claude.use()` API it was written against, backed by the routes below |
| `app/api/sample` | Calls Claude server-side and returns JSON |
| `app/api/tickets` | Stores website and ads requests (`.data/tickets.json`) |
| `app/api/admin`, `app/admin` | Owner sign-in for the inbox |

## Before going live

- **Requests storage:** `lib/tickets.ts` writes to a local JSON file. That's fine locally, but serverless hosts (such as Vercel) don't keep files. Move it to a database (for example Postgres) before launch.
- **AI cost:** `/api/sample` has a simple per-IP limit (12 requests a minute). Tune it in `app/api/sample/route.ts`.
- **Contact fallback:** set `TICKET_FORM_URL` and `CONTACT_EMAIL` near the top of the tickets section in `public/nearlift/app.js`.
