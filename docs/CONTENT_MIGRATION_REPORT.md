# Content Migration Report

What moved from the original WordPress site (marbleservices.lk) into the new build, what changed and why, and what still needs the client. The detailed source inventory is in `CONTENT_AUDIT.md`.

**Principle:** the original site is the single source of truth. Business facts, figures, names, project lists, service descriptions and images are carried over verbatim. Nothing was invented. Gaps are left visible and listed in §5, not filled in.

## 1. Summary

| | Original | New |
|---|---|---|
| Public pages | 18 URLs (incl. empty `/blog/`, `/my-account/`) | 15 pages at the **same URLs** + 3 redirects (incl. `/our-technology/`, removed at the client's request) |
| Images used | 80 of 152 media-library items (the rest were unused theme or plugin files and duplicates) | 75, re-organised under `public/images/` and served as AVIF/WebP (the 5 equipment photos were dropped with the Technology page) |
| Services | 4 + grout cleaning (homepage only) | 4 service pages + grout cleaning on `/services/` |
| Projects | 15 (3 with case-study pages) | 15 (same 3 case-study pages) |
| Before/after pairs | 0 linked (footer link was `#`); 1 pair unused in the media library | 1 (that genuine pair), interactive slider |
| Testimonials / FAQs / blog posts | none | none, and no placeholder sections |
| Search indexing | `noindex, nofollow` on every page | indexable, with sitemap and structured data |

## 2. Page-by-page

| Original URL | New page | Content carried over |
|---|---|---|
| `/` | `src/app/page.js` | Hero slide titles (6), "Better Floor Better Future", intro, the 4 counters (200+, 2000+, 30+, 40+), services, projects, partner logos. Original copy is reused in the "Why choose us" cards (see §3) |
| `/about-us/` | `about-us/page.js` | All 6 paragraphs, vision, mission, both directors with phone, email and photo |
| `/services/` | `services/page.js` | All 4 services + grout cleaning, with original summaries and images |
| `/marble-granite-service/` | `marble-granite-service/page.js` | Overview, list, every sub-section (Cut and Polishing, Crystallizing, …) and gallery |
| `/terrazzo-floor-repair/` | `terrazzo-floor-repair/page.js` | Overview and every sub-section |
| `/wooden-flooring-and-furniture-services/` | `wooden-flooring-and-furniture-services/page.js` | Wooden-specific original copy from `/services/` (overview + wood floor cleaning paragraph) and images. See §5 |
| `/protection-sealer/` | `protection-sealer/page.js` | Overview and every sub-section |
| `/works/` | `works/page.js` | All 15 projects with their Maintains / First Cut categories (as a working filter), recent work photos, partner logos |
| `/kingsbury-hotel/` `/marino-beach-hotel/` `/amaya-hills-kandy/` | same paths | Full case-study text, project type, client link, images |
| `/our-technology/` | **Removed** at the client's request → 301 to `/services/` | Not carried over: the equipment list, its homepage section and its menu/footer links were all removed |
| `/gallery/` | `gallery/page.js` | The original page was empty. It is now built **only from the site's own media**: the before/after pair, recent work, project and service photos, each captioned with its project or service |
| `/contact-us/` | `contact-us/page.js` | Phone, both emails, address, hours, customer-service text, social links, directors' emails. Form fields match the original (First Name, Last Name, Email, Phone Number, Subject, Message, "Submit Form") |
| `/quotation/` | `quotation/page.js` | Original fields + "Select Service" with the original options |
| `/privacy-policy/` | `privacy-policy/page.js` | The original page was empty. It shows a contact line only, **no invented legal text** |
| `/blog/` | 301 → `/` | No posts existed |
| `/my-account/` | 301 → `/contact-us/` | WooCommerce leftover with no customer accounts |

## 3. What changed and why

**Presentation, not facts.**

- **Layout and design:** fully redesigned (dark and ivory marble palette, gold accents, editorial typography), with a 3D marble hero, before/after slider, Works filter, lightbox and mega menu.
- **Section labels:** short headings and eyebrows were written for the new layout. None of them states a new fact:
  - "What we do", "Selected work", "Case study", "Why choose us", "Surfaces we care for", "See the restoration", "Recent work", "Other services"
  - one-line intros such as "Drag the handle to compare…"
  - the Projects intro "Hotels, offices and landmark buildings across Sri Lanka — from first cut to monthly maintenance.", which summarises the original project list and its two categories.
- **"Why choose Marble Doctor?":** this section is new as a layout. Every card quotes a sentence from the original About Us text (founded 1996, market leader, German and Italian best practices, skilled professionals, own cleaner range, complimentary sample cleaning).
- **SEO titles:** one corrected: About Us drops "| Best 2024". Descriptions truncated by Rank Math ("....") are tidied to a single ellipsis. Everything else is unchanged.

**Removed:**

- **Our Technology page** (`/our-technology/`), at the client's request: the page, the homepage equipment section, the header and footer links, the sitemap entry and the 5 equipment images. The old URL 301-redirects to `/services/` so existing links and search results don't break.

- **Lorem ipsum text** under the homepage project cards. It was placeholder text, not content.
- **"Dubai" menu item:** it linked to `#`.
- **Twitter and Pinterest icons:** they linked to `#`. Facebook, Instagram, LinkedIn and YouTube are kept.
- **Newsletter signup** (Mailchimp): not rebuilt because there are no list credentials. It can be added once an endpoint exists.
- **WhatsApp button:** the number wasn't verified as a WhatsApp account.
- **Opening hours in structured data:** the visible text ("Open 24 Hours 7 Days") and the old schema (09:00–17:00) contradict each other. The visible text is kept on the page; the schema field is left out until the client confirms.

## 4. Assets

All 75 images come from the original media library. Each was renamed descriptively and sorted into `logo/ hero/ about/ team/ services/ projects/ gallery/ before-after/ partners/`. Every original upload URL, including WordPress's resized `-1024x682` variants, 301-redirects to the new file. **No stock, AI-generated or third-party images were added.** The marble surfaces in the 3D hero are generated procedurally; they are decorative and are not presented as project photos. Full list: `ASSET_INVENTORY.md`.

## 5. Still needed from the client

These gaps are deliberately left open rather than filled with invented content:

1. **Wooden flooring page text.** The original page body was the marble page's text pasted in by mistake, so the new page uses the wooden-specific text from the original `/services/` page instead. Detailed sub-sections are needed.
2. **Terrazzo installation paragraphs** describe marble tiles. They are carried over as published; please confirm or correct.
3. **Opening hours:** 24/7, or 09:00–17:00?
4. **Project categories:** Hayleys, Colombo Fairway and Amaya Hills appear under different categories in different places on the old site. The Works page category was used.
5. **Privacy policy:** the legal text.
6. **More before/after pairs:** matched photos (same surface, same angle). The slider supports any number.
7. **Testimonials and FAQs:** real ones, if available. The sections and FAQ schema can be switched on once they exist.
8. **Twitter / Pinterest:** real profile URLs, if any.
9. **Text for the other 12 projects,** if case-study pages are wanted for them.
10. **Form delivery:** which inbox receives enquiries, plus a Resend account or webhook (see README).

## 6. Verification

- `npm run build`: passes; all 20 routes are prerendered as static except the form API.
- `npm run lint`: clean.
- `scripts/check-site.mjs` against the production build checks all 18 original URLs (200 or a correct redirect, including `/our-technology/` → `/services/`), title, description, canonical, exactly one `<h1>`, valid JSON-LD, 68 images, sample image redirects, 404, robots, sitemap and manifest. All passed.
- Tested in the browser at 1440px, tablet (768px) and mobile (375px): navigation, mega menu, mobile drawer, before/after drag, Works filter, form validation and errors. There is no horizontal overflow on any page.
- Form API: validation errors (422), honeypot and the unconfigured-delivery path (503) tested. **Real email delivery has not been tested** because it needs the client's Resend key or webhook.
