import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EDITORIAL_HUBS, EDITORIAL_SUBS, ARTICLE_PLACEMENT, SERIES, articleHref } from "@/data/editorial";
import { blogPosts } from "@/data/articles";
import { countries, cities } from "@/data/destinations";
import { PageHero, Breadcrumbs, SectionHead, ChipRow, DestCard, FaqBlock, Photo } from "@/components/ui";

export function generateStaticParams() {
  return EDITORIAL_SUBS.map((s) => ({ slug: s.hub, sub: s.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string; sub: string }> }): Promise<Metadata> {
  const { sub } = await params;
  const s = EDITORIAL_SUBS.find((x) => x.slug === sub);
  if (!s) return {};
  return {
    title: `${s.title} | Travelling Editorial`,
    description: `Travelling editorial coverage of ${s.angle}, with published articles, country clusters and planning links.`,
    alternates: { canonical: `/blog/${s.hub}/${s.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string; sub: string }> }) {
  const { slug, sub } = await params;
  const hub = EDITORIAL_HUBS.find((h) => h.slug === slug);
  const s = EDITORIAL_SUBS.find((x) => x.slug === sub && x.hub === slug);
  if (!hub || !s) notFound();
  const articles = blogPosts.filter((g) => ARTICLE_PLACEMENT[g.slug]?.sub === s.slug);
  const siblings = EDITORIAL_SUBS.filter((x) => x.hub === hub.slug && x.slug !== s.slug);
  const seed = s.slug.length % Math.max(1, cities.length - 3);
  const featured = cities.slice(seed, seed + 3);
  const ideas = [
    `The complete beginner guide to ${s.title.toLowerCase()}`,
    `${s.title}: mistakes travellers make and how to avoid them`,
    `Best destinations for ${s.title.toLowerCase()}, by season`,
    `${s.title} on a budget: where the money actually goes`,
    `Country cluster: ${s.title.toLowerCase()} in Italy, Japan and France compared`,
  ];
  return (
    <>
      <PageHero eyebrow={`${hub.title} | ${hub.division}`} title={s.title}
        copy={`Editorial coverage of ${s.angle}, connected to destination guides, tools and country clusters.`} imageKey={s.slug} />
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: hub.title, href: `/blog/${hub.slug}` }, { label: s.title }]} />
      <section className="wrap py-10">
        <div className="prose-t max-w-3xl">
          <p className="text-lg">
            {s.title} sits inside our {hub.title} hub, part of the {hub.division} division. Coverage focuses on {s.angle},
            written to one clear search intent per article, with internal links to destination pages and related reading.
          </p>
          <p>
            Statistics appear only when sourced with dates and definitions. Personal experiences are genuine first-hand
            accounts only. Where a piece is still in the editorial plan, it is labelled as planned below and never
            presented as published.
          </p>
        </div>
        {articles.length > 0 ? (
          <section className="mt-12">
            <SectionHead eyebrow="Published articles" title={`Latest in ${s.title}`} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((g) => (
                <Link key={g.slug} href={articleHref(g.slug)} className="card group io block">
                  <Photo imageKey={g.imageKey || g.category} alt={`${g.title} travel photography`} className="h-40" />
                  <div className="p-6">
                  <h2 className="font-display text-xl font-bold group-hover:text-[var(--teal-dark)]">{g.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{g.excerpt}</p>
                  <p className="mt-3 text-xs font-semibold text-[var(--teal-dark)]">
                    Series: {ARTICLE_PLACEMENT[g.slug].series} | {g.readingMinutes} minute read, updated {g.updated}
                  </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : (
          <section className="mt-12 rounded-3xl bg-white p-7">
            <h2 className="font-display text-2xl font-bold">Editorial plan for {s.title}</h2>
            <p className="mt-2 text-[var(--muted)]">
              First articles in this subcategory are in research and fact-check. Until they publish, use the connected
              destination guides and tools below, which are live now.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {ideas.map((i) => <li key={i}>{i} <span className="text-xs font-bold uppercase tracking-widest text-[var(--amber)]">Planned</span></li>)}
            </ul>
          </section>
        )}
        <section className="mt-14">
          <SectionHead eyebrow="Connected destinations" title="Start with a place" href="/destinations" linkLabel="All destinations" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (
              <DestCard key={c.slug} href={`/destinations/cities/${c.slug}`} name={c.name} place={c.countryName}
                tagline={c.tagline} gradient={c.gradient} meta={`Best: ${c.bestTime}`} />
            ))}
          </div>
        </section>
        <section className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Country clusters</h2>
            <div className="mt-3"><ChipRow items={countries.slice(0, 8).map((c) => ({ label: `${c.name} series`, href: `/blog/country/${c.slug}` }))} /></div>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">More in {hub.title}</h2>
            <div className="mt-3"><ChipRow items={siblings.map((x) => ({ label: x.title, href: `/blog/${hub.slug}/${x.slug}` }))} /></div>
            <p className="mt-4 text-sm text-[var(--muted)]">Series running across the editorial: {SERIES.slice(0, 5).join(", ")} and more.</p>
          </div>
        </section>
      </section>
      <FaqBlock faqs={[
        { q: `How is ${s.title} content verified?`, a: "Through our editorial workflow: research, draft, fact check against official and reputable sources, editorial and SEO review, then publication with author and update dates." },
        { q: "Are rankings and statistics invented?", a: "No. Rankings state their methodology and statistics are published only with sources, dates and definitions." },
      ]} title={`${s.title} FAQs`} />
    </>
  );
}
