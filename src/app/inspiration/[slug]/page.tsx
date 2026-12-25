import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { inspiration } from "@/data/taxonomy";
import { HubDetail } from "@/components/templates";
export function generateStaticParams() { return inspiration.map((h) => ({ slug: h.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const hub = inspiration.find((h) => h.slug === slug);
  if (!hub) return {};
  return { title: hub.title, description: hub.tagline, alternates: { canonical: `/inspiration/${hub.slug}` } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = inspiration.find((h) => h.slug === slug);
  if (!hub) notFound();
  return <HubDetail hub={hub} base="/inspiration" parentLabel="Travel Inspiration" parentHref="/inspiration" />;
}
