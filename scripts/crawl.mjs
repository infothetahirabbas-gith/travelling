// Crawl every sitemap URL on a running server and report status, title uniqueness, em dash.
// Usage: node scripts/crawl.mjs http://localhost:3000
const base = process.argv[2] || "http://localhost:3000";
const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/^https?:\/\/[^/]+/, ""));
console.log("sitemap URLs:", urls.length);
let ok = 0; const failures = []; const titles = new Map(); let emTotal = 0; let altMissing = 0;
const queue = [...urls];
async function worker() {
  while (queue.length) {
    const path = queue.shift();
    try {
      const res = await fetch(base + path);
      const html = await res.text();
      if (res.status !== 200) { failures.push(`${res.status} ${path}`); continue; }
      ok++;
      emTotal += (html.match(/\u2014/g) || []).length;
      const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "(none)";
      titles.set(title, (titles.get(title) || 0) + 1);
      for (const img of html.matchAll(/<img[^>]*>/g)) if (!/alt=/.test(img[0])) altMissing++;
    } catch (e) { failures.push(`ERR ${path} ${e.message}`); }
  }
}
await Promise.all(Array.from({ length: 12 }, worker));
const dupTitles = [...titles.entries()].filter(([, n]) => n > 1);
console.log(`HTTP 200: ${ok}/${urls.length} | failures: ${failures.length} | em dash in served HTML: ${emTotal} | images missing alt: ${altMissing}`);
console.log(`unique titles: ${titles.size}/${ok}${dupTitles.length ? " | duplicates: " + dupTitles.map(([t, n]) => `${n}x ${t}`).join("; ") : ""}`);
if (failures.length) console.log(failures.join("\n"));
process.exit(failures.length || emTotal > 0 ? 1 : 0);
