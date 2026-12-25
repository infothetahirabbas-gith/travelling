import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LEGAL_PAGES } from "@/data/legal";
import { PageHero, Breadcrumbs, ChipRow } from "@/components/ui";
import { ContactForm } from "@/components/client";

export function generateStaticParams() { return LEGAL_PAGES.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = LEGAL_PAGES.find((p) => p.slug === slug);
  if (!page) return {};
  return { title: page.title, description: page.summary, alternates: { canonical: `/${page.slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = LEGAL_PAGES.find((p) => p.slug === slug);
  if (!page) notFound();
  return (
    <>
      <PageHero eyebrow="Travelling" title={page.title} copy={page.summary} />
      <Breadcrumbs items={[{ label: page.title }]} />
      <article className="wrap max-w-3xl py-10 pb-16">
        {page.sections.map((s) => (
          <section key={s.heading} className="mt-8 first:mt-0">
            <h2 className="font-display text-3xl font-bold">{s.heading}</h2>
            <div className="prose-t mt-4">{s.body.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
          </section>
        ))}
        {page.slug === "contact" && <div className="mt-8"><ContactForm /></div>}
        <div className="mt-12">
          <h2 className="font-display mb-3 text-xl font-bold">Company and legal</h2>
          <ChipRow items={LEGAL_PAGES.filter((p) => p.slug !== page.slug).map((p) => ({ label: p.title, href: `/${p.slug}` }))} />
        </div>
      </article>
    </>
  );
}
