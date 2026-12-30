import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EDITORIAL_HUBS, EDITORIAL_SUBS, NICHES, ARTICLE_PLACEMENT, articleHref } from "@/data/editorial";
import { blogPosts } from "@/data/articles";
import { PageHero, Breadcrumbs, SectionHead, ChipRow, Photo } from "@/components/ui";

export function generateStaticParams() { return EDITORIAL_HUBS.map((h) => ({ slug: h.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const hub = EDITORIAL_HUBS.find((h) => h.slug === slug);
  if (!hub) return {};
  return { title: `${hub.title} | Travelling Editorial`, description: hub.summary, alternates: { canonical: `/blog/${hub.slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = EDITORIAL_HUBS.find((h) => h.slug === slug);
  if (!hub) notFound();
  const subs = EDITORIAL_SUBS.filter((s) => s.hub === hub.slug);
  const niches = NICHES.filter((n) => n.hub === hub.slug);
  const articles = blogPosts.filter((g) => ARTICLE_PLACEMENT[g.slug]?.hub === hub.slug);
  return (
    <>
      <PageHero eyebrow={`Editorial hub | ${hub.division}`} title={hub.title} copy={hub.summary} imageKey={hub.slug} />
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: hub.title }]} />
      <section className="wrap py-10 pb-16">
        <SectionHead eyebrow="Subcategories" title={`Inside ${hub.title}`}
          copy="Each subcategory carries its own editorial angle, clusters and published articles. Planned pieces are labelled, never presented as published." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {subs.map((s) => {
            const count = blogPosts.filter((g) => ARTICLE_PLACEMENT[g.slug]?.sub === s.slug).length;
            return (
              <Link key={s.slug} href={`/blog/${hub.slug}/${s.slug}`} className="card group io block">
                <Photo imageKey={s.slug} alt={`${s.title} travel photography`} className="h-36" width={640} />
                <div className="p-6">
                <h2 className="font-display text-xl font-bold">{s.title}</h2>
                <p className="mt-2 capitalize leading-relaxed text-[var(--muted)]">{s.angle}.</p>
                <p className="mt-3 text-xs font-semibold text-[var(--teal-dark)]">
                  {count ? `${count} published article${count > 1 ? "s" : ""}` : "Editorial plan in progress"}
                </p>
                </div>
              </Link>
            );
          })}
        </div>
        {articles.length > 0 && (
          <section className="mt-14">
            <SectionHead eyebrow="Published" title="Articles in this hub" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((g) => (
                <Link key={g.slug} href={articleHref(g.slug)} className="card group io block">
                  <Photo imageKey={g.imageKey || g.category} alt={`${g.title} travel photography`} className="h-40" />
                  <div className="p-6">
                  <h3 className="font-display text-xl font-bold">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{g.excerpt}</p>
                  <p className="mt-3 text-xs font-semibold text-[var(--teal-dark)]">
                    Series: {ARTICLE_PLACEMENT[g.slug].series} | {g.readingMinutes} minute read
                  </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
        <section className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Niches in this hub</h2>
            <div className="mt-3"><ChipRow items={niches.map((n) => ({ label: n.priority ? `${n.priority}. ${n.title}` : n.title, href: `/blog/${hub.slug}` }))} /></div>
            <p className="mt-4 text-sm text-[var(--muted)]">Monetization paths for these niches (affiliate, advertising, partnerships) activate only with real providers connected and are always labelled.</p>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Connected planning</h2>
            <div className="mt-3"><ChipRow items={[
              { label: "Destinations", href: "/destinations" },
              { label: "Itinerary builder", href: "/travel-tools/itinerary-builder" },
              { label: "Budget calculator", href: "/travel-tools/travel-budget-calculator" },
              { label: "Travel guides", href: "/travel-guides" },
              { label: "All editorial hubs", href: "/blog" },
            ]} /></div>
          </div>
        </section>
      </section>
    </>
  );
}
