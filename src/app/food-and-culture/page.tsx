import type { Metadata } from "next";
import { foodCulture } from "@/data/taxonomy";
import { HubIndex } from "@/components/templates";
export const metadata: Metadata = { title: "Food and Culture", description: "Local food, traditions, festivals and etiquette, connected to the countries and cities where you will experience them.", alternates: { canonical: "/food-and-culture" } };
export default function Page() {
  return <HubIndex eyebrow="Travelling" title="Food and Culture" copy="Local food, traditions, festivals and etiquette, connected to the countries and cities where you will experience them." base="/food-and-culture" hubs={foodCulture} />;
}
