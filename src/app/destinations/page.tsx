import type { Metadata } from "next";
import { countries, cities, regions, islands } from "@/data/destinations";
import { PageHero, Breadcrumbs, DestCard, SectionHead } from "@/components/ui";
import { DestinationExplorer } from "@/components/tools-client";
import { SearchBox } from "@/components/client";

export const metadata: Metadata = {
  title: "Destinations: Countries, Cities, Regions and Islands",
  description: "Explore countries, cities, regions and islands with best times to visit, highlights, food, transport and practical planning guidance.",
  alternates: { canonical: "/destinations" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Destinations" title="Where to next?"
        copy="Countries, cities, regions and islands, each with honest best-time guidance, highlights and practical planning help." />
      <Breadcrumbs items={[{ label: "Destinations" }]} />
      <section className="wrap py-10">
        <div className="mb-10 max-w-2xl"><SearchBox /></div>
        <DestinationExplorer />
      </section>
      <section id="countries" className="wrap scroll-mt-28 py-8">
        <SectionHead eyebrow="Countries" title="Explore by country" copy="Full country guides with cities, attractions, food, transport, entry guidance and customs." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {countries.map((c) => (
            <DestCard key={c.slug} href={`/destinations/countries/${c.slug}`} name={c.name} place={c.region}
              tagline={c.tagline} gradient={c.gradient} meta={`Capital: ${c.capital} | Best: ${c.bestTime}`} />
          ))}
        </div>
      </section>
      <section id="cities" className="wrap scroll-mt-28 py-8">
        <SectionHead eyebrow="Cities" title="Popular cities" copy="Neighbourhoods, things to do, where to stay, food and getting around, city by city." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cities.map((c) => (
            <DestCard key={c.slug} href={`/destinations/cities/${c.slug}`} name={c.name} place={c.countryName}
              tagline={c.tagline} gradient={c.gradient} meta={`Ideal stay: ${c.idealDays}`} />
          ))}
        </div>
      </section>
      <section className="wrap py-8">
        <SectionHead eyebrow="Regions" title="Regions worth slowing down for" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((r) => (
            <DestCard key={r.slug} href={`/destinations/regions/${r.slug}`} name={r.name} place={r.area}
              tagline={r.tagline} gradient={r.gradient} meta={`Best: ${r.bestTime}`} />
          ))}
        </div>
      </section>
      <section className="wrap py-8 pb-16">
        <SectionHead eyebrow="Islands" title="Island escapes" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {islands.map((r) => (
            <DestCard key={r.slug} href={`/destinations/islands/${r.slug}`} name={r.name} place={r.area}
              tagline={r.tagline} gradient={r.gradient} meta={`Best: ${r.bestTime}`} />
          ))}
        </div>
      </section>
    </>
  );
}
