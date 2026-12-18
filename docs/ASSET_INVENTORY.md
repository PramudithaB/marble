# Asset Inventory

Every image on the new site is an original asset from **marbleservices.lk/wp-content/uploads/**, downloaded at full resolution. WordPress resize suffixes such as `-1024x682` were removed so the originals could be fetched. The script that copies and renames the files is driven by `scripts/asset-map.json`.

- **No stock, AI-generated or third-party photos were added.** Decorative marble surfaces (the 3D hero slab and section textures) are drawn in code with procedural shaders and CSS gradients, not photographs, so they can't be mistaken for client work.
- `next/image` serves responsive AVIF/WebP versions, lazy-loads below-the-fold images and reserves their space to prevent layout shift.
- Alt text is written per image in `src/data/*.js`, based on the original alt or caption where one existed.

| New path | Original path | Size (px) | Used on |
|---|---|---|---|
| `/images/logo/marble-doctor-logo-light.png` | `wp-content/uploads/2023/05/logo-new-1-min.png` | 1035×241 | Header + footer logo (white text, for dark backgrounds) |
| `/images/logo/marble-doctor-logo-dark.jpg` | `wp-content/uploads/2023/05/logo-new-min.jpg` | 1479×345 | Original dark-text logo, kept for light-background use |
| `/images/logo/marble-doctor-icon.png` | `wp-content/uploads/2023/05/cropped-marble-min.png` | 512×512 | Favicon / app icon, Organization schema logo |
| `/images/logo/marble-doctor-og.png` | `wp-content/uploads/2023/05/marble-service-min.png` | 1200×630 | Default Open Graph image (original og:image) |
| `/images/logo/secured-by.png` | `wp-content/uploads/2023/04/secured.png` | 245×29 | Footer 'SECURED BY' badge |
| `/images/hero/cut-and-polish-marble-floor.jpg` | `wp-content/uploads/2023/05/res-min.jpg` | 1000×750 | Home hero slide background (original slide image) |
| `/images/hero/cut-and-polish-granite-floor.jpg` | `wp-content/uploads/2023/05/luxury-white-kitchen-min.jpg` | 1200×675 | Home hero slide background (original slide image) |
| `/images/hero/crystallizing-marble-floor.jpg` | `wp-content/uploads/2023/05/marb-min.jpg` | 650×421 | Home hero slide background (original slide image) |
| `/images/hero/crystallizing-granite-floor.jpg` | `wp-content/uploads/2023/05/kitchen-flooring_header-min.jpg` | 850×565 | Home hero slide background (original slide image) |
| `/images/hero/stain-removal-marble-granite.png` | `wp-content/uploads/2023/03/floor-cutting.png` | 1600×900 | Home hero slide background (original slide image) |
| `/images/hero/terrazzo-and-ceramic.png` | `wp-content/uploads/2023/03/marble-floor.png` | 1600×900 | Home hero slide background (original slide image) |
| `/images/hero/works-banner.png` | `wp-content/uploads/2023/03/Untitled-design-43-min.png` | 1600×900 | Works page hero (original banner) |
| `/images/about/marble-doctor-floor-polishing.jpg` | `wp-content/uploads/2023/03/1tdct-min.jpg` | 680×453 | Home intro + About hero |
| `/images/team/pradeep-senanayake.jpeg` | `wp-content/uploads/2024/10/IMG_2090.jpeg` | 1000×1000 | About: Director portrait |
| `/images/team/theekshana-senanayake.jpeg` | `wp-content/uploads/2024/10/IMG_2089.jpeg` | 1000×1000 | About: Director portrait |
| `/images/services/marble-granite-service.png` | `wp-content/uploads/2023/03/marble-and-granite-min.png` | 680×453 | Service pages / service cards |
| `/images/services/terrazzo-floor-repair.png` | `wp-content/uploads/2023/03/terrazo.png` | 680×453 | Service pages / service cards |
| `/images/services/wooden-services.png` | `wp-content/uploads/2023/03/Untitled-design-55-min.png` | 680×453 | Service pages / service cards |
| `/images/services/protection-sealer.png` | `wp-content/uploads/2023/04/Untitled-design-76.png` | 680×453 | Service pages / service cards |
| `/images/services/wooden-flooring-banner.png` | `wp-content/uploads/2023/05/Untitled-design-100.png` | 1600×744 | Service pages / service cards |
| `/images/services/marble-grout-cleaning.jpg` | `wp-content/uploads/2023/04/Marble-Grout-Cleaning-min.jpg` | 1024×576 | Service pages / service cards |
| `/images/services/marble-cut-and-polish.jpeg` | `wp-content/uploads/2023/05/cut-and-polish-marble-min.jpeg` | 1280×854 | Service pages / service cards |
| `/images/services/marble-installation.jpg` | `wp-content/uploads/2023/05/marb-installation-min.jpg` | 800×430 | Service pages / service cards |
| `/images/services/granite.jpg` | `wp-content/uploads/2023/05/granite-min.jpg` | 1000×667 | Service pages / service cards |
| `/images/services/marble-vanity.jpg` | `wp-content/uploads/2023/05/vanity-min.jpg` | 1360×665 | Service pages / service cards |
| `/images/services/luxury-white-kitchen.jpg` | `wp-content/uploads/2023/05/luxury-white-kitchen-min-1.jpg` | 1200×675 | Service pages / service cards |
| `/images/services/marble-bathroom.jpg` | `wp-content/uploads/2023/05/marb-bath-min.jpg` | 1600×900 | Service pages / service cards |
| `/images/services/hotel-lobby-marble.jpg` | `wp-content/uploads/2023/05/hote-min.jpg` | 1000×667 | Service pages / service cards |
| `/images/services/marble-bath.jpg` | `wp-content/uploads/2023/05/bath-min.jpg` | 1100×806 | Service pages / service cards |
| `/images/services/marble-wall.jpg` | `wp-content/uploads/2023/05/marble-wall-min.jpg` | 1200×720 | Service pages / service cards |
| `/images/services/terrazzo-kitchen.jpeg` | `wp-content/uploads/2023/05/terr-min.jpeg` | 1500×1125 | Service pages / service cards |
| `/images/services/terrazzo-cut-and-polish.jpg` | `wp-content/uploads/2023/05/terrazo-1-min.jpg` | 560×360 | Service pages / service cards |
| `/images/services/terrazzo-interior.jpg` | `wp-content/uploads/2023/05/terra2-min.jpg` | 1600×1146 | Service pages / service cards |
| `/images/services/terrazzo-maintenance.jpg` | `wp-content/uploads/2023/05/tt-min.jpg` | 1600×1068 | Service pages / service cards |
| `/images/services/wood-floor.jpg` | `wp-content/uploads/2023/05/wood-flor-min.jpg` | 600×400 | Service pages / service cards |
| `/images/services/wood-floor-dining.jpg` | `wp-content/uploads/2023/05/w-min.jpg` | 1600×1000 | Service pages / service cards |
| `/images/services/wood-floor-kitchen.jpg` | `wp-content/uploads/2023/05/woo-min.jpg` | 1600×1071 | Service pages / service cards |
| `/images/services/water-sealer-pool.jpg` | `wp-content/uploads/2023/05/pool.jpg` | 959×540 | Service pages / service cards |
| `/images/services/sealer-bathroom.jpg` | `wp-content/uploads/2023/05/bathr-min.jpg` | 1360×765 | Service pages / service cards |
| `/images/services/acid-resistant-kitchen.jpg` | `wp-content/uploads/2023/05/kitchen-res-min.jpg` | 1024×681 | Service pages / service cards |
| `/images/projects/kingsbury-hotel.jpg` | `wp-content/uploads/2023/04/kingsbury-min.jpg` | 1280×853 | Works grid / project detail pages |
| `/images/projects/kingsbury-hotel-home.jpg` | `wp-content/uploads/2023/04/kingsbury-min-1.jpg` | 1280×853 | Works grid / project detail pages |
| `/images/projects/kingsbury-hotel-detail.jpg` | `wp-content/uploads/2023/04/the-kingsbury-hotel-min.jpg` | 550×367 | Works grid / project detail pages |
| `/images/projects/marino-beach-hotel.png` | `wp-content/uploads/2023/04/marino-beach-min.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/marino-beach-hotel-home.png` | `wp-content/uploads/2023/04/marino-min.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/marino-mall-detail.webp` | `wp-content/uploads/2024/06/81cad1f8_z.webp` | 1000×668 | Works grid / project detail pages |
| `/images/projects/weligama-bay-resort.png` | `wp-content/uploads/2023/04/Weligamabay-min.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/weligama-bay-resort-home.png` | `wp-content/uploads/2023/04/weligama-bay-min.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/weligama-bay-marriott.png` | `wp-content/uploads/2023/04/weligama-bay-2-min.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/taj-samudra-hotel.png` | `wp-content/uploads/2023/04/taj-samudra.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/hayleys-head-office.png` | `wp-content/uploads/2023/04/hayleys-min.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/shangri-la.png` | `wp-content/uploads/2023/04/shangri-la-min.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/colombo-fairway.png` | `wp-content/uploads/2023/04/fairway-2-min.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/fairway-colombo-home.png` | `wp-content/uploads/2023/04/fairway.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/dialog-axiata.png` | `wp-content/uploads/2023/04/dialog-axiata-min.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/amaya-hills-kandy.png` | `wp-content/uploads/2023/04/amaya-hills-kandy.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/amaya-hills-detail.jpg` | `wp-content/uploads/2023/04/hotel-image-min-1.jpg` | 700×393 | Works grid / project detail pages |
| `/images/projects/mandarina-hotel-colombo.png` | `wp-content/uploads/2023/04/Mandarina-hotel-colombo.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/altair-building-colombo.png` | `wp-content/uploads/2023/04/altair-building-colombo-min.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/itc-hotel-colombo.png` | `wp-content/uploads/2024/10/Untitled-design-32.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/sheraton-kosgoda.png` | `wp-content/uploads/2024/10/Untitled-design-33.png` | 1280×853 | Works grid / project detail pages |
| `/images/projects/cinnamon-life-hotel.png` | `wp-content/uploads/2024/10/Untitled-design-34.png` | 1280×853 | Works grid / project detail pages |
| `/images/gallery/work-photo-01.png` | `wp-content/uploads/2025/02/Untitled-922-x-853-px.png` | 922×853 | Gallery — 'Recent work' (uncaptioned original works photos) |
| `/images/gallery/work-photo-02.png` | `wp-content/uploads/2025/01/Untitled-540-x-500-px.png` | 540×500 | Gallery — 'Recent work' (uncaptioned original works photos) |
| `/images/gallery/work-photo-03.jpg` | `wp-content/uploads/2025/01/IMG_0042-scaled.jpg` | 1600×900 | Gallery — 'Recent work' (uncaptioned original works photos) |
| `/images/gallery/work-photo-04.png` | `wp-content/uploads/2025/02/Untitled-design-23.png` | 1200×675 | Gallery — 'Recent work' (uncaptioned original works photos) |
| `/images/before-after/before.png` | `wp-content/uploads/2023/04/before-min.png` | 1600×667 | Before/After slider (home, gallery) — original pair |
| `/images/before-after/after.png` | `wp-content/uploads/2023/04/after-min.png` | 1600×667 | Before/After slider (home, gallery) — original pair |
| `/images/partners/hayleys.png` | `wp-content/uploads/2023/04/Hayleys_logo.png` | 505×197 | Home partners strip |
| `/images/partners/dialog.png` | `wp-content/uploads/2023/04/dialog.png` | 1600×960 | Home partners strip |
| `/images/partners/kingsbury.png` | `wp-content/uploads/2023/04/kingsbury.png` | 700×466 | Home partners strip |
| `/images/partners/thilakawardhana-textiles.png` | `wp-content/uploads/2023/04/thilakawardana-min.png` | 300×300 | Home partners strip |
| `/images/partners/marriott-weligama-bay.jpg` | `wp-content/uploads/2023/04/weli-min.jpg` | 300×131 | Home partners strip |
| `/images/partners/fairway-colombo.png` | `wp-content/uploads/2023/04/Untitled-design-69-min.png` | 305×197 | Home partners strip |
| `/images/partners/marino-mall.png` | `wp-content/uploads/2023/04/Untitled-design-71-min.png` | 505×197 | Home partners strip |

## Not downloaded

- Theme/plugin UI icons, Gravatar and payment/security badges other than `secured.png`.
- WooCommerce placeholder images (the shop was unused).

## Notes

- `before.png` / `after.png` were uploaded together in April 2023 and show the same lobby (same columns, staircase and furniture). They are the **only** before/after pair on the site.
- Several project images (e.g. `kingsbury-min.jpg` vs `kingsbury-min-1.jpg`) are duplicate uploads. Both were kept so each page uses the same file as before.

> The 5 equipment photos from the original Our Technology page (`Disto-Meter-min.png`, `Untitled-design-59-min.png`, `moisture-meter.png`, `Untitled-design-2023-06-06T205159.457-min.png`, `floor-grinding-machine-min.png`) are not used: the page was removed at the client's request.
