import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { whenToVisit } from "@/data/taxonomy";
import { HubDetail } from "@/components/templates";
export function generateStaticParams() { return whenToVisit.map((h) => ({ slug: h.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const hub = whenToVisit.find((h) => h.slug === slug);
  if (!hub) return {};
  return { title: hub.title, description: hub.tagline, alternates: { canonical: `/when-to-visit/${hub.slug}` } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = whenToVisit.find((h) => h.slug === slug);
  if (!hub) notFound();
  return <HubDetail hub={hub} base="/when-to-visit" parentLabel="When to Visit" parentHref="/when-to-visit" />;
}
