# Architecture

Stack: Next.js App Router, React, TypeScript, Tailwind CSS 4. Static-first
rendering (SSG) for content pages, client components only where interaction
needs them (header, search, tools, forms, saved items).

Structure:
- src/app: routes per PRD URL architecture, sitemap, robots, 404, legal
- src/components: ui (server), client (header, search, forms), templates
  (hub and article), tools-client (all interactive tools), footer
- src/data: typed local content (destinations, taxonomy, articles,
  itineraries, tools, legal) with entity relationships by slug
- src/lib: site config, search index with typo tolerance
- prisma: PostgreSQL schema and migrations (persistence pending DATABASE_URL)
- scripts: qa.mjs (em dash, dead links), crawl.mjs (sitemap HTTP, titles, alt)

Search: local index over every published entity at launch; Meilisearch or
Algolia slots in behind the same interface when keys exist.
Auth: optional accounts designed; localStorage saved items live now.
APIs: currency via Frankfurter (ECB reference rates, source and date shown,
manual fallback), time zones via IANA data in the browser. Weather, flights,
hotels, maps, email and analytics show honest not-connected states.
