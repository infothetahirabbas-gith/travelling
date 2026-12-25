export type ToolDef = { slug: string; title: string; summary: string; keywords: string; icon: string };
export const TOOLS: ToolDef[] = [
  { slug: "trip-planner", title: "Trip Planner", summary: "Plan a multi-stop trip with dates, notes and total days, saved in your browser.", keywords: "plan trip stops dates", icon: "map" },
  { slug: "itinerary-builder", title: "Itinerary Builder", summary: "Build a day by day itinerary from real destinations and attractions, reorder stops, print or export.", keywords: "itinerary builder day by day", icon: "list" },
  { slug: "travel-budget-calculator", title: "Travel Budget Calculator", summary: "Estimate a trip budget from your own daily figures for stay, food, transport and activities.", keywords: "budget cost estimate money", icon: "wallet" },
  { slug: "packing-checklist", title: "Packing Checklist", summary: "Interactive packing list by trip type and duration, add your own items, print or copy.", keywords: "packing list checklist luggage", icon: "bag" },
  { slug: "currency-converter", title: "Currency Converter", summary: "Convert currencies with a live reference rate from a free exchange API, with source and date shown.", keywords: "currency exchange rate convert money", icon: "coins" },
  { slug: "time-zone-converter", title: "Time Zone Converter", summary: "Convert a time between world cities using your device time zone database.", keywords: "time zone clock convert", icon: "clock" },
  { slug: "travel-distance-calculator", title: "Travel Distance Calculator", summary: "Great-circle distance between our destination cities from real coordinates.", keywords: "distance km miles between cities", icon: "ruler" },
  { slug: "flight-duration-estimator", title: "Flight Duration Estimator", summary: "Estimate flight time from distance with the assumptions shown, never presented as a schedule.", keywords: "flight duration hours estimate", icon: "plane" },
  { slug: "road-trip-planner", title: "Road Trip Planner", summary: "Chain stops together and total the straight-line distance and driving time estimate.", keywords: "road trip driving route stops", icon: "car" },
  { slug: "expense-splitter", title: "Expense Splitter", summary: "Split shared trip costs fairly between travellers, with who paid what.", keywords: "split expenses group share costs", icon: "split" },
  { slug: "destination-comparison", title: "Destination Comparison", summary: "Compare two destinations side by side: best months, styles, highlights and pace.", keywords: "compare destinations versus", icon: "compare" },
  { slug: "seasonal-destination-finder", title: "Seasonal Destination Finder", summary: "Find destinations in their best season for the month you want to travel.", keywords: "season month best time finder", icon: "sun" },
  { slug: "travel-readiness-checklist", title: "Travel Readiness Checklist", summary: "Documents, money, health and tech checks before departure, with progress tracking.", keywords: "documents readiness before you go checklist", icon: "check" },
  { slug: "cost-comparison", title: "Trip Cost Comparison", summary: "Compare two trip plans using your own figures, side by side.", keywords: "compare trip costs budget", icon: "scale" },
];
