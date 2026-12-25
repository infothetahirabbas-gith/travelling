import type { Metadata } from "next";
import Link from "next/link";
import { guideCategories } from "@/data/taxonomy";
import { guides } from "@/data/articles";
import { HubIndex } from "@/components/templates";
import { SectionHead } from "@/components/ui";
export const metadata: Metadata = { title: "Travel Guides", description: "Practical travel guides: planning, packing, safety, budget, insurance, technology and first-time travel.", alternates: { canonical: "/travel-guides" } };
export default function Page() {
  return <HubIndex eyebrow="Plan with confidence" title="Travel Guides"
    copy="Practical, step by step guidance for every stage of a journey, from first idea to coming home."
    base="/travel-guides" hubs={guideCategories}
    extra={(
      <section className="mt-14">
        <SectionHead eyebrow="Latest guides" title="Read the full guides" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/travel-guides/${g.slug}`} className="card block p-6">
              <h3 className="font-display text-xl font-bold">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{g.excerpt}</p>
              <p className="mt-3 text-xs font-semibold text-[var(--teal-dark)]">{g.readingMinutes} minute read, updated {g.updated}</p>
            </Link>
          ))}
        </div>
      </section>
    )} />;
}
