import type { Metadata } from "next";
import Link from "next/link";
import { searchEntries, SEARCH_INDEX, POPULAR_SEARCHES } from "@/lib/search-index";
import { PageHero, Breadcrumbs, ChipRow } from "@/components/ui";
import { SearchBox } from "@/components/client";
import { titleCase } from "@/lib/site";

export const metadata: Metadata = {
  title: "Search Travelling",
  description: "Search countries, cities, attractions, travel styles, itineraries, guides, articles and tools.",
  robots: { index: false, follow: true },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; type?: string }> }) {
  const { q = "", type = "" } = await searchParams;
  const all = q ? searchEntries(q, 60) : [];
  const types = Array.from(new Set(all.map((r) => r.type)));
  const results = type ? all.filter((r) => r.type === type) : all;
  return (
    <>
      <PageHero eyebrow="Search" title={q ? `Results for "${q}"` : "Search Travelling"}
        copy={`Searching ${SEARCH_INDEX.length} published destinations, attractions, guides, itineraries and tools.`} />
      <Breadcrumbs items={[{ label: "Search" }]} />
      <section className="wrap py-10 pb-16">
        <div className="max-w-2xl"><SearchBox /></div>
        {!q && (
          <div className="mt-8">
            <h2 className="font-display mb-3 text-2xl font-bold">Popular searches</h2>
            <ChipRow items={POPULAR_SEARCHES.map((p) => ({ label: p, href: `/search?q=${encodeURIComponent(p)}` }))} />
          </div>
        )}
        {q && types.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter by type">
            <Link href={`/search?q=${encodeURIComponent(q)}`} className="chip" aria-pressed={!type}>All ({all.length})</Link>
            {types.map((t) => (
              <Link key={t} href={`/search?q=${encodeURIComponent(q)}&type=${encodeURIComponent(t)}`} className="chip" aria-pressed={type === t}>
                {t} ({all.filter((r) => r.type === t).length})
              </Link>
            ))}
          </div>
        )}
        {q && (
          <p className="mt-6 font-semibold">{results.length} result{results.length === 1 ? "" : "s"}{type ? ` in ${type}` : ""}</p>
        )}
        {results.length > 0 ? (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="card block h-full p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-[var(--amber)]">{r.type}</p>
                  <h2 className="font-display mt-1 text-xl font-bold">{r.title}</h2>
                  <p className="mt-1 line-clamp-2 text-sm text-[var(--muted)]">{r.summary}</p>
                  {r.styles.length > 0 && <p className="mt-2 text-xs font-semibold text-[var(--teal-dark)]">{r.styles.slice(0, 3).map(titleCase).join(", ")}</p>}
                </Link>
              </li>
            ))}
          </ul>
        ) : q ? (
          <div className="mt-6 rounded-3xl bg-white p-8">
            <h2 className="font-display text-2xl font-bold">No results for "{q}"</h2>
            <p className="mt-2 text-[var(--muted)]">Check the spelling, or try a country, city or topic. Only real published pages are searchable.</p>
            <div className="mt-4"><ChipRow items={POPULAR_SEARCHES.map((p) => ({ label: p, href: `/search?q=${encodeURIComponent(p)}` }))} /></div>
          </div>
        ) : null}
      </section>
    </>
  );
}
