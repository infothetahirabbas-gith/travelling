// Fetch licensed travel photography via Wikipedia lead images + Wikimedia Commons metadata.
// Batched requests to respect rate limits. Free licences only; credit recorded per image.
import { writeFileSync } from "fs";

const T = {
  hero: "Oia, Greece", "hero-2": "Moraine Lake", "hero-3": "Kyoto",
  italy: "Venice", france: "Provence", japan: "Mount Fuji", "united-states": "Grand Canyon",
  "united-kingdom": "Tower Bridge", canada: "Banff National Park", australia: "Sydney Opera House",
  switzerland: "Matterhorn", spain: "Sagrada Família", thailand: "Grand Palace",
  "united-arab-emirates": "Dubai", pakistan: "Hunza Valley",
  paris: "Paris", london: "London", tokyo: "Tokyo", "new-york": "New York City", dubai: "Burj Khalifa",
  rome: "Rome", kyoto: "Fushimi Inari-taisha", barcelona: "Park Güell", bangkok: "Wat Arun",
  sydney: "Sydney Harbour Bridge", toronto: "Toronto", zurich: "Zurich", venice: "Grand Canal (Venice)",
  florence: "Florence Cathedral", istanbul: "Hagia Sophia", lisbon: "Alfama", islamabad: "Faisal Mosque",
  marrakech: "Jemaa el-Fnaa",
  "eiffel-tower": "Eiffel Tower", colosseum: "Colosseum", "tower-bridge": "Tower Bridge",
  "burj-khalifa": "Burj Khalifa", "fushimi-inari-shrine": "Fushimi Inari-taisha",
  "sagrada-familia": "Sagrada Família", "grand-palace-bangkok": "Grand Palace",
  "sydney-opera-house": "Sydney Opera House", "cn-tower": "Toronto Islands", matterhorn: "Matterhorn",
  "st-marks-basilica": "St Mark's Basilica", "duomo-florence": "Florence Cathedral",
  "hagia-sophia": "Hagia Sophia", "belem-tower": "Belém Tower", "jemaa-el-fnaa": "Jemaa el-Fnaa",
  "statue-of-liberty": "Statue of Liberty", "big-ben": "Big Ben", "mount-fuji": "Mount Fuji",
  "swiss-alps": "Swiss Alps", "scottish-highlands": "Glencoe, Highland", tuscany: "Val d'Orcia",
  "hunza-valley": "Hunza Valley", "canadian-rockies": "Lake Louise (Alberta)", andalusia: "Ronda",
  bali: "Uluwatu", santorini: "Oia, Greece", maldives: "Baa Atoll", zanzibar: "Stone Town",
  maui: "Haleakalā National Park", phuket: "Phuket province",
  luxury: "Infinity pool", budget: "Backpacking (travel)", solo: "Solo travel", family: "Picnic",
  couple: "Bora Bora", adventure: "Mountaineering", backpacking: "Backpacking (wilderness)",
  "eco-tourism": "Ecotourism", cultural: "Kyoto", wellness: "Spa",
  "road-trips": "Road trip", "slow-travel": "Slow travel", historical: "Acropolis of Athens",
  cruise: "Cruise ship", "digital-nomad": "Digital nomad", beach: "Beach", urban: "Manhattan",
  wildlife: "Safari", accessible: "Wheelchair", group: "Group travel",
  "medical-tourism": "Medical tourism", "religious-spiritual": "Shwedagon Pagoda",
  museum: "Louvre", "national-park": "Yellowstone National Park", "theme-park": "Ferris wheel",
  nightlife: "Nightlife", shopping: "Grand Bazaar, Istanbul", market: "Market",
  garden: "Butchart Gardens", "water-sports": "Surfing", hiking: "Hiking",
  festival: "Carnival", viewpoint: "Grand Canyon", zoo: "Giraffe", photography: "Landscape photography",
  "day-trip": "Cinque Terre",
  hotel: "Hotel", "luxury-hotel": "Burj Al Arab", hostel: "Hostel", villa: "Villa",
  glamping: "Glamping", "eco-lodge": "Ecolodge", boutique: "Boutique hotel", apartment: "Balcony",
  "beach-resort": "Punta Cana", "mountain-resort": "Zermatt", "bed-breakfast": "Bed and breakfast",
  "unique-stay": "Tree house",
  flight: "Airplane", train: "Glacier Express", bus: "Bus", car: "Road trip",
  ferry: "Ferry", cycling: "Cycling", airport: "Heathrow Airport", metro: "Paris Métro",
  packing: "Suitcase", insurance: "Travel insurance", safety: "Tourist", money: "Currency",
  language: "Multilingual", passport: "Passport", "travel-planning": "Travel itinerary",
  "first-time": "Tourism", technology: "Mobile phone", health: "Hiking",
  pets: "Travelling with pets", etiquette: "Japanese tea ceremony",
  food: "Street food", "street-food": "Street food", restaurant: "Restaurant",
  cuisine: "Cuisine", traditions: "Folk dance",
  summer: "Beach", winter: "Winter", spring: "Cherry blossom", autumn: "Autumn",
  "hidden-gem": "Múlafossur", "bucket-list": "Cappadocia", scenic: "Moraine Lake",
  remote: "Svalbard", "natural-wonder": "Iguazu Falls", heritage: "Machu Picchu",
  mystery: "Stonehenge", stargazing: "Milky Way", "northern-lights": "Aurora",
  desert: "Erg Chebbi", glacier: "Jökulsárlón", volcano: "Mount Etna",
  "luxury-train": "Orient Express", "film-location": "Cinema", safari: "Maasai Mara",
  "dark-sky": "Observatory",
  editorial: "Tourism", research: "Globe", comparison: "Skyline",
  stories: "Travel literature", tools: "Compass", checklist: "To-do list",
  currency: "Bureau de change", timezone: "Greenwich", distance: "Earth",
  spa: "Onsen", ski: "Skiing", diving: "Scuba diving", surfing: "Surfing",
  canyon: "Antelope Canyon", waterfall: "Niagara Falls", castle: "Neuschwanstein Castle",
  lighthouse: "Lighthouse", vineyard: "Vineyard",
};

