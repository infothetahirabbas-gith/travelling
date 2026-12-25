# Editorial Architecture

Travelling is a Global Travel Knowledge and Discovery Platform:
World Discovery + Travel Intelligence + Extraordinary Experiences.
Destination pages, attraction pages, travel tools and editorial blogs are
separate content types, never forced into one blog category.

## Structure
12 master editorial hubs, 52 subcategories (each mapped to exactly one hub
in src/data/editorial.ts), 30 niches mapped into hubs (never top-level nav),
3 editorial divisions: Explore the World, Travel Smarter, Travel Beyond
Ordinary. URL hierarchy: /blog/[hub]/[subcategory]/[article]/.
Earlier blog categories redirect to their mapped hub or subcategory.

Hubs: Destinations & Geography, Travel Styles & Experiences, Travel
Planning & Guides, Visa & Travel Requirements, Accommodation & Hospitality,
Food Culture & Heritage, Nature & Adventure, Seasonal & Holiday Travel,
Itineraries & Travel Routes, Travel Technology & Aviation, Travel Research
& Comparisons, Travel Stories & Inspiration.

## Country series
Every country gets a dedicated editorial cluster modelled on Italy:
complete guide, best places, best cities, travel cost, best time, 7-day
itinerary, food guide, travel tips, best beaches and nature, versus a rival
destination, each with a search intent label, genuinely country-specific,
linked to destination country and city pages. Cluster landings live at
/blog/country/[country]; unpublished pieces are labelled editorial plan,
never presented as published articles.

## Special series
24 Hours in..., 48 Hours in..., Around the World, Before You Go, Worth the
Trip?, Travel vs Travel, The Ultimate Guide, Travel Mistakes, Travel on a
Budget, World's Greatest. Series is a taxonomy on articles.

## Targets (planning, never ranking guarantees)
Launch 12 hubs; initial 5 quality articles per hub; first milestone 60
articles; expansion 150 to 200; long term 500+. Launch article count is
reported honestly against the 60 milestone in DEVELOPMENT_STATUS.md.
Every article: one search intent, original useful information, accurate
country facts, H1 to H4, internal links to destination pages, related
articles, reliable sources, author and update info, schema, FAQs when
useful. Statistics only when sourced. Personal experiences genuine only.
