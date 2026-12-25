import type { Metadata } from "next";
import { thingsToDo } from "@/data/taxonomy";
import { HubIndex } from "@/components/templates";
export const metadata: Metadata = { title: "Things to Do", description: "Attractions, nature, food, culture and entertainment. Plan what to see and do, wherever you land.", alternates: { canonical: "/things-to-do" } };
export default function Page() {
  return <HubIndex eyebrow="Travelling" title="Things to Do" copy="Attractions, nature, food, culture and entertainment. Plan what to see and do, wherever you land." base="/things-to-do" hubs={thingsToDo} />;
}
