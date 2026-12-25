import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, countries, attractions } from "@/data/destinations";
import { itineraries } from "@/data/itineraries";
import { Breadcrumbs, PageHero, DestCard, FaqBlock, ListBlock, ChipRow, SectionHead, JsonLd } from "@/components/ui";
import { SaveButton } from "@/components/client";
import { SITE, titleCase } from "@/lib/site";

export function generateStaticParams() { return cities.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = cities.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: `${c.name} Travel Guide: Things to Do, Where to Stay and Best Time`, description: c.tagline, alternates: { canonical: `/destinations/cities/${c.slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = cities.find((x) => x.slug === slug);
  if (!c) notFound();
  const country = countries.find((x) => x.slug === c.country);
  const cityAttractions = attractions.filter((a) => a.city === c.slug);
  const relatedItin = itineraries.filter((i) => i.destinationHref.includes(c.slug)).concat(itineraries.slice(0, 2)).slice(0, 3);
  const related = cities.filter((x) => x.slug !== c.slug && x.country === c.country)
    .concat(cities.filter((x) => x.slug !== c.slug)).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={`City guide | ${c.countryName}`} title={c.name} copy={c.tagline} gradient={c.gradient} imageKey={c.slug} />
      <Breadcrumbs items={[
        { label: "Destinations", href: "/destinations" },
        ...(country ? [{ label: country.name, href: `/destinations/countries/${country.slug}` }] : [{ label: c.countryName, href: "/destinations#countries" }]),
        { label: c.name },
      ]} />
      <div className="wrap flex items-center gap-3 pt-4">
        <SaveButton href={`/destinations/cities/${c.slug}`} title={c.name} />
        <span className="text-sm text-[var(--muted)]">Save {c.name} to your list</span>
        <span className="ml-auto text-sm text-[var(--muted)]">Ideal stay: {c.idealDays} | Reviewed 26 December 2026</span>
      </div>

      <section className="wrap grid gap-12 py-10 lg:grid-cols-[1fr_340px]">
        <div className="prose-t">
          <h2 className="font-display mb-4 text-3xl font-bold text-[var(--ink)]">Introduction</h2>
          {c.overview.map((p) => <p key={p.slice(0, 40)} className="text-lg">{p}</p>)}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <ListBlock title="Highlights" items={c.highlights} />
            <ListBlock title="Things to do" items={c.thingsToDo} />
            <ListBlock title="Food and drink" items={c.food} />
            <ListBlock title="Experiences" items={c.experiences} />
          </div>
          <h2 className="font-display mb-4 mt-10 text-3xl font-bold text-[var(--ink)]">Neighbourhoods</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {c.neighbourhoods.map((n) => (
              <div key={n.name} className="card p-5">
                <h3 className="font-display text-lg font-bold text-[var(--ink)]">{n.name}</h3>
                <p className="mt-1.5 !mb-0">{n.note}</p>
              </div>
            ))}
          </div>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Where to stay</h2>
          <p>{c.whereToStay}</p>
          <p>Compare <Link className="font-semibold text-[var(--teal-dark)] underline" href="/accommodation">accommodation types</Link> first. We describe areas and stay types honestly and never publish invented hotel prices or ratings.</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Getting around</h2>
          <p>{c.gettingAround}</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Best time to visit</h2>
          <p>{c.bestTime}. Typical seasonal patterns only, not a forecast. Plan dates with the <Link className="font-semibold text-[var(--teal-dark)] underline" href="/travel-tools/seasonal-destination-finder">seasonal finder</Link>.</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Costs and budget</h2>
          <p>{c.costsNote}</p>
          <p>Estimate your own trip with the <Link className="font-semibold text-[var(--teal-dark)] underline" href="/travel-tools/travel-budget-calculator">budget calculator</Link>.</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Safety</h2>
          <p>{c.safety}</p>
          <div className="mt-10">
            <ListBlock title="Day trips" items={c.dayTrips} />
          </div>
        </div>
        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">At a glance</h2>
            <dl className="mt-4 space-y-3">
              <div className="flex justify-between gap-4 border-b border-[var(--line)] pb-2"><dt className="text-[var(--muted)]">Country</dt>
                <dd className="font-semibold">{country ? <Link className="hover:text-[var(--teal-dark)]" href={`/destinations/countries/${country.slug}`}>{c.countryName}</Link> : c.countryName}</dd></div>
              <div className="flex justify-between gap-4 border-b border-[var(--line)] pb-2"><dt className="text-[var(--muted)]">Ideal stay</dt><dd className="font-semibold">{c.idealDays}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-[var(--muted)]">Best time</dt><dd className="text-right font-semibold">{c.bestTime}</dd></div>
            </dl>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Travel styles</h2>
            <div className="mt-3"><ChipRow items={c.styles.map((s) => ({ label: titleCase(s), href: `/travel-styles/${s}` }))} /></div>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Itineraries</h2>
            <ul className="mt-3 space-y-3">
              {relatedItin.map((i) => (
                <li key={i.slug}><Link href={`/itineraries/${i.slug}`} className="font-semibold hover:text-[var(--teal-dark)]">{i.title}</Link>
                  <span className="block text-sm text-[var(--muted)]">{i.durationDays} days</span></li>
              ))}
            </ul>
            <Link href="/travel-tools/itinerary-builder" className="btn btn-primary mt-4 w-full justify-center !py-2.5 text-sm">Add {c.name} to a plan</Link>
          </div>
        </aside>
      </section>

      {cityAttractions.length > 0 && (
        <section className="wrap py-6">
          <SectionHead eyebrow="Attractions" title={`Top attractions in ${c.name}`} href="/things-to-do" linkLabel="All things to do" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cityAttractions.map((a) => (
              <DestCard key={a.slug} href={`/things-to-do/attractions/${a.slug}`} name={a.name} place={a.cityName}
                tagline={a.tagline} gradient={a.gradient} meta={a.category} />
            ))}
          </div>
        </section>
      )}
      <section className="wrap py-6">
        <SectionHead eyebrow="Related destinations" title="Keep exploring" href="/destinations" linkLabel="All destinations" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((x) => (
            <DestCard key={x.slug} href={`/destinations/cities/${x.slug}`} name={x.name} place={x.countryName}
              tagline={x.tagline} gradient={x.gradient} />
          ))}
        </div>
      </section>
      <FaqBlock faqs={c.faqs} title={`${c.name} travel FAQs`} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "TouristDestination", name: c.name, description: c.tagline,
        url: `${SITE.url}/destinations/cities/${c.slug}`, geo: { "@type": "GeoCoordinates", latitude: c.coordinates[0], longitude: c.coordinates[1] } }} />
    </>
  );
}
