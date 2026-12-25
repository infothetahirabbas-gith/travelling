import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { regions, cities } from "@/data/destinations";
import { Breadcrumbs, PageHero, DestCard, FaqBlock, ListBlock, ChipRow, SectionHead, JsonLd } from "@/components/ui";
import { SaveButton } from "@/components/client";
import { SITE, titleCase } from "@/lib/site";
export function generateStaticParams() { return regions.map((r) => ({ slug: r.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = regions.find((x) => x.slug === slug);
  if (!r) return {};
  return { title: `${r.name} Travel Guide: Best Time and Highlights`, description: r.tagline, alternates: { canonical: `/destinations/regions/${r.slug}` } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = regions.find((x) => x.slug === slug);
  if (!r) notFound();
  const related = regions.filter((x) => x.slug !== r.slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow="Region guide" title={r.name} copy={r.tagline} gradient={r.gradient} imageKey={r.slug} />
      <Breadcrumbs items={[{ label: "Destinations", href: "/destinations" }, { label: "Regions", href: "/destinations" }, { label: r.name }]} />
      <div className="wrap flex items-center gap-3 pt-4">
        <SaveButton href={`/destinations/regions/${r.slug}`} title={r.name} />
        <span className="text-sm text-[var(--muted)]">Save {r.name} | {r.area} | Reviewed 26 December 2026</span>
      </div>
      <section className="wrap grid gap-12 py-10 lg:grid-cols-[1fr_340px]">
        <div className="prose-t">
          <h2 className="font-display mb-4 text-3xl font-bold text-[var(--ink)]">Overview</h2>
          {r.overview.map((p) => <p key={p.slice(0, 40)} className="text-lg">{p}</p>)}
          <div className="mt-8"><ListBlock title="Highlights" items={r.highlights} /></div>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Best time to visit</h2>
          <p>{r.bestTime}. Typical seasonal patterns only, not a forecast.</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Getting there and around</h2>
          <p>{r.gettingThere}</p>
          <div className="mt-10"><ListBlock title="Practical tips" items={r.tips} /></div>
        </div>
        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Travel styles</h2>
            <div className="mt-3"><ChipRow items={r.styles.map((s) => ({ label: titleCase(s), href: `/travel-styles/${s}` }))} /></div>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Plan this trip</h2>
            <div className="mt-3"><ChipRow items={[
              { label: "Itinerary builder", href: "/travel-tools/itinerary-builder" },
              { label: "Budget calculator", href: "/travel-tools/travel-budget-calculator" },
              { label: "Packing checklist", href: "/travel-tools/packing-checklist" },
              { label: "Visa and entry", href: "/visa-travel-requirements" },
            ]} /></div>
          </div>
        </aside>
      </section>
      <section className="wrap py-6">
        <SectionHead eyebrow="Related" title="More places to explore" href="/destinations" linkLabel="All destinations" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((x) => (
            <DestCard key={x.slug} href={`/destinations/regions/${x.slug}`} name={x.name} place={x.area} tagline={x.tagline} gradient={x.gradient} />
          ))}
          {cities.slice(0, 1).map((x) => (
            <DestCard key={x.slug} href={`/destinations/cities/${x.slug}`} name={x.name} place={x.countryName} tagline={x.tagline} gradient={x.gradient} />
          ))}
        </div>
      </section>
      <FaqBlock faqs={r.faqs} title={`${r.name} FAQs`} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "TouristDestination", name: r.name, description: r.tagline,
        url: `${SITE.url}/destinations/regions/${r.slug}`, geo: { "@type": "GeoCoordinates", latitude: r.coordinates[0], longitude: r.coordinates[1] } }} />
    </>
  );
}
