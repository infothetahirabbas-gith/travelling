import type { Metadata } from "next";
import "./globals.css";
import { Header, RevealObserver } from "@/components/client";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Travelling | Discover the World, One Journey at a Time", template: "%s | Travelling" },
  description: SITE.description,
  keywords: ["travel destinations", "trip planner", "travel guides", "itineraries", "travel tools", "when to visit"],
  openGraph: {
    type: "website", siteName: "Travelling", title: "Travelling | Discover the World, One Journey at a Time",
    description: SITE.description, url: SITE.url, images: [{ url: "/logo.svg", alt: "Travelling logo" }],
  },
  twitter: { card: "summary", title: "Travelling", description: SITE.description },
  robots: { index: true, follow: true },
  manifest: "/site.webmanifest",
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", name: "Travelling", url: SITE.url, logo: `${SITE.url}/logo.svg`, slogan: SITE.tagline },
            { "@type": "WebSite", name: "Travelling", url: SITE.url, description: SITE.description,
              potentialAction: { "@type": "SearchAction", target: `${SITE.url}/search?q={query}`, "query-input": "required name=query" } },
          ],
        }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:bg-white focus:p-3 focus:font-bold">Skip to content</a>
        <Header />
        <RevealObserver />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
