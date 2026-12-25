# Travelling

Global Travel Discovery, Planning and Destination Intelligence Platform.
Discover the world. Plan smarter. Travel better.

Premium editorial destination discovery with countries, cities, regions,
islands, attractions, travel styles, things to do, accommodation guidance,
transportation, travel guides, visa and entry guidance, food and culture,
itineraries, seasonal planning, working travel tools, inspiration and a blog.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build and QA

```bash
npm run build
npm run qa
npm start
node scripts/crawl.mjs http://localhost:3000
```

QA checks em dash count 0 and no dead links in source. The crawl checks every
sitemap URL returns HTTP 200, titles are unique, served HTML has em dash 0,
and images carry alt text.

## Deploy

Vercel: import the GitHub repository, framework preset Next.js, no required
environment variables for launch. Set NEXT_PUBLIC_SITE_URL to the production
URL. Optional integrations are named in .env.example and degrade honestly
when unset: database, auth, hosted search, maps, weather, flights, hotels,
email, analytics and monetization.

## Content rules

No fabricated prices, ratings, reviews, statistics, opening hours or visa
rules. Visa content is guidance with official-source verification. Estimates
show assumptions. Live data shows source and date. Em dash count 0.

## Docs

- docs/PRD.md, docs/MASTER-IMPLEMENTATION-PROMPT.md
- docs/ARCHITECTURE.md, docs/QA-AND-LAUNCH.md
- DEVELOPMENT_STATUS.md: phases, counts, limitations, pending credentials
- prisma/schema.prisma: PostgreSQL data model
