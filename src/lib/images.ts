import { IMAGES, type TravelImage } from "@/data/images";

const ALL = Object.values(IMAGES);

// Keyword mapping from any slug to a registry theme key.
const RULES: [RegExp, string][] = [
  [/luxury|premium|resort/, "luxury"], [/budget|cheap|hostel/, "budget"], [/solo/, "solo"],
  [/family|kids|children/, "family"], [/couple|honeymoon|romantic/, "couple"],
  [/adventure|extreme|outdoor|hiking|trek/, "adventure"], [/backpack/, "backpacking"],
  [/eco|sustain|green/, "eco-tourism"], [/cultur|tradition|custom|etiquette|language/, "cultural"],
  [/wellness|spa|health/, "wellness"], [/road|drive|car/, "road-trips"], [/slow/, "slow-travel"],
  [/histor|heritage|unesco|ancient/, "historical"], [/cruise/, "cruise"], [/nomad|remote-work/, "digital-nomad"],
  [/beach|island|coastal/, "beach"], [/urban|city/, "urban"], [/wildlife|safari|zoo|animal/, "wildlife"],
  [/accessible/, "accessible"], [/group/, "group"], [/medical/, "medical-tourism"],
  [/religious|spiritual|pilgrim/, "religious-spiritual"], [/museum|gallery/, "museum"],
  [/national-park|park/, "national-park"], [/theme-park/, "theme-park"], [/nightlife|night/, "nightlife"],
  [/shopping|bazaar/, "shopping"], [/market/, "market"], [/garden/, "garden"],
  [/water|surf|dive|swim/, "water-sports"], [/festival|celebration|carnival/, "festival"],
  [/viewpoint|scenic|photograph/, "scenic"], [/hotel/, "hotel"], [/villa/, "villa"],
  [/glamping|camp/, "glamping"], [/lodge/, "eco-lodge"], [/boutique/, "boutique"],
  [/apartment|rental/, "apartment"], [/flight|airline|aviation|airport/, "flight"],
  [/train|rail/, "train"], [/bus/, "bus"], [/ferry|boat/, "ferry"], [/cycl|bike/, "cycling"],
  [/metro|transport|getting-around/, "metro"], [/packing|luggage/, "packing"],
  [/insurance/, "insurance"], [/safety|scam/, "safety"], [/money|currency|budget-calc/, "money"],
  [/passport|visa|entry|documentation|immigration|border/, "passport"],
  [/planning|itinerary|planner|trip/, "travel-planning"], [/first-time|beginner/, "first-time"],
  [/technology|app|gadget|esim/, "technology"], [/pet/, "pets"],
  [/street-food/, "street-food"], [/food|cuisine|culinary|dish|restaurant|dining/, "food"],
  [/summer/, "summer"], [/winter|ski|snow/, "winter"], [/spring|blossom/, "spring"],
  [/autumn|fall/, "autumn"], [/season|when|weather|climate/, "scenic"],
  [/hidden|underrated|secret/, "hidden-gem"], [/bucket/, "bucket-list"],
  [/remote|off-the-beaten/, "remote"], [/natural|wonder|waterfall/, "natural-wonder"],
  [/myster|unusual|dark-tourism/, "mystery"], [/stargaz|dark-sky|space|aurora/, "stargazing"],
  [/desert/, "desert"], [/glacier/, "glacier"], [/volcano/, "volcano"],
  [/movie|film|tv/, "film-location"], [/mountain|alpine|peak/, "hero-2"],
  [/attraction|landmark|things-to-do/, "historical"], [/accommodation|stay/, "hotel"],
  [/guide|tips|hack|advice/, "travel-planning"], [/compar|ranking|research|data|statistic/, "research"],
  [/stories|inspiration|experience|journey/, "stories"], [/tool|calculator|converter|checklist/, "tools"],
  [/destination|geography|world/, "hero"], [/weekend|getaway|break/, "day-trip"],
  [/news|update/, "editorial"], [/about|contact|policy|disclaimer|terms|privacy|cookie|disclosure/, "editorial"],
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** Resolve a real licensed photo for any slug/key. Never returns undefined. */
export function imageFor(key?: string): TravelImage {
  if (key && IMAGES[key]) return IMAGES[key];
  if (key) {
    for (const [re, theme] of RULES) {
      if (re.test(key) && IMAGES[theme]) return IMAGES[theme];
    }
    return ALL[hash(key) % ALL.length];
  }
  return IMAGES.hero || ALL[0];
}

/** Smaller thumb variant for cards. Wikimedia only serves listed thumbnail
 * sizes (500/960/1280 verified 200; 640/800 return HTTP 400), so map the
 * requested card width to the nearest allowed size. */
export function thumb(img: TravelImage, width: 640 | 800 | 1280 = 800): string {
  const allowed = width <= 640 ? 500 : width <= 800 ? 960 : 1280;
  return img.src.replace(/\/\d+px-/, `/${allowed}px-`);
}
