import type { Metadata } from "next";
import { transportation } from "@/data/taxonomy";
import { HubIndex } from "@/components/templates";
export const metadata: Metadata = { title: "Transportation", description: "Flights, trains, buses, ferries and getting around, with practical guidance and no invented schedules or fares.", alternates: { canonical: "/transportation" } };
export default function Page() {
  return <HubIndex eyebrow="Travelling" title="Transportation" copy="Flights, trains, buses, ferries and getting around, with practical guidance and no invented schedules or fares." base="/transportation" hubs={transportation} />;
}
