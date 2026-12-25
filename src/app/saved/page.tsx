import type { Metadata } from "next";
import { PageHero, Breadcrumbs } from "@/components/ui";
import { SavedList } from "@/components/tools-client";

export const metadata: Metadata = {
  title: "Saved Items",
  description: "Your saved destinations, itineraries and planning tools, stored in your browser.",
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Your trips" title="Saved items"
        copy="Destinations and pages you bookmarked, plus quick access to your itinerary and packing list. Registration is optional and always will be." />
      <Breadcrumbs items={[{ label: "Saved Items" }]} />
      <section className="wrap py-10 pb-16"><SavedList /></section>
    </>
  );
}
