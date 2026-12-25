import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { guideCategories } from "@/data/taxonomy";
import { guides } from "@/data/articles";
import { HubDetail, ArticlePage } from "@/components/templates";
export function generateStaticParams() {
  return [...guideCategories.map((h) => ({ slug: h.slug })), ...guides.map((g) => ({ slug: g.slug }))];
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = guides.find((g) => g.slug === slug);
  if (article) return { title: article.title, description: article.excerpt, alternates: { canonical: `/travel-guides/${slug}` } };
  const hub = guideCategories.find((h) => h.slug === slug);
  if (hub) return { title: hub.title, description: hub.tagline, alternates: { canonical: `/travel-guides/${slug}` } };
  return {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = guides.find((g) => g.slug === slug);
  if (article) return <ArticlePage article={article} base="/travel-guides" parentLabel="Travel Guides" parentHref="/travel-guides"
    related={guides.filter((g) => g.slug !== slug).slice(0, 3)} />;
  const hub = guideCategories.find((h) => h.slug === slug);
  if (!hub) notFound();
  return <HubDetail hub={hub} base="/travel-guides" parentLabel="Travel Guides" parentHref="/travel-guides" />;
}
