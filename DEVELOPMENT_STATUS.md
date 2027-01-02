# Travelling: Development Status

Updated 26 December 2026. Launch build in progress, live link first, then
expansion in pieces. Counts below are from the local data files at build time.

## 10-phase roadmap
1. Audit, architecture, design tokens, database schema, CMS design: DONE
   (docs/PRD.md, docs/MASTER-IMPLEMENTATION-PROMPT.md, docs/ARCHITECTURE.md,
   prisma/schema.prisma with 31+ entities, admin dashboard).
2. Header with mega menus, 18-section homepage, 5-column footer, templates: DONE.
3. Destinations: 12 countries, 18 cities, 6 regions, 6 islands, 18 attractions: DONE.
4. Travel styles (22), things to do (20), accommodation (15), transportation
   (11), food and culture (11): DONE.
5. Guides (18 categories, 8 full guides), visa (6 topics plus checker),
   seasonal (7), editorial and legal pages (10): DONE.
6. Itineraries (8 detailed) plus builder, trip planner and 14 working tools: DONE.
7. Search with autocomplete, filters and typo tolerance; CMS modules and
   workflow dashboard; local saved items and personalization: DONE.
   Account sync pending auth provider.
8. APIs and monetization: currency live via Frankfurter with source and date,
   time zones via IANA data. Weather, flights, hotels, maps, email, analytics
   and affiliate honestly not connected, pending keys and accounts.
9. SEO (sitemap, robots, canonicals, schema), security, accessibility
   (WCAG 2.2 AA basics, reduced motion), performance, QA scripts: DONE for
   launch scope, crawl verification recorded in the delivery report.
10. Deployment and launch validation: Vercel production, plain URL checks.

## Known limitations and pending credentials
- DATABASE_URL: Prisma schema and migration in repo, persistence pending.
- Auth: optional accounts pending provider, local saved items live.
- Email and newsletter provider pending; forms store locally and say so.
- Maps provider key pending; coordinate plots live.
- Weather, flights, hotels, tours APIs not connected; no fake live data.
- GA4 and Search Console not connected; no fabricated metrics.
- Affiliate and advertising not connected; disclosure pages live.
- Photography: licensed Wikimedia Commons registry live (see overhaul below).
- GitHub repository creation via connector returned 403 (app permission);
  repository creation through the signed-in browser is the documented route.

## Non-negotiables status
No dead buttons, empty categories, thin pages, fake reviews or ratings,
fabricated hotel or flight data, inaccurate visa claims, broken internal
links, intrusive ads, inaccessible navigation, hardcoded live rates or
weather, unverified hours, or misleading booking. Em dash count 0.

## Live deployment (26 December 2026)
- Production: https://travelling-phi-ten.vercel.app (Vercel project
  travelling, deployment protection off, plain URL verified).
  travelling.vercel.app is not this project; never use it.
- Editorial architecture live: 12 hubs, 52 subcategories, 31 niches,
  3 divisions, 10 series, 12 country clusters, nested article URLs with
  redirects from earlier blog categories.
- QA crawl of live sitemap: 318 URLs, 318 HTTP 200, 0 failures,
  unique titles 318/318, em dash 0 in served HTML, images missing alt 0.
- Editorial articles published: 6 of 60-article first milestone, plus
  8 practical guides. Remaining articles are roadmap, labelled planned.
- GitHub: connector create_repository returned 403; repository creation
  via signed-in browser plus Muse app selection is the pending route,
  then source push and Vercel git linking.

## Perfection overhaul (26 December 2026, Tahir images order)
- Defect fixed: homepage had 2 img tags (logo only), no destination photography.
- Image registry: 160 entries, 136 unique licensed Wikimedia Commons images,
  credit + licence + source per image in src/data/images.ts, all unique URLs
  verified HTTP 200 (132/132 in main fetch, targeted fixes HEAD-verified).
- Homepage: 88 img tags in prerendered HTML (was 2), cinematic Ken Burns hero
  with real Santorini photography, photo collage, animated true-count counters,
  marquee, scroll reveal, image-led cards with overlay chips and hover zoom in
  all 18 sections, magazine featured articles, newsletter photo background.
- Sitewide: photo heroes with visible credit on country/city/region/island,
  attraction, itinerary, hub, blog hub/subcategory/article and tool pages;
  image cards on hubs, blog, tools, destinations; article hero figure with
  credit; related-reading thumbnails. Alt text on every image, lazy below fold,
  gradient fallback behind every photo, reduced-motion respected.
