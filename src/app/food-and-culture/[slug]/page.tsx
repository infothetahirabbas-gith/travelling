import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { foodCulture } from "@/data/taxonomy";
import { HubDetail } from "@/components/templates";
export function generateStaticParams() { return foodCulture.map((h) => ({ slug: h.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const hub = foodCulture.find((h) => h.slug === slug);
  if (!hub) return {};
  return { title: hub.title, description: hub.tagline, alternates: { canonical: `/food-and-culture/${hub.slug}` } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = foodCulture.find((h) => h.slug === slug);
  if (!hub) notFound();
  return <HubDetail hub={hub} base="/food-and-culture" parentLabel="Food and Culture" parentHref="/food-and-culture" />;
}
