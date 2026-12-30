export const SITE = {
  name: "Travelling",
  tagline: "Discover the world. Plan smarter. Travel better.",
  description:
    "Travelling is a global travel discovery, planning and destination intelligence platform. Explore countries, cities, attractions, travel styles, itineraries, guides and practical planning tools.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://travelling-phi-ten.vercel.app",
};
export const NAV = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Travel Styles", href: "/travel-styles" },
  { label: "Things to Do", href: "/things-to-do" },
  { label: "Accommodation", href: "/accommodation" },
  { label: "Travel Guides", href: "/travel-guides" },
  { label: "Itineraries", href: "/itineraries" },
  { label: "Travel Tools", href: "/travel-tools" },
];
export function titleCase(slug: string) {
  return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
export function haversineKm(a: [number, number], b: [number, number]) {
  const R = 6371, dLat = ((b[0] - a[0]) * Math.PI) / 180, dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const la1 = (a[0] * Math.PI) / 180, la2 = (b[0] * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
