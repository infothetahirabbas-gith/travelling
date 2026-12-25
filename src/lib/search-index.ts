import { countries, cities, attractions, regions, islands } from "@/data/destinations";
import {
  travelStyles, thingsToDo, accommodationTypes, transportation, guideCategories,
  visaTopics, foodCulture, whenToVisit, inspiration,
} from "@/data/taxonomy";
import { guides, blogPosts } from "@/data/articles";
import { itineraries } from "@/data/itineraries";
import { TOOLS } from "@/data/tools";
import { EDITORIAL_HUBS, EDITORIAL_SUBS, articleHref } from "@/data/editorial";

export type SearchEntry = {
  title: string; href: string; type: string; summary: string;
  keywords: string; styles: string[]; months: number[];
};

export const SEARCH_INDEX: SearchEntry[] = [
  ...countries.map((c) => ({ title: c.name, href: `/destinations/countries/${c.slug}`, type: "Country", summary: c.tagline, keywords: `${c.name} ${c.capital} ${c.region} ${c.highlights.join(" ")}`, styles: c.styles, months: c.bestMonths })),
  ...cities.map((c) => ({ title: c.name, href: `/destinations/cities/${c.slug}`, type: "City", summary: c.tagline, keywords: `${c.name} ${c.countryName} ${c.region} ${c.highlights.join(" ")}`, styles: c.styles, months: c.bestMonths })),
  ...regions.map((r) => ({ title: r.name, href: `/destinations/regions/${r.slug}`, type: "Region", summary: r.tagline, keywords: `${r.name} ${r.area} ${r.highlights.join(" ")}`, styles: r.styles, months: r.bestMonths })),
  ...islands.map((r) => ({ title: r.name, href: `/destinations/islands/${r.slug}`, type: "Island", summary: r.tagline, keywords: `${r.name} ${r.area} ${r.highlights.join(" ")}`, styles: r.styles, months: r.bestMonths })),
  ...attractions.map((a) => ({ title: a.name, href: `/things-to-do/attractions/${a.slug}`, type: "Attraction", summary: a.tagline, keywords: `${a.name} ${a.cityName} ${a.category}`, styles: [], months: [] })),
  ...travelStyles.map((h) => ({ title: h.title, href: `/travel-styles/${h.slug}`, type: "Travel Style", summary: h.tagline, keywords: `${h.title} ${h.highlights.join(" ")}`, styles: [h.slug], months: [] })),
  ...thingsToDo.map((h) => ({ title: h.title, href: `/things-to-do/${h.slug}`, type: "Things to Do", summary: h.tagline, keywords: h.title, styles: [], months: [] })),
  ...accommodationTypes.map((h) => ({ title: h.title, href: `/accommodation/${h.slug}`, type: "Accommodation", summary: h.tagline, keywords: h.title, styles: [], months: [] })),
  ...transportation.map((h) => ({ title: h.title, href: `/transportation/${h.slug}`, type: "Transportation", summary: h.tagline, keywords: h.title, styles: [], months: [] })),
  ...guideCategories.map((h) => ({ title: h.title, href: `/travel-guides/${h.slug}`, type: "Guide Topic", summary: h.tagline, keywords: h.title, styles: [], months: [] })),
  ...visaTopics.map((h) => ({ title: h.title, href: `/visa-travel-requirements/${h.slug}`, type: "Visa and Entry", summary: h.tagline, keywords: h.title, styles: [], months: [] })),
  ...foodCulture.map((h) => ({ title: h.title, href: `/food-and-culture/${h.slug}`, type: "Food and Culture", summary: h.tagline, keywords: h.title, styles: [], months: [] })),
  ...whenToVisit.map((h) => ({ title: h.title, href: `/when-to-visit/${h.slug}`, type: "When to Visit", summary: h.tagline, keywords: h.title, styles: [], months: [] })),
  ...inspiration.map((h) => ({ title: h.title, href: `/inspiration/${h.slug}`, type: "Inspiration", summary: h.tagline, keywords: h.title, styles: [], months: [] })),
  ...EDITORIAL_HUBS.map((h) => ({ title: h.title, href: `/blog/${h.slug}`, type: "Editorial Hub", summary: h.summary, keywords: `${h.title} ${h.division}`, styles: [], months: [] })),
  ...EDITORIAL_SUBS.map((s) => ({ title: s.title, href: `/blog/${s.hub}/${s.slug}`, type: "Editorial Topic", summary: s.angle, keywords: s.title, styles: [], months: [] })),
  ...guides.map((g) => ({ title: g.title, href: `/travel-guides/${g.slug}`, type: "Guide", summary: g.excerpt, keywords: `${g.title} ${g.tags.join(" ")}`, styles: [], months: [] })),
  ...blogPosts.map((g) => ({ title: g.title, href: articleHref(g.slug), type: "Article", summary: g.excerpt, keywords: `${g.title} ${g.tags.join(" ")}`, styles: [], months: [] })),
  ...itineraries.map((i) => ({ title: i.title, href: `/itineraries/${i.slug}`, type: "Itinerary", summary: i.overview, keywords: `${i.title} ${i.destination} ${i.travellerType}`, styles: [], months: [] })),
  ...TOOLS.map((t) => ({ title: t.title, href: `/travel-tools/${t.slug}`, type: "Tool", summary: t.summary, keywords: `${t.title} ${t.keywords}`, styles: [], months: [] })),
];

function levenshtein(a: string, b: string) {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 2) return 99;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[m][n];
}

export function searchEntries(query: string, limit = 24): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const scored = SEARCH_INDEX.map((e) => {
    const title = e.title.toLowerCase(), kw = e.keywords.toLowerCase();
    let score = 0;
    if (title === q) score += 100;
    else if (title.startsWith(q)) score += 70;
    else if (title.includes(q)) score += 50;
    if (kw.includes(q)) score += 25;
    for (const word of q.split(/\s+/)) {
      if (title.includes(word)) score += 12;
      else if (kw.includes(word)) score += 6;
      else if (title.split(/\s+/).some((t) => levenshtein(t, word) <= 1)) score += 8;
    }
    return { e, score };
  }).filter((s) => s.score > 0).sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.e);
}
export const POPULAR_SEARCHES = ["Paris", "Japan", "Dubai", "Budget travel", "Packing checklist", "Italy itinerary", "Hidden gems", "Best time to visit"];
