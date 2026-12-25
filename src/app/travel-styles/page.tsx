import type { Metadata } from "next";
import { travelStyles } from "@/data/taxonomy";
import { HubIndex } from "@/components/templates";
export const metadata: Metadata = { title: "Travel Styles", description: "Ways to travel, from luxury escapes to slow journeys. Find the style that fits you, then the destinations that suit it.", alternates: { canonical: "/travel-styles" } };
export default function Page() {
  return <HubIndex eyebrow="Travelling" title="Travel Styles" copy="Ways to travel, from luxury escapes to slow journeys. Find the style that fits you, then the destinations that suit it." base="/travel-styles" hubs={travelStyles} />;
}
