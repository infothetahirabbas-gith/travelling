import type { Metadata } from "next";
import { inspiration } from "@/data/taxonomy";
import { HubIndex } from "@/components/templates";
export const metadata: Metadata = { title: "Travel Inspiration", description: "Hidden gems, bucket list journeys and scenic places, selected editorially with clear criteria.", alternates: { canonical: "/inspiration" } };
export default function Page() {
  return <HubIndex eyebrow="Travelling" title="Travel Inspiration" copy="Hidden gems, bucket list journeys and scenic places, selected editorially with clear criteria." base="/inspiration" hubs={inspiration} />;
}
