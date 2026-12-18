# Content Audit — marbleservices.lk

**Audited:** 17 December 2026
**Source of truth:** https://marbleservices.lk/ (WordPress, Elementor, Rank Math SEO)
**Method:** All pages listed in `page-sitemap.xml` and the WordPress REST API (`/wp-json/wp/v2/pages`) were downloaded and parsed. The REST API reported 0 posts, 0 portfolio items and 0 products. The media library (152 attachments) was searched for before/after images.

All migrated text lives in `src/data/*.js` and is kept word for word, original spelling included (for example "TERAZZO", "crystalizing"). The only changes are whitespace and joining text that Elementor had split across tags, such as "MARBLE DOCTOR (PVT" + ") LTD".

---

## 1. Page inventory

| # | Original URL | Original `<title>` | Content status | New route | Migrated |
|---|---|---|---|---|---|
| 1 | `/` | Marble Doctor - Better Floor Better Future | Full | `/` | ✅ |
| 2 | `/about-us/` | About Us - Best Marble Services in Sri Lanka \| Best 2024 | Full | `/about-us/` | ✅ |
| 3 | `/services/` | Services - Marble Doctor | Full | `/services/` | ✅ |
| 4 | `/marble-granite-service/` | No 01 Marble & Granite Services by Marble Doctor Sri Lanka | Full | `/marble-granite-service/` | ✅ |
| 5 | `/terrazzo-floor-repair/` | Terrazzo Floor Repair - Marble Doctor \| Expert Restoration | Full (see flags) | `/terrazzo-floor-repair/` | ✅ |
| 6 | `/wooden-flooring-and-furniture-services/` | Wooden Flooring & Furniture - Marble Doctor \| Expert Care | Body was a copy of marble text (see flags) | `/wooden-flooring-and-furniture-services/` | ✅ |
| 7 | `/protection-sealer/` | Protection Sealer - Marble Doctor \| Seal and Protect Marble | Full | `/protection-sealer/` | ✅ |
| 8 | `/works/` | Works Portfolio - Marble Doctor \| Our Project Showcase | Full (12 projects + 4 untitled photos) | `/works/` | ✅ |
| 9 | `/kingsbury-hotel/` | Kingsbury Hotel by Marble Doctor - Top 5-Star Luxuries | Full | `/kingsbury-hotel/` | ✅ |
| 10 | `/marino-beach-hotel/` | Marino Beach Hotel by Marble Doctor - Ultimate Luxury Stay | Full | `/marino-beach-hotel/` | ✅ |
| 11 | `/amaya-hills-kandy/` | Amaya Hills Kandy by Marble Doctor - Top 5 Luxurious Retreats | Full | `/amaya-hills-kandy/` | ✅ |
| 12 | `/our-technology/` | Our Technology - Marble Doctor S \| Advanced Solutions | Full | `/our-technology/` | ✅ |
| 13 | `/contact-us/` | Contact Marble Services - Reach Our Expert Team in Sri Lanka | Full | `/contact-us/` | ✅ |
| 14 | `/quotation/` | Quotation Request - Marble Doctor \| Get Your Free Quote | Form only | `/quotation/` | ✅ |
| 15 | `/gallery/` | Gallery - Marble Doctor \| Stunning Marble Restorations | **Empty on original** | `/gallery/` (built from original photos) | ✅ |
| 16 | `/privacy-policy/` | Privacy Policy - Marble Doctor \| Protecting Your Data | **Empty on original** | `/privacy-policy/` (no legal text written) | ⚠️ needs content |
| 17 | `/blog/` | Marble Services Blog … | **Empty, no posts** | 301 → `/` | ↪️ |
| 18 | `/my-account/` | My Account … | WooCommerce login, not used | 301 → `/contact-us/` | ↪️ |
| — | `/locations.kml` | Rank Math local sitemap | Empty placemark (no address/coordinates) | Not recreated | — |

---

## 2. Global content (header, footer, schema)

