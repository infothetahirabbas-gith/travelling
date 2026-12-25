import type { Metadata } from "next";
import { visaTopics } from "@/data/taxonomy";
import { HubIndex } from "@/components/templates";
import { VisaChecker } from "@/components/tools-client";
export const metadata: Metadata = { title: "Visa and Travel Requirements", description: "Visa guides, passport guidance and entry requirements, accuracy first. Verify your personal requirements with official sources.", alternates: { canonical: "/visa-travel-requirements" } };
export default function Page() {
  return <HubIndex eyebrow="High trust" title="Visa and Travel Requirements"
    copy="Accuracy first. We explain the process and point you to official sources, and we never invent rules, fees or approval outcomes."
    base="/visa-travel-requirements" hubs={visaTopics}
    extra={<div className="mt-10"><VisaChecker /></div>} />;
}
