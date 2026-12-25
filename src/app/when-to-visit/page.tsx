import type { Metadata } from "next";
import { whenToVisit } from "@/data/taxonomy";
import { HubIndex } from "@/components/templates";
export const metadata: Metadata = { title: "When to Visit", description: "Seasonal patterns and typical conditions to time your trip well. Historical patterns, never presented as a live forecast.", alternates: { canonical: "/when-to-visit" } };
export default function Page() {
  return <HubIndex eyebrow="Travelling" title="When to Visit" copy="Seasonal patterns and typical conditions to time your trip well. Historical patterns, never presented as a live forecast." base="/when-to-visit" hubs={whenToVisit} />;
}
