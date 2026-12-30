import type { Metadata } from "next";
import Link from "next/link";
import { EDITORIAL_HUBS, EDITORIAL_SUBS, NICHES, DIVISIONS, SERIES, articleHref } from "@/data/editorial";
import { blogPosts } from "@/data/articles";
import { countries } from "@/data/destinations";
import { PageHero, Breadcrumbs, SectionHead, ChipRow, Photo } from "@/components/ui";

export const metadata: Metadata = {
  title: "Travel Knowledge and Discovery: Editorial Hubs",
  description: "12 editorial hubs and 52 subcategories covering destinations, travel styles, planning, visa, food, nature, aviation, research and stories. World Discovery, Travel Intelligence, Extraordinary Experiences.",
  alternates: { canonical: "/blog" },
};

export default function Page() {
  const priority = NICHES.filter((n) => n.priority > 0).sort((a, b) => a.priority - b.priority);
  return (
    <>
      <PageHero eyebrow="Global Travel Knowledge and Discovery Platform" title="The Travelling Editorial"
        copy="World Discovery + Travel Intelligence + Extraordinary Experiences. Twelve editorial hubs, fifty-two subcategories, country clusters and special series, separate from destination pages and tools." imageKey="editorial" />
      <Breadcrumbs items={[{ label: "Blog" }]} />
      <section className="wrap py-10">
        <div className="mb-10 flex flex-wrap gap-2">
          <span className="font-semibold">Special series:</span>
          {SERIES.map((s) => <span key={s} className="chip">{s}</span>)}
        </div>
        {DIVISIONS.map((division, di) => (
          <section key={division.name} className="mb-14">
            <SectionHead eyebrow={`Division 0${di + 1}`} title={division.name} copy={division.summary} />
            <div className="grid gap-5 md:grid-cols-2">
              {EDITORIAL_HUBS.filter((h) => h.division === division.name).map((hub) => {
                const subs = EDITORIAL_SUBS.filter((s) => s.hub === hub.slug);
                return (
                  <article key={hub.slug} className="card group io">
                    <Photo imageKey={hub.slug} alt={`${hub.title} travel photography`} className="h-44" />
                    <div className="p-6">
                    <h3 className="font-display text-2xl font-bold">
                      <Link href={`/blog/${hub.slug}`} className="hover:text-[var(--teal-dark)]">{hub.title}</Link>
                    </h3>
                    <p className="mt-2 leading-relaxed text-[var(--muted)]">{hub.summary}</p>
                    <div className="mt-4">
                      <ChipRow items={subs.map((s) => ({ label: s.title, href: `/blog/${hub.slug}/${s.slug}` }))} />
                    </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
        <section className="mb-14">
          <SectionHead eyebrow="Priority niches" title="Top 10 strategic niches"
            copy="Editorial priorities for growth, presented as strategy, not as verified search volume or revenue rankings. All 30 niches map into the hubs above." />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {priority.map((n) => (
              <li key={n.slug}>
                <Link href={`/blog/${n.hub}`} className="card group io block h-full">
                  <Photo imageKey={n.slug} alt={`${n.title} travel photography`} className="h-24" width={640} />
                  <div className="p-5">
                  <p className="font-display text-3xl font-bold text-[var(--amber)]">{n.priority}</p>
                  <h3 className="mt-1 font-bold">{n.title}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">{n.division}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-6">
            <ChipRow items={NICHES.filter((n) => !n.priority).map((n) => ({ label: n.title, href: `/blog/${n.hub}` }))} />
          </div>
        </section>
        <section className="mb-14">
          <SectionHead eyebrow="Country editorial clusters" title="Country series"
            copy="A dedicated ten-piece editorial cluster per country, linked to destination guides. Published pieces link out; planned pieces are labelled as editorial plan." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {countries.map((c) => (
              <Link key={c.slug} href={`/blog/country/${c.slug}`} className="card group io block">
                <Photo imageKey={c.slug} alt={`${c.name} travel photography`} className="h-32" width={640} />
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold group-hover:text-[var(--teal-dark)]">{c.name} series</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-[var(--muted)]">{c.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="pb-8">
          <SectionHead eyebrow="Latest articles" title="Recently published" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...blogPosts].reverse().map((g) => (
              <Link key={g.slug} href={articleHref(g.slug)} className="card group io block">
                <Photo imageKey={g.imageKey || g.category} alt={`${g.title} travel photography`} className="h-44" />
                <div className="p-6">
                  <p className="eyebrow">{g.category.replace(/-/g, " ")}</p>
                  <h3 className="font-display mt-1 text-xl font-bold group-hover:text-[var(--teal-dark)]">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{g.excerpt}</p>
                  <p className="mt-3 text-xs font-semibold text-[var(--teal-dark)]">Travelling Editorial Team | {g.readingMinutes} minute read, {g.published}</p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-[var(--muted)]">
            Launch milestone: 60 articles (5 per hub). Currently published editorial articles: {blogPosts.length},
            plus practical guides in <Link className="font-semibold text-[var(--teal-dark)] underline" href="/travel-guides">Travel Guides</Link>.
            Expansion roadmap: 150 to 200, then 500+.
          </p>
        </section>
      </section>
    </>
  );
}