- Build clean, QA em dash 0, dead links none.
- Live verified plain URL: homepage 200, 88 img tags (was 2), 65 unique
  Wikimedia images on homepage, sampled image URLs 24/24 HTTP 200, Italy 12 img,
  Paris 7, blog 43, article 7, trip planner 3, hero headline present, em dash 0.
- Full crawl: sitemap 318 URLs, 318/318 HTTP 200, failures 0, unique titles
  318/318, images missing alt 0, em dash in served HTML 0.
- Thumbnail fix: Wikimedia rejects 640/800px widths (HTTP 400); allowed
  500/960/1280px widths now used, verified 24/24 sampled live.
- GitHub: infothetahirabbas-gith/travelling, 91 files on main, overhaul commit
  a3162d7, thumbnail fix 6f1cb3c, read back verified. Production deployed from
  the GitHub commit via Vercel connector; deployment protection off.
- Vercel Git auto-deploy linking: connector has no link-existing-project field,
  so dashboard linking remains pending; manual git-source deploys work and
  production is unaffected.
- Pending credentials unchanged: DATABASE_URL, auth, email/newsletter, maps,
  weather/flights/hotels APIs, GA4, Search Console, affiliate/advertising.

## Daily 10 articles programme (from 30 December 2026)
- Governing: docs/ULTIMATE-SEO-ARTICLE-MASTER-PROMPT.md and
  docs/ARTICLE-RESEARCH-CHECKLIST.md (Tahir, 30 Dec 2026). Topics selected by
  Muse using Google, Google Trends signals, competitors and PAA; 15-field
  research sheet per article under docs/research/<date>/; keywords, entities
  and NLP terms kept separate; no invented volumes, difficulty, stats, prices,
  reviews or visa rules; honest Phase 13 scoring; em dash 0; unique licensed
  thumbnail per article with credit, licence, alt, URL verified HTTP 200.
- Rotation: 10 of 12 editorial hubs per day, 2 resting hubs rotate. Cron
  travelling-daily-10-articles runs daily from 31 Dec.
- Day 1, 30 Dec 2026: 10 articles published, total editorial articles 16 of
  60-article first milestone (was 6), plus 8 practical guides. Resting hubs
  Day 1: Travel Research and Comparisons, Travel Stories and Inspiration
  (weakest late-December seasonal fit; both return Day 2 rotation).
  1. Destinations and Geography: Rome in January: The Complete Winter City
     Break Guide, /blog/destinations-geography/destination-guides/rome-in-january-city-break-guide
  2. Travel Styles and Experiences: January Budget Travel: How to Travel for
     Less After the Holidays, /blog/travel-styles-experiences/budget-travel/january-budget-travel-guide
  3. Travel Planning and Guides: Winter Travel Insurance: What It Covers and
     What It Excludes, /blog/travel-planning-guides/travel-insurance/winter-travel-insurance-guide
  4. Visa and Travel Requirements: UK ETA Explained: Who Needs One and How to
     Apply, /blog/visa-travel-requirements/visa-and-immigration-guides/uk-eta-explained
     (official GOV.UK sources, last verified 30 Dec 2026, no guarantee)
  5. Accommodation and Hospitality: How to Choose Where to Stay in Winter:
     Hotel, Apartment or Hostel, /blog/accommodation-hospitality/accommodation-guides/how-to-choose-where-to-stay-in-winter
  6. Food, Culture and Heritage: Bangkok Street Food Guide: What to Eat and
     How to Order, /blog/food-culture-heritage/street-food-discoveries/bangkok-street-food-guide
  7. Nature and Adventure: Northern Lights in January: Where to Go and How to
     Plan, /blog/nature-adventure/stargazing-and-dark-sky/northern-lights-in-january-guide
  8. Seasonal and Holiday Travel: Best Places to Travel in January: Winter Sun
     and Snow Picks, /blog/seasonal-holiday-travel/seasonal-travel/best-places-to-travel-in-january
  9. Itineraries and Travel Routes: 7 Days in Thailand: A First Trip Itinerary
     That Works, /blog/itineraries-travel-routes/extraordinary-journeys/seven-days-in-thailand-itinerary
  10. Travel Technology and Aviation: How to Find Cheap Flights in January
      Without the Myths, /blog/travel-technology-aviation/travel-technology/how-to-find-cheap-flights-in-january
- Thumbnails Day 1: 10 new unique licensed Wikimedia Commons images added to
  registry (170 entries, 146 unique), each URL verified HTTP 200, credit and
  licence recorded, alt text written per article.
- Article template extended: key takeaways, FAQs with FAQPage schema,
  sources list, internal link chips, per-article thumbnail imageKey.
- Sitemap domain fixed to travelling-phi-ten.vercel.app (was the wrong
  travelling.vercel.app default). Sitemap 328 URLs (was 318).
