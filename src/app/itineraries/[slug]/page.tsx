import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { itineraries } from "@/data/itineraries";
import { Breadcrumbs, PageHero, DestCard, ListBlock, ChipRow, SectionHead } from "@/components/ui";
import { SaveButton } from "@/components/client";

export function generateStaticParams() { return itineraries.map((i) => ({ slug: i.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const i = itineraries.find((x) => x.slug === slug);
  if (!i) return {};
  return { title: i.title, description: i.overview, alternates: { canonical: `/itineraries/${i.slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = itineraries.find((x) => x.slug === slug);
  if (!i) notFound();
  const related = itineraries.filter((x) => x.slug !== i.slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={`Itinerary | ${i.durationDays} days | ${i.travellerType}`} title={i.title} copy={i.overview} gradient={i.gradient} imageKey={i.slug} />
      <Breadcrumbs items={[{ label: "Itineraries", href: "/itineraries" }, { label: i.title }]} />
      <div className="wrap flex flex-wrap items-center gap-3 pt-4">
        <SaveButton href={`/itineraries/${i.slug}`} title={i.title} />
        <span className="text-sm text-[var(--muted)]">Save this itinerary</span>
        <Link href={i.destinationHref} className="chip">Destination guide: {i.destination}</Link>
        <Link href="/travel-tools/itinerary-builder" className="chip">Customise in the builder</Link>
      </div>
      <section className="wrap grid gap-12 py-10 lg:grid-cols-[1fr_340px]">
        <div>
          <h2 className="font-display mb-6 text-3xl font-bold">Day by day plan</h2>
          <ol className="space-y-5">
            {i.days.map((d, idx) => (
              <li key={idx} className="card p-6">
                <p className="eyebrow">Day {idx + 1}</p>
                <h3 className="font-display mt-1 text-2xl font-bold">{d.title}</h3>
                <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div><dt className="font-bold text-[var(--teal-dark)]">Morning</dt><dd className="mt-1 leading-relaxed text-[var(--muted)]">{d.morning}</dd></div>
                  <div><dt className="font-bold text-[var(--teal-dark)]">Afternoon</dt><dd className="mt-1 leading-relaxed text-[var(--muted)]">{d.afternoon}</dd></div>
                  <div><dt className="font-bold text-[var(--teal-dark)]">Evening</dt><dd className="mt-1 leading-relaxed text-[var(--muted)]">{d.evening}</dd></div>
                </dl>
                <p className="mt-4 text-sm"><strong>Getting around:</strong> <span className="text-[var(--muted)]">{d.transport}</span></p>
                <p className="mt-1 text-sm"><strong>Food idea:</strong> <span className="text-[var(--muted)]">{d.food}</span></p>
              </li>
            ))}
          </ol>
        </div>
        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Budget guidance</h2>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">{i.budgetNote}</p>
            <Link href="/travel-tools/travel-budget-calculator" className="btn btn-primary mt-4 w-full justify-center !py-2.5 text-sm">Estimate your budget</Link>
          </div>
          <div className="card p-6"><ListBlock title="Where to stay" items={i.staySuggestions} /></div>
          <div className="card p-6"><ListBlock title="Tips" items={i.tips} /></div>
          <div className="card p-6"><ListBlock title="Alternatives" items={i.alternatives} /></div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Before you book</h2>
            <div className="mt-3"><ChipRow items={[
              { label: "Visa and entry", href: "/visa-travel-requirements" },
              { label: "Packing checklist", href: "/travel-tools/packing-checklist" },
              { label: "When to visit", href: "/when-to-visit" },
              { label: "Readiness checklist", href: "/travel-tools/travel-readiness-checklist" },
            ]} /></div>
            <p className="mt-3 text-sm text-[var(--muted)]">Confirm opening hours, tickets and entry rules with official sources. This page is printable from your browser.</p>
          </div>
        </aside>
      </section>
      <section className="wrap pb-14">
        <SectionHead eyebrow="Related itineraries" title="More trip plans" href="/itineraries" linkLabel="All itineraries" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((x) => (
            <DestCard key={x.slug} href={`/itineraries/${x.slug}`} name={x.title} place={`${x.durationDays} days`}
              tagline={x.overview} gradient={x.gradient} />
          ))}
        </div>
      </section>
    </>
  );
}
