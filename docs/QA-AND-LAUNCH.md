# QA, security, performance and launch checklist

## Automated QA
- npm run build: must pass clean.
- npm run qa: em dash 0, no dead # links in source.
- node scripts/crawl.mjs <base-url>: every sitemap URL HTTP 200, unique
  titles, em dash 0 in served HTML, image alt coverage.
- Manual: homepage 18 sections, mega menus keyboard and mobile, search
  autocomplete and empty state, every tool calculation, forms validation,
  saved items add and delete, print itinerary, reduced motion, small mobile
  no horizontal overflow.

## Security and privacy checklist
- No secrets in frontend or repo; .env.example names every variable.
- No mandatory registration; local data deletable by the user.
- External data labelled with source and date; failure states honest.
- Visa content guidance only, official sources, no approval guarantees.
- Headers and HTTPS provided by Vercel; deployment protection off for
  production public URL.

## Performance targets (not guarantees)
LCP at or under 2.5s, INP at or under 200ms, CLS at or under 0.1,
Lighthouse 90+ performance and 95+ accessibility, best practices and SEO.
Static pages, no heavy client bundles beyond tools, SVG artwork instead of
unlicensed photography, lazy content below the fold by layout.

## Launch checklist
1. Build clean, QA and crawl green. 2. GitHub repo pushed and verified.
3. Vercel production deployment READY. 4. Plain URL verification of home,
destinations, a country, a city, an attraction, guides, itineraries, tools,
sitemap and robots. 5. Em dash 0 in served HTML. 6. Known limitations and
pending credentials documented in DEVELOPMENT_STATUS.md.
