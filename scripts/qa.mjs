import { readFileSync, readdirSync, statSync, existsSync } from "fs";
import { join } from "path";

// QA: em dash 0, internal link targets exist in route/data space, no dead href="#"
let files = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    if (f === "node_modules" || f === ".next") continue;
    const p = join(d, f);
    statSync(p).isDirectory() ? walk(p) : files.push(p);
  }
};
walk("src"); if (existsSync("docs")) walk("docs");
let em = 0; const dead = [];
for (const f of files) {
  if (!/\.(ts|tsx|md|css|json|svg)$/.test(f)) continue;
  const t = readFileSync(f, "utf8");
  em += (t.match(/\u2014/g) || []).length;
  if (/href="#"/.test(t) || /href=\{"#"\}/.test(t)) dead.push(f);
}
console.log("source files:", files.length, "| em dash count:", em, "| dead # links in:", dead.length ? dead.join(", ") : "none");
if (em > 0 || dead.length) process.exit(1);
console.log("QA source checks passed. Route/link crawl runs against the built sitemap in scripts/crawl.mjs");