**Company names in use:** "Marble Doctor", "MARBLE DOCTOR (PVT) LTD", "MARBLEDOCTOR® (PVT) LTD", "MARBLEDOCTOR®", "Marble Doctor Service" (schema name), "Marble Doctor PVT LTD" (logo). All are kept where they appeared.
**Tagline:** "Better Floor Better Future" (logo spelling: "Better floor Better future")

**Contact details:**
- Phone: +94 77 646 0508 (header, footer, contact page, both directors)
- Emails: info@marbleservices.lk (header, footer, contact); sales@marbleservices.lk (the "Customer service" mailto link on the contact page); pradeep@marbleservices.lk; theekshana@marbleservices.lk
- Address: "Kelaniya, Kandy – Colombo Rd, 11600" (footer, and contact page "Our Office:")
- Hours: the contact page says "Open 24 Hours 7 Days", but the Rank Math schema says "Monday–Sunday 09:00-17:00". **⚠️ These conflict.** The site shows the visible wording; the schema omits hours until this is confirmed.

**Social links:**
- Facebook: https://www.facebook.com/profile.php?id=100066737544923
- Instagram: https://www.instagram.com/marbledoctorsl/
- LinkedIn: https://lk.linkedin.com/in/marble-doctor-5740b8134
- YouTube: https://youtube.com/@marbledoctorpvtltd (footer). The header YouTube link was `#`.
- Twitter and Pinterest in the footer pointed to `#`. **Not migrated:** there is no destination.

**Header navigation:** Home, About Us, Works, Services, Our Technology, Contact Us, "Dubai" (`#`), Sign in (`/my-account/`), and search.
- **⚠️ "Dubai"** has no page or content. It was not migrated, because adding it would imply an office that can't be verified. Confirm with the client.

**Footer:** "Sign up to Newsletter & Follow us" (Mailchimp form), Quick Links (Home, About Us, Services, Our Works), Useful links (Technology, Gallery `#`, Contact Us, Before & After `#`), "SECURED BY / We care about you and the safety of your details!", "Copyrights © 2023 Marble Doctor".
- The Gallery and Before & After links now go to `/gallery/` and `/gallery/#before-after`.
- **⚠️ Newsletter:** there are no Mailchimp list credentials, so the form was not rebuilt. It can be added once an endpoint exists.

---

## 3. Homepage (`/`)

**Hero slider (6 slides, original background images):**
1. CUT AND POLISH MARBLE FLOOR
2. CUT AND POLISH GRANITE FLOOR
3. CRYSTALLIZING MARBLE FLOOR
4. CRYSTALLIZING GRANITE FLOOR
5. STAIN REMOVAL MARBLE GRANITE
6. TERAZZO AND CERAMIC

**Intro:** H2 "We are the most awarded marble service provider in Sri Lanka" + 2 paragraphs + "Read More" → About Us. Image: `1tdct-min.jpg` (alt "marble doctor").
**OUR SERVICES:** 4 cards (Marble & Granite Service, Terrazzo Floor Repair, Wooden Services, Protection Sealer), each with its original short text.
**Counters (from `data-to-value`):** Industrial Projects 200+, Home Base Projects 2000+, Year Of Experience 30+, Our Staff 40+.
**OUR PROJECTS (9 cards):** ITC Hotel Colombo, Sheraton Kosgoda, Cinnamon Life Hotel, Kingsbury Hotel, Marino Beach Hotel, Weligama Bay Resort (each tagged "Maintains Project"); Taj Samudra Hotel, Hayleys Head Office, Fairway Colombo (each tagged "First Cut Project").
- **⚠️ Every project card description was Lorem Ipsum placeholder text.** It was not migrated. Cards show only the name, category and location.
**Buttons:** "View More" → Works; "Request A Quote" (`#`) → now `/quotation/`.
**OUR PARTNERS (7 logos):** Hayleys, Dialog, Kingsbury, Thilakawardhana Textiles, Marriott Resort Weligama Bay, Fairway Colombo, Marino Mall.

