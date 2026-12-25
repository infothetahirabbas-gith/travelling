import Link from "next/link";
import { Logo } from "./ui";
import { NewsletterForm, BackToTop } from "./client";

const COLUMNS: { heading: string; links: [string, string][] }[] = [
  { heading: "Explore", links: [
    ["Destinations", "/destinations"], ["Countries", "/destinations#countries"], ["Cities", "/destinations#cities"],
    ["Popular Places", "/things-to-do/tourist-attractions"], ["Hidden Gems", "/inspiration/hidden-gems"], ["Trending", "/inspiration/bucket-list"],
  ] },
  { heading: "Travel", links: [
    ["Travel Styles", "/travel-styles"], ["Things to Do", "/things-to-do"], ["Accommodation", "/accommodation"],
    ["Transportation", "/transportation"], ["Food and Culture", "/food-and-culture"], ["Seasonal Travel", "/when-to-visit"],
  ] },
  { heading: "Plan Your Trip", links: [
    ["Travel Guides", "/travel-guides"], ["Itineraries", "/itineraries"], ["Visa Requirements", "/visa-travel-requirements"],
    ["Travel Tools", "/travel-tools"], ["Budget Planning", "/travel-tools/travel-budget-calculator"], ["Packing Checklist", "/travel-tools/packing-checklist"],
  ] },
  { heading: "Company", links: [
    ["About Us", "/about"], ["Contact", "/contact"], ["Editorial Policy", "/editorial-policy"],
    ["Fact-Checking Policy", "/fact-checking-policy"], ["Advertise With Us", "/advertising-disclosure"], ["Write for Us", "/contact"],
  ] },
  { heading: "Legal", links: [
    ["Privacy Policy", "/privacy-policy"], ["Terms and Conditions", "/terms-and-conditions"], ["Cookie Policy", "/cookie-policy"],
    ["Affiliate Disclosure", "/affiliate-disclosure"], ["Advertising Disclosure", "/advertising-disclosure"], ["Disclaimer", "/disclaimer"],
  ] },
];

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-white">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.3fr_repeat(5,1fr)]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs leading-relaxed text-white/70">
            Discover the world. Plan smarter. Travel better. A global travel discovery, planning and destination intelligence platform.
          </p>
          <div className="mt-6 max-w-sm"><NewsletterForm dark /></div>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.heading} aria-label={col.heading}>
            <h3 className="eyebrow !text-amber-200">{col.heading}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map(([label, href]) => (
                <li key={label}><Link href={href} className="text-white/80 transition hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/12">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Travelling. All rights reserved. Guidance only, always confirm entry rules, hours and prices with official sources.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
