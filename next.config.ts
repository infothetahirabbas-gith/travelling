import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/guides", destination: "/travel-guides", permanent: true },
      { source: "/guides/:slug", destination: "/travel-guides/:slug", permanent: true },
      { source: "/planner", destination: "/travel-tools/itinerary-builder", permanent: true },
      { source: "/tools", destination: "/travel-tools", permanent: true },
      { source: "/tools/:slug", destination: "/travel-tools/:slug", permanent: true },
      { source: "/travel-styles/digital-nomad-travel", destination: "/travel-styles/digital-nomad", permanent: true },
      { source: "/travel-styles/accessible-travel", destination: "/travel-styles/accessible", permanent: true },
      { source: "/blog/travel-news", destination: "/blog/travel-research-comparisons/travel-news-and-updates", permanent: true },
      { source: "/blog/destination-stories", destination: "/blog/travel-stories-inspiration/travel-stories-and-personal-experiences", permanent: true },
      { source: "/blog/travel-advice", destination: "/blog/travel-planning-guides/travel-tips-and-hacks", permanent: true },
      { source: "/blog/travel-comparisons", destination: "/blog/travel-research-comparisons/travel-comparisons", permanent: true },
      { source: "/blog/travel-inspiration", destination: "/blog/travel-stories-inspiration", permanent: true },
      { source: "/blog/trip-planning", destination: "/blog/travel-planning-guides", permanent: true },
      { source: "/blog/travel-experiences", destination: "/blog/travel-stories-inspiration/travel-stories-and-personal-experiences", permanent: true },
      { source: "/blog/seasonal-travel", destination: "/blog/seasonal-holiday-travel/seasonal-travel", permanent: true },
      { source: "/blog/travel-industry", destination: "/blog/travel-research-comparisons/travel-data-and-research", permanent: true },
      { source: "/blog/why-shoulder-season-is-the-smart-travellers-secret", destination: "/blog/seasonal-holiday-travel/seasonal-travel/why-shoulder-season-is-the-smart-travellers-secret", permanent: true },
      { source: "/blog/train-versus-plane-for-medium-distance-trips", destination: "/blog/travel-research-comparisons/travel-comparisons/train-versus-plane-for-medium-distance-trips", permanent: true },
      { source: "/blog/the-case-for-staying-in-one-place-longer", destination: "/blog/travel-styles-experiences/digital-nomad-lifestyle/the-case-for-staying-in-one-place-longer", permanent: true },
      { source: "/blog/what-to-book-ahead-and-what-to-leave-open", destination: "/blog/travel-planning-guides/travel-tips-and-hacks/what-to-book-ahead-and-what-to-leave-open", permanent: true },
      { source: "/blog/eating-well-in-a-new-city-without-a-reservation", destination: "/blog/food-culture-heritage/world-food-and-cuisine/eating-well-in-a-new-city-without-a-reservation", permanent: true },
      { source: "/blog/how-travel-technology-changed-the-first-day", destination: "/blog/travel-technology-aviation/travel-technology/how-travel-technology-changed-the-first-day", permanent: true },
      { source: "/visa", destination: "/visa-travel-requirements", permanent: true },
      { source: "/hotels", destination: "/accommodation/hotels", permanent: true },
    ];
  },
};
export default nextConfig;