---

## 4. About Us (`/about-us/`)

- H2 "About Marble Doctor" + 6 paragraphs (founded 1996 by Mr. Pradeep Senanayake; market leader; Germany/Italy best practices; complimentary sample cleaning for first-time clients) — migrated verbatim.
- VISION and MISSION quotes — migrated verbatim. (The original MISSION quote has no closing quotation mark; it was kept as is.)
- Directors:
  - Mr. Pradeep Senanayake — Director — Contact No: +94 77 646 0508 — pradeep@marbleservices.lk — photo `IMG_2090.jpeg`
  - Mr. Theekshana Senanayake — Director — Contact No: +94 77 646 0508 — theekshana@marbleservices.lk — photo `IMG_2089.jpeg`
- No company values or dated timeline are published, so **none were invented**. The only date shown is "Founded in 1996".

---

## 5. Services

### `/services/` (overview)
Sections: Marble and Granite Services (2 paragraphs), Terrazzo Floor Repair (2 bullets), Wooden Flooring and Furniture Services (2 bullets), **Marble & Grout Cleaning** (2 bullets).
- The original H2 has a typo: "Marble and Granite Service**sble**". It was corrected to "Marble and Granite Services" as an obvious formatting fix.
- "Marble & Grout Cleaning" exists only on this page and has no detail page. It was migrated as its own service section.

### `/marble-granite-service/`
Sub-sections: Cut and Polishing (3 paragraphs), Maintenance (1 paragraph, split into 2 in the second layout), Installation (3 paragraphs). Background gallery: granite, marble bath, hotel, bath, luxury kitchen, marble wall, vanity.

### `/terrazzo-floor-repair/`
Sub-sections: Cut and Polishing (3 paragraphs), Maintenance (3 paragraphs), Installation (3 paragraphs + 2 paragraphs reused from the marble installation text).
- **⚠️** The first H2 on the original reads "Marble & Granite Service", left over from the page template. The new page uses the page's own title, "Terrazzo Floor Repair".
- **⚠️** The last two Installation paragraphs describe marble tiles. They were kept as published but flagged for client review.

### `/wooden-flooring-and-furniture-services/`
- **⚠️ The whole body of the original page is a copy of the marble "Cut and Polishing" text** under the heading "Marble & Granite Service". That text describes marble, not wood, so the new page uses the original **wooden** service text from `/services/` and the homepage card. The copied marble text stays on the marble page. Confirm with the client.
- Original page images: `wood-flor-min.jpg`, `w-min.jpg`, `woo-min.jpg`.

### `/protection-sealer/`
Sub-sections: Acid Resistant (3 paragraphs), Water Sealer Protection (100%) (1 paragraph, split into 2 in the second layout). Images: kitchen-res, pool, bathroom.

---

## 6. Works / Projects

**Filter categories:** All · Maintains Project · First Cut Project

| Project | Location (original) | Category (works page) | Detail page |
|---|---|---|---|
| Kingsbury Hotel | Colombo | Maintains Project | ✅ `/kingsbury-hotel/` |
| Marino Beach Hotel | Colombo | Maintains Project | ✅ `/marino-beach-hotel/` |
| Weligama Bay Resort | Weligama | Maintains Project | — |
| Taj Samudra Hotel | Colombo | First Cut Project | — |
| Hayleys Head Office | Colombo | (own class "hayleys-head-office"); "First Cut Project" on home | — |
| Shangri-La | Colombo | Maintains Project | — |
| Colombo Fairway | Colombo | Maintains Project ("First Cut Project" on home) | — |
| Dialog Axiata | Colombo | Maintains Project | — |
| Weligama Bay Marriott | Weligama | First Cut Project | — |
| Amaya Hills Kandy | Kandy | First Cut Project | ✅ `/amaya-hills-kandy/` |
| Mandarina Hotel Colombo | Colombo | First Cut Project | — |
| Altair Building Colombo | Colombo | First Cut Project | — |
| ITC Hotel Colombo | — (home only) | Maintains Project | — |
| Sheraton Kosgoda | — (home only) | Maintains Project | — |
| Cinnamon Life Hotel | — (home only) | Maintains Project | — |

