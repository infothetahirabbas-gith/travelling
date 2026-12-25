import type { Metadata } from "next";
import Link from "next/link";
import { itineraries } from "@/data/itineraries";
import { PageHero, Breadcrumbs, DestCard, SectionHead, ChipRow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Travel Itineraries: Day by Day Trip Plans",
  description: "Ready-made itineraries from 3 to 14 days with morning, afternoon and evening plans, transport notes and food ideas, plus a free itinerary builder.",
  alternates: { canonical: "/itineraries" },
};

export default function Page() {
  const durations = Array.from(new Set(itineraries.map((i) => i.durationDays))).sort((a, b) => a - b);
  return (
    <>
      <PageHero eyebrow="Itineraries" title="Day by day trip plans"
        copy="Structured itineraries you can follow or adapt, with transport between stops, food ideas and honest budget guidance." />
      <Breadcrumbs items={[{ label: "Itineraries" }]} />
      <section className="wrap py-10">
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="font-semibold">Browse by length:</span>
          {durations.map((d) => <a key={d} href={`#days-${d}`} className="chip">{d}-day trips</a>)}
          <Link href="/travel-tools/itinerary-builder" className="chip">Build your own</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {itineraries.map((i) => (
            <div key={i.slug} id={`days-${i.durationDays}`} className="scroll-mt-28">
              <DestCard href={`/itineraries/${i.slug}`} name={i.title} place={`${i.durationDays} days | ${i.travellerType}`}
                tagline={i.overview} gradient={i.gradient} meta={`Destination: ${i.destination}`} />
            </div>
          ))}
        </div>
        <section className="mt-14 rounded-3xl bg-[var(--ink)] p-8 text-white md:p-10">
          <h2 className="font-display text-3xl font-bold">Prefer to build your own?</h2>
          <p className="mt-3 max-w-2xl text-white/80">Add destinations and attractions, set days and notes, reorder stops, see the route distance, then copy or print your plan. It saves in your browser automatically.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/travel-tools/itinerary-builder" className="btn btn-amber">Open itinerary builder</Link>
            <Link href="/travel-tools/trip-planner" className="btn btn-ghost">Trip planner</Link>
          </div>
        </section>
        <div className="mt-12">
          <SectionHead eyebrow="More planning" title="Pair an itinerary with" />
          <ChipRow items={[
            { label: "Budget calculator", href: "/travel-tools/travel-budget-calculator" },
            { label: "Packing checklist", href: "/travel-tools/packing-checklist" },
            { label: "When to visit", href: "/when-to-visit" },
            { label: "Travel styles", href: "/travel-styles" },
            { label: "Visa and entry", href: "/visa-travel-requirements" },
          ]} />
        </div>
      </section>
    </>
  );
}
