import type { MetadataRoute } from "next";
import { countries, cities, attractions, regions, islands } from "@/data/destinations";
import {
  travelStyles, thingsToDo, accommodationTypes, transportation, guideCategories,
  visaTopics, foodCulture, whenToVisit, inspiration,
} from "@/data/taxonomy";
import { guides, blogPosts } from "@/data/articles";
import { itineraries } from "@/data/itineraries";
import { TOOLS } from "@/data/tools";
import { LEGAL_PAGES } from "@/data/legal";
import { EDITORIAL_HUBS, EDITORIAL_SUBS, articleHref } from "@/data/editorial";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-26");
  const entry = (path: string, priority = 0.7): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path}`, lastModified: now, changeFrequency: "weekly", priority,
  });
  return [
    entry("/", 1),
    entry("/destinations", 0.95), entry("/travel-styles", 0.9), entry("/things-to-do", 0.9),
    entry("/accommodation", 0.85), entry("/transportation", 0.85), entry("/travel-guides", 0.9),
    entry("/visa-travel-requirements", 0.85), entry("/food-and-culture", 0.85), entry("/itineraries", 0.9),
    entry("/when-to-visit", 0.85), entry("/travel-tools", 0.9), entry("/inspiration", 0.85), entry("/blog", 0.85),
    ...countries.map((c) => entry(`/destinations/countries/${c.slug}`, 0.9)),
    ...cities.map((c) => entry(`/destinations/cities/${c.slug}`, 0.9)),
    ...regions.map((r) => entry(`/destinations/regions/${r.slug}`, 0.8)),
    ...islands.map((r) => entry(`/destinations/islands/${r.slug}`, 0.8)),
    ...attractions.map((a) => entry(`/things-to-do/attractions/${a.slug}`, 0.85)),
    ...travelStyles.map((h) => entry(`/travel-styles/${h.slug}`)),
    ...thingsToDo.map((h) => entry(`/things-to-do/${h.slug}`)),
    ...accommodationTypes.map((h) => entry(`/accommodation/${h.slug}`)),
    ...transportation.map((h) => entry(`/transportation/${h.slug}`)),
    ...guideCategories.map((h) => entry(`/travel-guides/${h.slug}`)),
    ...guides.map((g) => entry(`/travel-guides/${g.slug}`, 0.8)),
    ...visaTopics.map((h) => entry(`/visa-travel-requirements/${h.slug}`)),
    ...foodCulture.map((h) => entry(`/food-and-culture/${h.slug}`)),
    ...whenToVisit.map((h) => entry(`/when-to-visit/${h.slug}`)),
    ...inspiration.map((h) => entry(`/inspiration/${h.slug}`)),
    ...EDITORIAL_HUBS.map((h) => entry(`/blog/${h.slug}`, 0.85)),
    ...EDITORIAL_SUBS.map((s) => entry(`/blog/${s.hub}/${s.slug}`, 0.75)),
    ...countries.map((c) => entry(`/blog/country/${c.slug}`, 0.8)),
    ...blogPosts.map((g) => entry(articleHref(g.slug), 0.8)),
    ...itineraries.map((i) => entry(`/itineraries/${i.slug}`, 0.85)),
    ...TOOLS.map((t) => entry(`/travel-tools/${t.slug}`, 0.85)),
    ...LEGAL_PAGES.map((p) => entry(`/${p.slug}`, 0.5)),
  ];
}
