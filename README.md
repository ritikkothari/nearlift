# NearLift

Local marketing for small businesses: free AI market reports, Instagram and offline marketing plans, plus website and ads-setup services.

**Stack:** Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · TypeScript (strict) · Tailwind CSS v4 · Motion · Lenis · Zod · Claude API (`@anthropic-ai/sdk`)

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in what you need; everything is optional for local dev
npm run dev                  # http://localhost:3000
```

| Script | |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint (incl. React Compiler rules) |
| `npx tsc --noEmit` | Type-check |

## Routes

| Route | What it is |
|---|---|
| `/` | Home: hero, how it works, tools, pricing, FAQ |
| `/market-report` | Free AI market report + 4-week ad plan |
| `/instagram-plan` | Free 4-week Instagram plan |
| `/offline-marketing` | Offline ideas + printable flyer text |
| `/website-design` | Website packages + request form |
| `/ads-setup` | Ads setup service + request form (first month free) |
| `/pricing`, `/privacy`, `/terms` | Pricing and legal |
| `/admin`, `/admin/inbox` | Owner sign-in and lead inbox (noindex) |

## Folder structure

```
src/
  app/                    Routes only (thin pages that compose sections/features)
    (site)/               Public pages sharing header + footer
    admin/                Owner area
    sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.svg
  components/
    ui/                   Design-system primitives (Button, Card, form fields…)
    layout/               Header, footer, logo
    sections/             Page sections (hero, pricing, FAQ, CTA…)
    motion/               Lenis smooth scroll, reveal/stagger, marquee
    charts/ tool/ seo/    Charts, shared tool result blocks, JSON-LD
  features/               Feature modules: schema + server actions + components
    market-report/ marketing-plan/ instagram-plan/ offline-marketing/
    business-profile/     Shared form + server-side tool runner
    ai-tools/             Server actions for the AI tools
    lead-requests/        Website/ads request forms, store, actions
    analytics/            GA4, Google Ads, Meta Pixel, consent banner
    admin/
  constants/              All copy, data, routes, SEO text, samples
  lib/                    Utilities; lib/server/* is server-only (env, AI, rate limit, admin session)
  hooks/ types/
```

**Conventions**
- No hard-coded copy in components: text and data live in `src/constants`.
- Every route is declared in `constants/routes.ts`; the sitemap and navigation read from it.
- Zod schemas are the single source of truth: types, Claude's structured output format and server validation.
- Prompts are built on the server from validated input; the client never sends raw prompts.

## SEO

- Per-page title, description, keywords, canonical, Open Graph and Twitter cards (`lib/seo/metadata.ts`, text in `constants/seo.ts`)
- Generated share image, `sitemap.xml`, `robots.txt`, web manifest
- JSON-LD: Organization, WebSite, FAQPage, BreadcrumbList, Service, WebApplication
- Every public page is statically prerendered; semantic HTML with one `<h1>` per page
- Search Console / Bing verification via env vars

## Ads & analytics

Set `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID` (+ conversion labels) and/or `NEXT_PUBLIC_META_PIXEL_ID`. Tags use Google Consent Mode v2 and a cookie banner; the Meta Pixel loads only after consent. Conversions fire on lead submit (`generate_lead`, Google Ads conversion, Meta `Lead`) and when a market report is generated.

## Before launch

- **Leads storage:** `features/lead-requests/store.ts` writes to `.data/leads.json`, which doesn't persist on serverless hosts. Set `LEADS_WEBHOOK_URL` and/or move the store to a database.
- **Rate limiting** is in-memory (per instance). Use a shared store (e.g. Upstash Redis) when running several instances.
- **Payments:** set Stripe Payment Links. There's no account system yet, so paid unlocks aren't verified server-side.
- **Legal text** in `constants/content/legal.ts` is a template; have it reviewed.