- QA local crawl: 328/328 HTTP 200, unique titles 328/328, em dash 0,
  images missing alt 0, build clean.
- Day 1 live verified 30 Dec: all 10 article URLs plain HTTP 200 with title,
  hero thumbnail and FAQs, homepage 200 (88 img), blog 200 (53 img), sitemap
  328 URLs on travelling-phi-ten.vercel.app. GitHub commit d5717f4, Vercel
  production deployment dpl_4zNJ8eQc4Psm2cEHC4uT6cDgcfN5 READY.
- Day 2, 31 Dec 2026: 10 articles published, total editorial articles 26 of
  60-article first milestone (was 16), plus 8 practical guides (2 oldest
  guides expanded with 4 sections and a table each). Resting hubs Day 2:
  Destinations and Geography, Travel Styles and Experiences. Rotation
  continues resting the next pair each day: Day 3 rests Travel Planning
  and Guides plus Visa and Travel Requirements.
  1. Travel Planning and Guides: How to Pack Layers for Winter Travel in
     One Bag, /blog/travel-planning-guides/packing-and-luggage/how-to-pack-layers-for-winter-travel
  2. Visa and Travel Requirements: Passport Validity Rules: The Six-Month
     Rule Explained, /blog/visa-travel-requirements/visa-and-immigration-guides/passport-validity-six-month-rule-explained
     (official sources, last verified 31 Dec 2026, no guarantee)
  3. Accommodation and Hospitality: Hotel vs Airbnb for Families: Which
     Costs Less?, /blog/accommodation-hospitality/accommodation-guides/hotel-vs-airbnb-for-families
  4. Food, Culture and Heritage: Burns Night in Scotland: A Visitor Guide
     to 25 January, /blog/food-culture-heritage/festivals-and-celebrations/burns-night-scotland-guide
  5. Nature and Adventure: Grey Whale Watching in Baja California: Season
     Guide, /blog/nature-adventure/wildlife-and-nature-experiences/grey-whale-watching-baja-california-guide
  6. Seasonal and Holiday Travel: Best Places to Travel in February: Sun,
     Snow, Cities, /blog/seasonal-holiday-travel/seasonal-travel/best-places-to-travel-in-february
  7. Itineraries and Travel Routes: 48 Hours in Lisbon: A Two-Day
     Itinerary That Works, /blog/itineraries-travel-routes/extraordinary-journeys/forty-eight-hours-in-lisbon-itinerary
  8. Travel Technology and Aviation: eSIM vs Roaming for Travel: Which Is
     Cheaper?, /blog/travel-technology-aviation/travel-technology/esim-vs-roaming-for-travel
  9. Travel Research and Comparisons: Lisbon vs Porto: Which City Should
     You Visit?, /blog/travel-research-comparisons/travel-comparisons/lisbon-vs-porto-which-to-visit
  10. Travel Stories and Inspiration: Winter Travel Photography Tips for
      Snow and Low Light, /blog/travel-stories-inspiration/travel-photography/winter-travel-photography-tips
- Thumbnails Day 2: 10 new unique licensed Wikimedia Commons images added
  to registry (180 entries, 156 unique), each URL verified HTTP 200,
  credit and licence recorded, alt text per article.
- QA local crawl Day 2: sitemap 338 URLs, 338/338 HTTP 200, unique titles
  338/338, em dash 0, images missing alt 0, build clean, FAQ schema count
  equals visible FAQ count 6/6 on all 10 new articles.
- Day 2 deployment BLOCKED 31 Dec 2026: Vercel create_deployment returned
  402 payment_required, api-deployments-free-per-day (more than 100
  deployments/day on the free team), retryAfter 86400 seconds. Source is
  on GitHub main at 825d3d2; production still serves Day 1 (sitemap 328).
  Next run must deploy production from GitHub main first, plain-verify
  the 10 Day 2 URLs, then write the new day batch. Do not rewrite Day 2.
- Day 2 deployment completed late 31 Dec 2026 (sitemap 338 live, verified
  1 Jan 2027 dedupe). Day 2 articles count for 31 Dec, not 1 Jan.
