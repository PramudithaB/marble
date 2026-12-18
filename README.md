# Marble Doctor: marbleservices.lk

A rebuild of [marbleservices.lk](https://marbleservices.lk) (MARBLE DOCTOR (PVT) LTD) as a fast, statically rendered Next.js site. All business content, images, URLs and SEO metadata come from the original WordPress site. Nothing was invented.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, Cache Components). **JavaScript only**, no TypeScript |
| Styling | Tailwind CSS 4 (design tokens in `src/app/globals.css`) |
| Animation | Motion (`motion/react`). Every animation respects `prefers-reduced-motion` |
| 3D | Three.js via React Three Fiber + drei: procedural marble slabs in the home hero |
| Icons | lucide-react |
| Fonts | Cormorant Garamond (display) + Manrope (body) via `next/font` |
| Images | `next/image`, AVIF/WebP |

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in form delivery, see below
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (all pages statically prerendered) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run check` | Crawls a running server (default `localhost:3000`) and checks status codes, titles, descriptions, canonicals, one `<h1>` per page, JSON-LD validity, internal links, images, redirects, 404, robots, sitemap. Pass another base URL with `node scripts/check-site.mjs <url>` |
| `npm run docs:seo` | Regenerates `docs/SEO_MIGRATION.md` and `docs/redirect-map.csv` from the live config |

## Environment variables

See `.env.example`.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical origin for canonicals, sitemap, OG and JSON-LD. Defaults to `https://marbleservices.lk` |
| `RESEND_API_KEY` + `CONTACT_TO_EMAIL` | One delivery option | Sends contact and quotation enquiries by email through [Resend](https://resend.com). `CONTACT_TO_EMAIL` accepts a comma-separated list. Set `CONTACT_FROM_EMAIL` to an address on a verified domain |
| `CONTACT_WEBHOOK_URL` | One delivery option | Alternatively, POSTs each enquiry as JSON to a webhook (Zapier, Make, n8n…) |
| `OPENAI_API_KEY` + `OPENAI_MODEL` | For the AI chat | Powers the chat assistant (server-side only). Optional tuning variables are in `docs/CHATBOT.md` |
| `LEADS_FILE_PATH` | No | Private file copy of chat enquiries on a persistent disk (dev default `./.data/leads.jsonl`) |

**Form behaviour without delivery configured:** in development the enquiry is logged to the server console. In production the API returns `503` and the form shows the phone number and email instead, so a lead is never silently dropped. Configure delivery before launch.

The form API (`src/app/api/contact/route.js`) validates on the server with the same rules as the client (`src/lib/validateEnquiry.js`) and has a honeypot field for bots. For heavier spam, add rate-limiting at the host (e.g. Vercel Firewall) or a CAPTCHA.

## Project structure

```
src/
  app/                    one folder per original URL (/about-us/, /kingsbury-hotel/ …)
    api/contact/          form endpoint
    sitemap.js robots.js manifest.js
  components/
    layout/               Header (mega menu, mobile drawer), Footer
    hero/                 HomeHero (slides + 3D)
    three/                MarbleScene, GPU marble texture shader
    sections/             homepage + service page sections
    projects/             Works grid/filter, lightbox, project detail
    before-after/         comparison slider
    forms/                EnquiryForm (contact + quotation)
    chatbot/              AI chat widget (see docs/CHATBOT.md)
    ui/                   Reveal, Button, PageHero, Breadcrumbs, Counter …
  data/                   ALL site content: company, services, projects, navigation, pages (SEO)
  lib/seo.js              metadata + JSON-LD builders
  lib/chatbot/            AI service layer, retrieval, prompt, validation, rate limits, lead storage
public/images/            migrated media, organised by type (see docs/ASSET_INVENTORY.md)
scripts/                  site checker, SEO doc generator, asset map
docs/                     audit + migration documentation
```

### Editing content

All copy lives in `src/data/*.js`. Pages read from these files, so there is nothing to change in components.

- **New project:** add an entry to `projects` in `src/data/projects.js` with an image in `public/images/projects/`. For a full case-study page, add `detail` and create `src/app/<slug>/page.js` (copy `kingsbury-hotel/page.js`) plus a `pageMeta` entry in `src/data/pages.js`.
- **New before/after pair:** add to `beforeAfterPairs` in `src/data/projects.js`. Both photos must be the same surface from the same angle.
- **Testimonials / FAQs:** add real ones to `src/data/testimonials.js`. The homepage section and FAQ schema are not built yet because the original site has none.

## AI chat assistant

A floating chat on every page answers questions about Marble Doctor's services in English, Sinhala and mixed language. It uses OpenAI, grounded in a knowledge base built from the site's own data, and collects enquiries with consent. Setup, security, limits and test results are in **`docs/CHATBOT.md`**. After adding a key, run `node scripts/chat-smoke-test.mjs <url>` and read the answers.

## 3D hero

The hero renders two marble slabs (Calacatta and Nero). Their texture is generated on the GPU by a noise shader at startup (`src/components/three/marbleTexture.js`), so there is no texture or HDR download. It:

- loads only on the client, after the page is interactive (`next/dynamic`, `ssr: false`)
- is skipped, with a static fallback shown, on small screens, with `prefers-reduced-motion`, Save-Data, low-memory/low-CPU devices, or no WebGL (`src/hooks/useCanRender3D.js`)
- pauses rendering whenever the hero is off-screen

## Deployment

Any Node host works; Vercel is the simplest.

1. Import the repository, set the environment variables above, deploy.
2. Point the `marbleservices.lk` DNS at the host and set `www` → apex (or the reverse) in the host's domain settings.
3. Run `node scripts/check-site.mjs https://marbleservices.lk`.
4. Follow the launch checklist in `docs/SEO_MIGRATION.md`. In particular, **the old site was set to `noindex`**, so submit the sitemap in Search Console.

All 94 redirects (old paths and every original `/wp-content/uploads/…` image URL) are in `next.config.mjs` and work on any host.

## Documentation

| File | Contents |
|---|---|
| `docs/CONTENT_AUDIT.md` | Every page and piece of content on the original site, with problems found and questions for the client |
| `docs/CONTENT_MIGRATION_REPORT.md` | What moved where, what changed and why, and what is still missing |
| `docs/ASSET_INVENTORY.md` | Every image: original URL, new path, dimensions, where it's used |
| `docs/SEO_MIGRATION.md` | URL map, titles, redirects, structured data, GEO, launch checklist |
| `docs/redirect-map.csv` | Full machine-readable redirect list |
| `docs/CHATBOT.md` | AI assistant: setup, environment variables, architecture, security, testing |
# marble