**⚠️ Category conflicts:**
- Hayleys and Fairway are labelled differently on the home page and the works page. The works page label is used.
- The Amaya Hills detail page says "Project Type: Monthly Maintenance" while its works filter says "First Cut Project". Both are shown on the page as published.

**Detail page content:** Kingsbury (7 paragraphs, "Project Type: Monthly Maintenance"); Marino (heading "MARINO MALL – COLOMBO", 2 paragraphs, "Project Type: Monthly Maintenance"; the page title says "Marino Beach Hotel" while the body says "Marino Mall Hotel", and both were kept); Amaya Hills (14 paragraphs/sub-headings, "Project Type: Monthly Maintenance"). All verbatim.

**Untitled work photos on `/works/`:** 4 recent photos uploaded in 2025 (`Untitled-922-x-853-px.png`, `Untitled-540-x-500-px.png`, `IMG_0042-scaled.jpg`, `Untitled-design-23.png`). They have no captions or project names, so they appear in the gallery as "Recent work" with no project claimed.

---

## 7. Our Technology (`/our-technology/`)

> **Removed from the new site at the client's request.** `/our-technology/` 301-redirects to `/services/`. Recorded here as part of the original-site audit only.

| Item | Subtitle | Description |
|---|---|---|
| Disto Meter | Laser Distance Measuring | ✅ |
| Marble Gloss Meter | Marble-Granite Gloss Measurement | **none published** |
| Moisture Meter | — | ✅ |
| Hyper Grinder | Floor Grinder | ✅ |
| HTG-820RC Floor Grinder | — | ✅ |

---

## 8. Contact (`/contact-us/`) and Quotation (`/quotation/`)

- Contact form fields: First Name, Last Name, Email (Email Address), Phone Number (Mobile Number), Subject, Message. Button: "Submit Form".
- Quotation form fields: First Name, Last Name, Email, Phone Number, **Select Service** (Marble & Granite Service, Terrazzo Floor Repair, Wooden Services, Protection Sealer), Message.
- Both forms were rebuilt with validation and a Next.js route handler at `/api/contact`. Delivery is configured in `.env` (see README).
- "Customer service — Give us a call or send us an email whenever you like." — migrated.

---

## 9. Not present on the original site (not invented)

- **Testimonials:** none published, so there is no testimonial section.
- **FAQs:** none published, so there is no FAQ section and no FAQ schema.
- **Blog articles:** none.
- **Awards:** the site claims "most awarded marble service provider in Sri Lanka" but names no specific award. The claim is kept; no award list was added.
- **Service areas:** the only locations named are those of projects (Colombo, Weligama, Kandy) and the Kelaniya office.
- **Map coordinates:** none published (the KML placemark is empty). The contact page links to a Google Maps search for the published address instead of using coordinates.
- **Before/After:** the original footer link was `#`. One genuine pair (`before-min.png` / `after-min.png`, same lobby) was found in the media library and is used. **No other pairs exist.**

---

## 10. Items to confirm with the client

1. Hours: "Open 24 Hours 7 Days" vs schema "09:00–17:00".
2. Lorem Ipsum project descriptions on the old homepage: provide real text for each project.
3. Wooden flooring page body (marble text copied in by mistake).
4. Terrazzo installation paragraphs that mention marble tiles.
5. "Dubai" menu item.
6. Privacy Policy text: the original page was empty.
7. Project category conflicts (Hayleys, Fairway, Amaya Hills).
8. ~~Marble Gloss Meter description~~ (no longer needed: Technology page removed).
9. Twitter and Pinterest profiles, if any.
10. Every original page has `robots: nofollow, noindex`, so **the old site is hidden from search engines**. The new site is indexable. See SEO_MIGRATION.md.
