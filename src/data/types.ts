export type Faq = { q: string; a: string };
export type Country = {
  slug: string; name: string; capital: string; region: string; tagline: string;
  overview: string[]; quickFacts: { label: string; value: string }[];
  bestTime: string; bestMonths: number[]; majorCities: string[];
  highlights: string[]; food: string[]; culture: string[];
  accommodation: string; transport: string; visa: string; safety: string;
  budgetNote: string; customs: string[]; faqs: Faq[]; styles: string[];
  gradient: [string, string]; coordinates: [number, number];
};
export type City = {
  slug: string; name: string; country: string; countryName: string; region: string;
  tagline: string; overview: string[]; highlights: string[];
  neighbourhoods: { name: string; note: string }[]; thingsToDo: string[];
  whereToStay: string; food: string[]; gettingAround: string; dayTrips: string[];
  bestTime: string; bestMonths: number[]; idealDays: string; safety: string;
  costsNote: string; experiences: string[]; faqs: Faq[]; styles: string[];
  gradient: [string, string]; coordinates: [number, number];
};
export type Attraction = {
  slug: string; name: string; city: string; cityName: string; country: string;
  category: string; tagline: string; overview: string[]; history: string;
  location: string; coordinates: [number, number]; whyVisit: string[];
  highlights: string[]; bestTime: string; howToReach: string; nearby: string[];
  accessibility: string; guidelines: string[]; photography: string;
  tips: string[]; faqs: Faq[]; gradient: [string, string];
};
export type RegionPlace = {
  slug: string; name: string; kind: "region" | "island"; area: string; tagline: string;
  overview: string[]; highlights: string[]; bestTime: string; bestMonths: number[];
  gettingThere: string; tips: string[]; faqs: Faq[]; styles: string[];
  gradient: [string, string]; coordinates: [number, number];
};
export type Hub = {
  slug: string; title: string; tagline: string; intro: string[];
  highlights: string[]; tips: string[]; faqs: Faq[];
};
export type Article = {
  slug: string; title: string; category: string; excerpt: string; intro: string;
  sections: { heading: string; body: string[]; table?: { caption: string; headers: string[]; rows: string[][] } }[]; published: string; updated: string;
  readingMinutes: number; tags: string[]; relatedDestinations: string[];
  imageKey?: string; faqs?: Faq[]; keyTakeaways?: string[];
  sources?: { label: string; url: string }[];
  internalLinks?: { label: string; href: string }[];
};
export type Itinerary = {
  slug: string; title: string; destination: string; destinationHref: string;
  durationDays: number; travellerType: string; overview: string; budgetNote: string;
  days: { title: string; morning: string; afternoon: string; evening: string; transport: string; food: string }[];
  staySuggestions: string[]; tips: string[]; alternatives: string[];
  gradient: [string, string];
};
export const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
