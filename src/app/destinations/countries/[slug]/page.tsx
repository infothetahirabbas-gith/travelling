import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { countries, cities, attractions } from "@/data/destinations";
import { itineraries } from "@/data/itineraries";
import { Breadcrumbs, PageHero, DestCard, FaqBlock, ListBlock, ChipRow, SectionHead, JsonLd } from "@/components/ui";
import { SaveButton } from "@/components/client";
import { SITE, titleCase } from "@/lib/site";

export function generateStaticParams() { return countries.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = countries.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: `${c.name} Travel Guide: Best Time, Cities and Things to Do`, description: c.tagline, alternates: { canonical: `/destinations/countries/${c.slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = countries.find((x) => x.slug === slug);
  if (!c) notFound();
  const cityList = cities.filter((x) => c.majorCities.includes(x.slug) || x.country === c.slug);
  const attractionList = attractions.filter((a) => a.country === c.slug);
  const relatedItin = itineraries.filter((i) => i.destinationHref.includes(c.slug)).concat(itineraries.slice(0, 2)).slice(0, 3);
  const related = countries.filter((x) => x.slug !== c.slug && x.region === c.region).concat(countries.filter((x) => x.slug !== c.slug)).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={`Country guide | ${c.region}`} title={c.name} copy={c.tagline} gradient={c.gradient} imageKey={c.slug} />
      <Breadcrumbs items={[{ label: "Destinations", href: "/destinations" }, { label: "Countries", href: "/destinations#countries" }, { label: c.name }]} />
      <div className="wrap flex items-center gap-3 pt-4">
        <SaveButton href={`/destinations/countries/${c.slug}`} title={c.name} />
        <span className="text-sm text-[var(--muted)]">Save {c.name} to your list</span>
        <span className="ml-auto text-sm text-[var(--muted)]">Content reviewed 26 December 2026</span>
      </div>

      <section className="wrap grid gap-12 py-10 lg:grid-cols-[1fr_340px]">
        <div className="prose-t">
          <h2 className="font-display mb-4 text-3xl font-bold text-[var(--ink)]">Overview</h2>
          {c.overview.map((p) => <p key={p.slice(0, 40)} className="text-lg">{p}</p>)}
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Best time to visit</h2>
          <p>{c.bestTime}. Seasonal patterns vary by region within {c.name}, so check the city guides below for local detail. See also <Link className="font-semibold text-[var(--teal-dark)] underline" href="/when-to-visit">when to visit</Link> and the <Link className="font-semibold text-[var(--teal-dark)] underline" href="/travel-tools/seasonal-destination-finder">seasonal finder</Link>.</p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <ListBlock title="Best places and highlights" items={c.highlights} />
            <ListBlock title="Food to try" items={c.food} />
            <ListBlock title="Culture and traditions" items={c.culture} />
            <ListBlock title="Customs and etiquette" items={c.customs} />
          </div>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Where to stay</h2>
          <p>{c.accommodation}</p>
          <p><Link className="font-semibold text-[var(--teal-dark)] underline" href="/accommodation">Compare accommodation types</Link> before you book, and note that we never publish invented property prices or ratings.</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Getting around</h2>
          <p>{c.transport}</p>
          <p><Link className="font-semibold text-[var(--teal-dark)] underline" href="/transportation">Transportation guides</Link> cover trains, buses, ferries and airport transfers in more detail.</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Visa and entry</h2>
          <p>{c.visa}</p>
          <p>Use our <Link className="font-semibold text-[var(--teal-dark)] underline" href="/visa-travel-requirements">visa and entry checker</Link> to build a personal verification list. Guidance only, never a guarantee of approval.</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Safety</h2>
          <p>{c.safety}</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Budget planning</h2>
          <p>{c.budgetNote}</p>
          <p>Build your own estimate with the <Link className="font-semibold text-[var(--teal-dark)] underline" href="/travel-tools/travel-budget-calculator">travel budget calculator</Link> using figures from your own research.</p>
        </div>
        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Quick facts</h2>
            <dl className="mt-4 space-y-3">
              {c.quickFacts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 border-b border-[var(--line)] pb-2">
                  <dt className="text-[var(--muted)]">{f.label}</dt><dd className="text-right font-semibold">{f.value}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4"><dt className="text-[var(--muted)]">Capital</dt><dd className="font-semibold">{c.capital}</dd></div>
            </dl>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Travel styles that fit</h2>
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
            <Link href="/travel-tools/itinerary-builder" className="btn btn-primary mt-4 w-full justify-center !py-2.5 text-sm">Build your own itinerary</Link>
          </div>
        </aside>
      </section>

      {cityList.length > 0 && (
        <section className="wrap py-6">
          <SectionHead eyebrow="Major cities" title={`Cities in ${c.name}`} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cityList.map((x) => (
              <DestCard key={x.slug} href={`/destinations/cities/${x.slug}`} name={x.name} place={x.countryName}
                tagline={x.tagline} gradient={x.gradient} meta={`Ideal stay: ${x.idealDays}`} />
            ))}
          </div>
        </section>
      )}
      {attractionList.length > 0 && (
        <section className="wrap py-6">
          <SectionHead eyebrow="Things to do" title={`Top attractions in ${c.name}`} href="/things-to-do" linkLabel="All things to do" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {attractionList.map((a) => (
              <DestCard key={a.slug} href={`/things-to-do/attractions/${a.slug}`} name={a.name} place={a.cityName}
                tagline={a.tagline} gradient={a.gradient} meta={a.category} />
            ))}
          </div>
        </section>
      )}
      <section className="wrap py-6">
        <SectionHead eyebrow="Related destinations" title="You may also like" href="/destinations" linkLabel="All destinations" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((x) => (
            <DestCard key={x.slug} href={`/destinations/countries/${x.slug}`} name={x.name} place={x.region}
              tagline={x.tagline} gradient={x.gradient} />
          ))}
        </div>
      </section>
      <FaqBlock faqs={c.faqs} title={`${c.name} travel FAQs`} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "TouristDestination", name: c.name, description: c.tagline,
        url: `${SITE.url}/destinations/countries/${c.slug}`, geo: { "@type": "GeoCoordinates", latitude: c.coordinates[0], longitude: c.coordinates[1] } }} />
    </>
  );
}
