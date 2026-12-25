import type { Metadata } from "next";
import Link from "next/link";
import { TOOLS } from "@/data/tools";
import { PageHero, Breadcrumbs, Photo } from "@/components/ui";

export const metadata: Metadata = {
  title: "Travel Tools: Trip Planner, Budget Calculator and More",
  description: "Free working travel tools: itinerary builder, budget calculator, packing checklist, currency and time zone converters, distance and seasonal finders.",
  alternates: { canonical: "/travel-tools" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Travel tools" title="Plan smarter with working tools"
        copy="Every tool here really works in your browser. Estimates show their assumptions, live data shows its source and date, and nothing is faked." imageKey="tools" />
      <Breadcrumbs items={[{ label: "Travel Tools" }]} />
      <section className="wrap py-10 pb-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t, i) => (
            <Link key={t.slug} href={`/travel-tools/${t.slug}`} className="card group io block">
              <Photo imageKey={t.slug} alt={`${t.title} travel photography`} className="h-36" width={640} />
              <div className="p-6">
                <p className="eyebrow">Tool {i + 1}</p>
                <h2 className="font-display mt-2 text-2xl font-bold group-hover:text-[var(--teal-dark)]">{t.title}</h2>
                <p className="mt-2 leading-relaxed text-[var(--muted)]">{t.summary}</p>
                <p className="mt-4 font-semibold text-[var(--teal-dark)]">Open tool <span aria-hidden="true">-&gt;</span></p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