const UA = { "User-Agent": "TravellingPlatform/1.0 (travelling-phi-ten.vercel.app image registry)" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (s) => (s || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

async function api(base, params) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(base + "?" + new URLSearchParams(params), { headers: UA });
    if (res.status === 429) { await sleep(4000 * (attempt + 1)); continue; }
    if (!res.ok) throw new Error(base + " " + res.status);
    return res.json();
  }
  throw new Error("rate limited");
}

// 1. lead images, batched by unique title
const byTitle = {};
const titles = [...new Set(Object.values(T))];
for (let i = 0; i < titles.length; i += 40) {
  const batch = titles.slice(i, i + 40);
  const data = await api("https://en.wikipedia.org/w/api.php", {
    action: "query", format: "json", prop: "pageimages", piprop: "thumbnail|name",
    pithumbsize: "1280", titles: batch.join("|"), redirects: "1",
  });
  const norm = {};
  for (const n of data.query?.normalized || []) norm[n.to] = n.from;
  for (const r of data.query?.redirects || []) norm[r.to] = norm[r.from] || r.from;
  for (const p of Object.values(data.query?.pages || {})) {
    if (p.thumbnail?.source && p.pageimage) {
      const orig = norm[p.title] || p.title;
      byTitle[orig] = { thumb: p.thumbnail.source, file: p.pageimage, w: p.thumbnail.width, h: p.thumbnail.height };
    }
  }
  await sleep(800);
}
console.log("lead images:", Object.keys(byTitle).length, "of", titles.length, "titles");

// 2. licence + credit, batched by file
const files = [...new Set(Object.values(byTitle).map((x) => "File:" + x.file))];
const meta = {};
for (let i = 0; i < files.length; i += 40) {
  const batch = files.slice(i, i + 40);
  const data = await api("https://commons.wikimedia.org/w/api.php", {
    action: "query", format: "json", prop: "imageinfo",
    iiprop: "url|extmetadata|mime", titles: batch.join("|"),
  });
  for (const p of Object.values(data.query?.pages || {})) {
    const ii = p.imageinfo?.[0];
    if (!ii) continue;
    const em = ii.extmetadata || {};
    meta[p.title.replace(/^File:/, "").replace(/_/g, " ")] = {
      credit: strip(em.Artist?.value || "Wikimedia Commons contributor").slice(0, 90),
      license: strip(em.LicenseShortName?.value || ""),
      source: ii.descriptionurl, mime: ii.mime,
    };
  }
  await sleep(800);
}

const out = {}; const missing = [];
for (const [key, title] of Object.entries(T)) {
  const lead = byTitle[title];
  if (!lead) { missing.push(key); continue; }
  const m = meta[lead.file.replace(/_/g, " ")] || {};
  if (m.mime && m.mime !== "image/jpeg" && m.mime !== "image/png") { missing.push(key + ":mime"); continue; }
  if (m.license && !/^(CC0|CC BY|Public domain|PD|GFDL)/i.test(m.license)) { missing.push(key + ":" + m.license); continue; }
  if (/NC|ND/i.test(m.license || "")) { missing.push(key + ":nc-nd"); continue; }
  out[key] = {
    src: lead.thumb,
    alt: (title + " travel photography").replace(/\(.*?\)/g, "").trim(),
    credit: m.credit || "Wikimedia Commons contributor",
    license: m.license || "See source",
    source: m.source || ("https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(lead.file)),
    title: lead.file.replace(/\.[^.]+$/, "").replace(/_/g, " "),
  };
}
console.log("registry:", Object.keys(out).length, "missing:", missing.join(", "));
const unique = new Set(Object.values(out).map((x) => x.src));
console.log("unique image URLs:", unique.size);

// 3. verify every unique URL (HEAD, throttled)
let ok = 0; const failed = [];
for (const url of unique) {
  try {
    const r = await fetch(url, { method: "HEAD", headers: UA });
    if (r.ok) ok++; else failed.push(r.status + " " + url.slice(0, 80));
  } catch { failed.push("ERR " + url.slice(0, 80)); }
  await sleep(120);
}
console.log("verified unique URLs:", ok, "/", unique.size, failed.join(" | "));

const body = `// Licensed travel photography registry. Source: Wikimedia Commons via Wikipedia lead images.
// Fetched and URL-verified by scripts/fetch-images.mjs. Credit and licence recorded per image;
// visible credit rendered on hero and article images.
export type TravelImage = { src: string; alt: string; credit: string; license: string; source: string; title: string };
export const IMAGES: Record<string, TravelImage> = ${JSON.stringify(out, null, 1)};
export const IMAGE_COUNT = ${Object.keys(out).length};
export const UNIQUE_IMAGE_COUNT = ${unique.size};
`;
writeFileSync("src/data/images.ts", body);
console.log("wrote src/data/images.ts");
