import type { Metadata } from "next";
import Link from "next/link";
import { countries, cities, attractions, regions, islands } from "@/data/destinations";
import {
  travelStyles, thingsToDo, accommodationTypes, transportation, guideCategories,
  visaTopics, foodCulture, whenToVisit, inspiration,
} from "@/data/taxonomy";
import { guides, blogPosts } from "@/data/articles";
import { itineraries } from "@/data/itineraries";
import { TOOLS } from "@/data/tools";
import { SEARCH_INDEX } from "@/lib/search-index";
import { EDITORIAL_HUBS, EDITORIAL_SUBS, NICHES } from "@/data/editorial";
import { PageHero, Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Admin and CMS Dashboard",
  description: "Travelling content management modules, editorial workflow and integration status.",
  robots: { index: false, follow: false },
};

const MODULES: [string, number | string, string][] = [
  ["Dashboard", "live", "/admin"],
  ["Destinations", countries.length + cities.length + regions.length + islands.length, "/destinations"],
  ["Countries", countries.length, "/destinations#countries"],
  ["Cities", cities.length, "/destinations#cities"],
  ["Regions", regions.length, "/destinations"],
  ["Islands", islands.length, "/destinations"],
  ["Attractions", attractions.length, "/things-to-do"],
  ["Experiences", thingsToDo.length, "/things-to-do"],
  ["Accommodation", accommodationTypes.length, "/accommodation"],
  ["Transportation", transportation.length, "/transportation"],
  ["Travel Styles", travelStyles.length, "/travel-styles"],
  ["Itineraries", itineraries.length, "/itineraries"],
  ["Travel Guides", guideCategories.length + guides.length, "/travel-guides"],
  ["Visa Information", visaTopics.length, "/visa-travel-requirements"],
  ["Food and Culture", foodCulture.length, "/food-and-culture"],
  ["Seasonal Content", whenToVisit.length, "/when-to-visit"],
  ["Blog Articles", blogPosts.length, "/blog"],
  ["Editorial Hubs", EDITORIAL_HUBS.length, "/blog"],
  ["Editorial Subcategories", EDITORIAL_SUBS.length, "/blog"],
  ["Niches", NICHES.length, "/blog"],
  ["Inspiration", inspiration.length, "/inspiration"],
  ["Travel Tools", TOOLS.length, "/travel-tools"],
  ["Authors", "Editorial Team", "/editorial-policy"],
  ["Categories", travelStyles.length + thingsToDo.length + guideCategories.length, "/travel-styles"],
  ["Media Library", "SVG artwork", "/destinations"],
  ["SEO Manager", `${SEARCH_INDEX.length} indexed`, "/sitemap.xml"],
  ["Redirect Manager", "configured", "/admin"],
  ["Source Management", "policy live", "/fact-checking-policy"],
  ["Editorial Review", "workflow live", "/editorial-policy"],
  ["Users and Permissions", "pending auth", "/saved"],
  ["Analytics", "not connected", "/admin"],
  ["Integrations", "see status", "/admin"],
  ["Settings", "env documented", "/admin"],
];
const WORKFLOW = ["Idea", "Research", "Draft", "Fact Check", "Editorial Review", "SEO Review", "Approval", "Publish", "Monitor", "Update"];
const ROLES = ["Super Admin", "Editor in Chief", "Destination Editor", "Travel Writer", "Fact Checker", "SEO Specialist", "Media Manager", "Moderator", "Analyst"];
const INTEGRATIONS: [string, string][] = [
  ["Currency exchange (Frankfurter, ECB data)", "Connected, live with source and date, manual fallback"],
  ["Time zones (IANA via browser)", "Connected, computed locally"],
  ["Maps", "Coordinate plots live, map provider pending API key"],
  ["Weather", "Not connected, seasonal patterns only, never fake forecasts"],
  ["Flights and hotels", "Not connected, no prices or booking claims"],
  ["Email and newsletter", "Pending provider, forms store locally and say so"],
  ["Accounts and auth", "Pending provider, local saved items live"],
  ["Database (PostgreSQL and Prisma)", "Schema and migration in repo, DATABASE_URL pending"],
  ["Search (Meilisearch or Algolia)", "Local index live, hosted search pending keys"],
  ["Analytics GA4 and Search Console", "Not connected, no fabricated metrics shown"],
  ["Affiliate and advertising", "Not connected, disclosure pages live"],
];

export default function Page() {
  const totalPages = SEARCH_INDEX.length + 14;
  return (
    <>
      <PageHero eyebrow="CMS and operations" title="Admin dashboard"
        copy="Real local content counts only. Unconnected systems are labelled honestly, never dressed up with invented metrics." />
      <Breadcrumbs items={[{ label: "Admin" }]} />
      <section className="wrap py-10 pb-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Searchable entities", SEARCH_INDEX.length],
            ["Countries and cities", `${countries.length} + ${cities.length}`],
            ["Attractions", attractions.length],
            ["Working tools", TOOLS.length],
            ["Guides and articles", guides.length + blogPosts.length],
            ["Itineraries", itineraries.length],
            ["Estimated public pages", totalPages],
            ["CMS modules", MODULES.length],
          ].map(([label, value]) => (
            <div key={label} className="card p-6">
              <p className="font-display text-4xl font-bold">{value}</p>
              <p className="mt-1 font-semibold text-[var(--muted)]">{label}</p>
            </div>
          ))}
        </div>

        <h2 className="font-display mb-5 mt-14 text-3xl font-bold">Content modules</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MODULES.map(([name, count, href]) => (
            <Link key={name} href={href} className="card block p-5">
              <p className="font-display text-lg font-bold">{name}</p>
              <p className="mt-1 text-sm font-semibold text-[var(--teal-dark)]">{count}</p>
            </Link>
          ))}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="card p-6">
            <h2 className="font-display text-2xl font-bold">Editorial workflow</h2>
            <ol className="mt-4 flex flex-wrap items-center gap-2">
              {WORKFLOW.map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="chip">{i + 1}. {s}</span>
                  {i < WORKFLOW.length - 1 && <span aria-hidden="true">-&gt;</span>}
                </li>
              ))}
            </ol>
            <p className="mt-4 leading-relaxed text-[var(--muted)]">
              Draft and published versions, revision history, attribution, scheduling and verification reminders are
              modelled in the Prisma schema. Persistence activates with DATABASE_URL and auth.
            </p>
            <h3 className="font-display mt-6 text-xl font-bold">Roles</h3>
            <div className="mt-3 flex flex-wrap gap-2">{ROLES.map((r) => <span key={r} className="chip">{r}</span>)}</div>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-2xl font-bold">Integrations and analytics status</h2>
            <ul className="mt-4 space-y-3">
              {INTEGRATIONS.map(([name, status]) => (
                <li key={name} className="flex flex-wrap justify-between gap-2 border-b border-[var(--line)] pb-2">
                  <span className="font-semibold">{name}</span>
                  <span className="text-sm text-[var(--muted)]">{status}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-[var(--muted)]">
              Analytics, affiliate and conversion reporting appear here only after GA4, Search Console and partner
              accounts are connected. Until then, this dashboard shows content counts, not invented performance.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
