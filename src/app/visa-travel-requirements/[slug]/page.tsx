import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { visaTopics } from "@/data/taxonomy";
import { HubDetail } from "@/components/templates";
import { VisaChecker } from "@/components/tools-client";
export function generateStaticParams() { return visaTopics.map((h) => ({ slug: h.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const hub = visaTopics.find((h) => h.slug === slug);
  if (!hub) return {};
  return { title: hub.title, description: hub.tagline, alternates: { canonical: `/visa-travel-requirements/${hub.slug}` } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = visaTopics.find((h) => h.slug === slug);
  if (!hub) notFound();
  return (
    <HubDetail hub={hub} base="/visa-travel-requirements" parentLabel="Visa and Travel Requirements" parentHref="/visa-travel-requirements">
      <div className="mt-10"><VisaChecker /></div>
    </HubDetail>
  );
}
