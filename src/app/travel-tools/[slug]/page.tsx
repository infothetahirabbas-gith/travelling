import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TOOLS } from "@/data/tools";
import { PageHero, Breadcrumbs, ChipRow } from "@/components/ui";
import { ToolWidget } from "@/components/tools-client";

export function generateStaticParams() { return TOOLS.map((t) => ({ slug: t.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = TOOLS.find((x) => x.slug === slug);
  if (!t) return {};
  return { title: t.title, description: t.summary, alternates: { canonical: `/travel-tools/${t.slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = TOOLS.find((x) => x.slug === slug);
  if (!t) notFound();
  const others = TOOLS.filter((x) => x.slug !== slug).slice(0, 6);
  return (
    <>
      <PageHero eyebrow="Travel tool" title={t.title} copy={t.summary} imageKey={t.slug} />
      <Breadcrumbs items={[{ label: "Travel Tools", href: "/travel-tools" }, { label: t.title }]} />
      <section className="wrap py-10">
        <ToolWidget slug={slug} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">How this tool works</h2>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">
              Inputs are validated in your browser and results update instantly. Estimates always show their assumptions,
              live data always shows its source and date, and your entries stay on your device unless a tool clearly says otherwise.
            </p>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">More tools</h2>
            <div className="mt-3"><ChipRow items={others.map((o) => ({ label: o.title, href: `/travel-tools/${o.slug}` }))} /></div>
            <p className="mt-4"><Link href="/destinations" className="font-semibold text-[var(--teal-dark)] underline">Browse destinations</Link>
              <span className="text-[var(--muted)]"> or read the </span>
              <Link href="/travel-guides" className="font-semibold text-[var(--teal-dark)] underline">travel guides</Link>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
