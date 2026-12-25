import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { transportation } from "@/data/taxonomy";
import { HubDetail } from "@/components/templates";
export function generateStaticParams() { return transportation.map((h) => ({ slug: h.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const hub = transportation.find((h) => h.slug === slug);
  if (!hub) return {};
  return { title: hub.title, description: hub.tagline, alternates: { canonical: `/transportation/${hub.slug}` } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = transportation.find((h) => h.slug === slug);
  if (!hub) notFound();
  return <HubDetail hub={hub} base="/transportation" parentLabel="Transportation" parentHref="/transportation" />;
}