- Day 3, 1 Jan 2027: dedupe first, 0 of 10 for 1 Jan live (sitemap 338 =
  Day 1 plus Day 2). 10 articles published, total editorial articles 36.
  Resting hubs Day 3: Travel Planning and Guides, Visa and Travel
  Requirements. Day 4 rests Accommodation and Hospitality plus Food,
  Culture and Heritage.
  1. Destinations and Geography: Kyoto in January: Quiet Temples and Winter
     Light, /blog/destinations-geography/destination-guides/kyoto-in-january-winter-guide
  2. Travel Styles and Experiences: Solo Travel in January: Safe, Social and
     Budget Smart, /blog/travel-styles-experiences/solo-travel/solo-travel-in-january-guide
  3. Accommodation and Hospitality: Ryokan vs Hotel in Japan: Which Stay
     Suits You?, /blog/accommodation-hospitality/accommodation-guides/ryokan-vs-hotel-in-japan
  4. Food, Culture and Heritage: Lunar New Year Food Guide 2027: What to Eat
     and Why, /blog/food-culture-heritage/festivals-and-celebrations/lunar-new-year-food-guide-2027
  5. Nature and Adventure: Monarch Butterflies in Mexico: January Viewing
     Guide, /blog/nature-adventure/wildlife-and-nature-experiences/monarch-butterfly-mexico-january-guide
  6. Seasonal and Holiday Travel: Best Places to Travel in March: Sun,
     Blossom, Shoulder Season, /blog/seasonal-holiday-travel/seasonal-travel/best-places-to-travel-in-march
  7. Itineraries and Travel Routes: 48 Hours in Edinburgh: A Two-Day
     Itinerary That Works, /blog/itineraries-travel-routes/extraordinary-journeys/forty-eight-hours-in-edinburgh-itinerary
  8. Travel Technology and Aviation: Airport Liquids Rules in the UK: 100ml
     or 2 Litres?, /blog/travel-technology-aviation/airport-and-aviation/airport-liquids-rules-uk-ct-scanners
  9. Travel Research and Comparisons: Barcelona vs Madrid: Which City Should
     You Visit?, /blog/travel-research-comparisons/travel-comparisons/barcelona-vs-madrid-which-to-visit
  10. Travel Stories and Inspiration: Sustainable Tourism in 2027: How to
      Travel Lighter, /blog/travel-stories-inspiration/sustainable-tourism/sustainable-tourism-travel-lighter-2027
- Thumbnails Day 3: 10 new unique licensed Wikimedia Commons images added to
  registry (190 entries, 166 unique), each URL verified HTTP 200, credit and
  licence recorded, alt text per article.
- Research sheets Day 3: docs/research/2027-01-01, 10 sheets, 15 fields each.
  Honest quality 88/100, deductions for unmeasured competitor length and no
  live SERP volume data. Em dash 0.
- Day 4, 2 Jan 2027: dedupe first, 0 of 10 for 2 Jan live (sitemap 348, Day 3 last). 10 articles published, total editorial articles 46. Resting hubs Day 4: Accommodation and Hospitality, Food Culture and Heritage. Day 5 rests Nature and Adventure plus Seasonal and Holiday Travel.
  1. Destinations: Cape Town in January, /blog/destinations-geography/destination-guides/cape-town-in-january-guide
  2. Travel Styles: Family Travel in January, /blog/travel-styles-experiences/family-travel/family-travel-in-january-guide
  3. Travel Planning: How to Avoid Travel Scams, /blog/travel-planning-guides/travel-safety/how-to-avoid-travel-scams
  4. Visa: US ESTA Explained, /blog/visa-travel-requirements/visa-and-immigration-guides/us-esta-explained (official CBP, checked 2 Jan 2027)
  5. Nature: Tromso Polar Night, /blog/nature-adventure/stargazing-and-dark-sky/tromso-polar-night-guide
  6. Seasonal: Best Places to Travel in April, /blog/seasonal-holiday-travel/seasonal-travel/best-places-to-travel-in-april
  7. Itineraries: 48 Hours in Prague, /blog/itineraries-travel-routes/extraordinary-journeys/forty-eight-hours-in-prague-itinerary
  8. Travel Technology and Aviation: UK Flight Delay Compensation UK261, /blog/travel-technology-aviation/airport-and-aviation/uk-flight-delay-compensation-uk261 (CAA checked 2 Jan 2027)
  9. Travel Research: Vienna vs Prague, /blog/travel-research-comparisons/travel-comparisons/vienna-vs-prague-which-to-visit
  10. Travel Stories: New Zealand Movie Locations, /blog/travel-stories-inspiration/movie-and-tv-filming-locations/new-zealand-movie-locations-guide
- Thumbnails Day 4: 10 new unique licensed Wikimedia Commons images (200 entries, 176 unique), URL HEAD verified 200, credit licence alt recorded.
- Research sheets Day 4: docs/research/2027-01-02, 10 sheets, 15 fields, keyword primary secondary long-tail separate, entity matrix, NLP separate, PAA, competitor gaps with length limitation honest, EEAT no invented authorship. Quality 89/100. Em dash 0. Sentence average about 13.7 words in Day 4 data check.
