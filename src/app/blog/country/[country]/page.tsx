import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { countries, cities, attractions } from "@/data/destinations";
import { itineraries } from "@/data/itineraries";
import { COUNTRY_SERIES_INTENTS } from "@/data/editorial";
import { PageHero, Breadcrumbs, SectionHead, DestCard, ChipRow } from "@/components/ui";

export function generateStaticParams() { return countries.map((c) => ({ country: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = countries.find((x) => x.slug === country);
  if (!c) return {};
  return {
    title: `${c.name} Editorial Series: Guides, Costs, Itineraries and Food`,
    description: `The ${c.name} country cluster: complete guide, best places and cities, travel cost, best time, itinerary, food and tips, each with its search intent.`,
    alternates: { canonical: `/blog/country/${c.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = countries.find((x) => x.slug === country);
  if (!c) notFound();
  const cityList = cities.filter((x) => x.country === c.slug || c.majorCities.includes(x.slug));
  const attractionList = attractions.filter((a) => a.country === c.slug);
  const itin = itineraries.find((i) => i.destinationHref.includes(c.slug));
  const rival = countries.find((x) => x.slug !== c.slug && x.region === c.region) || countries.find((x) => x.slug !== c.slug);
  const pieces: { title: string; intent: string; href?: string; status: string }[] = [
    { title: `Complete ${c.name} Travel Guide`, intent: COUNTRY_SERIES_INTENTS[0].intent, href: `/destinations/countries/${c.slug}`, status: "Published as destination guide" },
    { title: `Best Places to Visit in ${c.name}`, intent: COUNTRY_SERIES_INTENTS[1].intent, href: `/destinations/countries/${c.slug}`, status: "Covered in country guide" },
    { title: `Best Cities in ${c.name}`, intent: COUNTRY_SERIES_INTENTS[2].intent, href: cityList[0] ? `/destinations/cities/${cityList[0].slug}` : "/destinations#cities", status: cityList.length ? "City guides published" : "Editorial plan" },
    { title: `${c.name} Travel Cost Guide`, intent: COUNTRY_SERIES_INTENTS[3].intent, href: "/travel-tools/travel-budget-calculator", status: "Budget tool live, article planned" },
    { title: `Best Time to Visit ${c.name}`, intent: COUNTRY_SERIES_INTENTS[4].intent, href: "/when-to-visit/best-time-by-country", status: "Seasonal guidance live" },
    { title: `${c.name} 7-Day Itinerary`, intent: COUNTRY_SERIES_INTENTS[5].intent, href: itin ? `/itineraries/${itin.slug}` : "/travel-tools/itinerary-builder", status: itin ? "Itinerary published" : "Builder live, article planned" },
    { title: `${c.name} Food Guide`, intent: COUNTRY_SERIES_INTENTS[6].intent, href: "/food-and-culture/local-food", status: "Food hub live, article planned" },
    { title: `${c.name} Travel Tips`, intent: COUNTRY_SERIES_INTENTS[7].intent, href: "/travel-guides/travel-tips", status: "Guides live, article planned" },
    { title: `Best Beaches and Nature in ${c.name}`, intent: COUNTRY_SERIES_INTENTS[8].intent, href: "/things-to-do/beaches", status: "Editorial plan" },
    { title: rival ? `${c.name} vs ${rival.name} for Holidays` : `${c.name} versus rival destinations`, intent: COUNTRY_SERIES_INTENTS[9].intent, href: "/blog/travel-research-comparisons/travel-comparisons", status: "Editorial plan" },
  ];
  return (
    <>
      <PageHero eyebrow="Country editorial cluster" title={`${c.name} Series`} copy={c.tagline} gradient={c.gradient} imageKey={c.slug} />
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "Country series", href: "/blog" }, { label: c.name }]} />
      <section className="wrap py-10">
        <div className="prose-t max-w-3xl">
          <p className="text-lg">
            A dedicated ten-piece editorial cluster for {c.name}, genuinely country-specific and linked to the
            destination guide, city guides and attractions. Published coverage links directly; pieces still in
            research are labelled editorial plan with their search intent.
          </p>
          <p>Best time in brief: {c.bestTime}. Capital: {c.capital}. {c.budgetNote}</p>
        </div>
        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {pieces.map((p, i) => (
            <li key={p.title} className="card p-6">
              <p className="eyebrow">Piece {i + 1} | {p.intent}</p>
              <h2 className="font-display mt-2 text-xl font-bold">
                {p.href ? <Link href={p.href} className="hover:text-[var(--teal-dark)]">{p.title}</Link> : p.title}
              </h2>
              <p className="mt-2 text-sm font-semibold text-[var(--teal-dark)]">{p.status}</p>
            </li>
          ))}
        </ol>
        {cityList.length > 0 && (
          <section className="mt-14">
            <SectionHead eyebrow="Cities in this cluster" title={`Cities in ${c.name}`} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cityList.map((x) => (
                <DestCard key={x.slug} href={`/destinations/cities/${x.slug}`} name={x.name} place={x.countryName}
                  tagline={x.tagline} gradient={x.gradient} meta={`Ideal stay: ${x.idealDays}`} />
              ))}
            </div>
          </section>
        )}
        {attractionList.length > 0 && (
          <section className="mt-14">
            <SectionHead eyebrow="Attractions" title={`Top attractions in ${c.name}`} href="/things-to-do" linkLabel="Things to do" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {attractionList.map((a) => (
                <DestCard key={a.slug} href={`/things-to-do/attractions/${a.slug}`} name={a.name} place={a.cityName}
                  tagline={a.tagline} gradient={a.gradient} meta={a.category} />
              ))}
            </div>
          </section>
        )}
        <section className="mt-14 pb-8">
          <SectionHead eyebrow="More country series" title="Other clusters" />
          <ChipRow items={countries.filter((x) => x.slug !== c.slug).map((x) => ({ label: `${x.name} series`, href: `/blog/country/${x.slug}` }))} />
        </section>
      </section>
    </>
  );
}
