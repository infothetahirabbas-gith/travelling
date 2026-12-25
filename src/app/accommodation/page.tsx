import type { Metadata } from "next";
import { accommodationTypes } from "@/data/taxonomy";
import { HubIndex } from "@/components/templates";
export const metadata: Metadata = { title: "Accommodation", description: "Where to stay, explained honestly by type and area. No invented prices or ratings, and no booking claims without a real provider.", alternates: { canonical: "/accommodation" } };
export default function Page() {
  return <HubIndex eyebrow="Travelling" title="Accommodation" copy="Where to stay, explained honestly by type and area. No invented prices or ratings, and no booking claims without a real provider." base="/accommodation" hubs={accommodationTypes} />;
}
