import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { attractions, cities, countries } from "@/data/destinations";
import { Breadcrumbs, PageHero, DestCard, FaqBlock, ListBlock, ChipRow, SectionHead, JsonLd } from "@/components/ui";
import { SaveButton } from "@/components/client";
import { SITE } from "@/lib/site";

export function generateStaticParams() { return attractions.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = attractions.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: `${a.name}, ${a.cityName}: Visitor Guide`, description: a.tagline, alternates: { canonical: `/things-to-do/attractions/${a.slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = attractions.find((x) => x.slug === slug);
  if (!a) notFound();
  const city = cities.find((c) => c.slug === a.city);
  const country = countries.find((c) => c.slug === a.country);
  const nearbyAttractions = attractions.filter((x) => x.slug !== a.slug && (x.city === a.city || x.country === a.country)).slice(0, 3);
  const related = nearbyAttractions.length ? nearbyAttractions : attractions.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={`Attraction | ${a.category} | ${a.cityName}`} title={a.name} copy={a.tagline} gradient={a.gradient} imageKey={a.slug} />
      <Breadcrumbs items={[
        { label: "Things to Do", href: "/things-to-do" },
        ...(city ? [{ label: city.name, href: `/destinations/cities/${city.slug}` }] : []),
        { label: a.name },
      ]} />
      <div className="wrap flex items-center gap-3 pt-4">
        <SaveButton href={`/things-to-do/attractions/${a.slug}`} title={a.name} />
        <span className="text-sm text-[var(--muted)]">Save {a.name}</span>
        <span className="ml-auto text-sm text-[var(--muted)]">Reviewed 26 December 2026</span>
      </div>
      <section className="wrap grid gap-12 py-10 lg:grid-cols-[1fr_340px]">
        <div className="prose-t">
          <h2 className="font-display mb-4 text-3xl font-bold text-[var(--ink)]">Overview</h2>
          {a.overview.map((p) => <p key={p.slice(0, 40)} className="text-lg">{p}</p>)}
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">History</h2>
          <p>{a.history}</p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <ListBlock title="Why visit" items={a.whyVisit} />
            <ListBlock title="Highlights" items={a.highlights} />
            <ListBlock title="Nearby" items={a.nearby} />
            <ListBlock title="Visitor guidelines" items={a.guidelines} />
          </div>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Best time to visit</h2>
          <p>{a.bestTime}</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">How to reach</h2>
          <p>{a.howToReach}</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Accessibility</h2>
          <p>{a.accessibility}</p>
          <h2 className="font-display mb-3 mt-10 text-3xl font-bold text-[var(--ink)]">Photography</h2>
          <p>{a.photography}</p>
          <div className="mt-10"><ListBlock title="Practical tips" items={a.tips} /></div>
          <div className="mt-10 rounded-3xl bg-white p-6">
            <h2 className="font-display text-xl font-bold text-[var(--ink)]">Opening hours and tickets</h2>
            <p className="!mb-0 mt-2">
              Hours and ticket prices change and are only published here when verified against the official source.
              Always confirm current hours, prices and booking rules on the attraction official website before you go.
            </p>
          </div>
        </div>
        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Location</h2>
            <p className="mt-2 text-[var(--muted)]">{a.location}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">Coordinates: {a.coordinates[0].toFixed(4)}, {a.coordinates[1].toFixed(4)}</p>
            <div className="mt-4"><ChipRow items={[
              ...(city ? [{ label: `${city.name} city guide`, href: `/destinations/cities/${city.slug}` }] : []),
              ...(country ? [{ label: `${country.name} country guide`, href: `/destinations/countries/${country.slug}` }] : []),
              { label: "Add to itinerary", href: "/travel-tools/itinerary-builder" },
            ]} /></div>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Plan around it</h2>
            <div className="mt-3"><ChipRow items={[
              { label: "Itineraries", href: "/itineraries" },
              { label: "Where to stay", href: "/accommodation" },
              { label: "Getting around", href: "/transportation/getting-around" },
              { label: "Food and culture", href: "/food-and-culture" },
            ]} /></div>
          </div>
        </aside>
      </section>
      <section className="wrap py-6">
        <SectionHead eyebrow="Nearby and related" title="More attractions" href="/things-to-do" linkLabel="All things to do" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((x) => (
            <DestCard key={x.slug} href={`/things-to-do/attractions/${x.slug}`} name={x.name} place={x.cityName}
              tagline={x.tagline} gradient={x.gradient} meta={x.category} />
          ))}
        </div>
      </section>
      <FaqBlock faqs={a.faqs} title={`${a.name} FAQs`} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "TouristAttraction", name: a.name, description: a.tagline,
        url: `${SITE.url}/things-to-do/attractions/${a.slug}`,
        geo: { "@type": "GeoCoordinates", latitude: a.coordinates[0], longitude: a.coordinates[1] } }} />
    </>
  );
}
