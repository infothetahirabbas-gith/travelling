export type LegalPage = { slug: string; title: string; summary: string; sections: { heading: string; body: string[] }[] };
const UPDATED = "Last updated: 26 December 2026.";
export const LEGAL_PAGES: LegalPage[] = [
  {
    slug: "about", title: "About Travelling",
    summary: "Travelling is a global travel discovery, planning and destination intelligence platform. Discover the world. Plan smarter. Travel better.",
    sections: [
      { heading: "What Travelling is", body: [
        "Travelling helps solo travellers, couples, families, adventure seekers, luxury and budget travellers, digital nomads and first-time travellers discover destinations and plan journeys with confidence.",
        "We publish country, city, region and island guides, attractions, travel styles, itineraries, practical guides and working planning tools. We are an editorial and planning platform, not a booking site: we do not sell flights or hotels, and we never present invented prices, ratings or availability.",
      ] },
      { heading: "How we work", body: [
        "Content follows a documented workflow: research, draft, fact check, editorial review, SEO review, approval, publish, monitor and update. Changing facts such as entry rules, opening hours and prices are only published when verified against official sources, with review dates shown.",
        UPDATED,
      ] },
    ],
  },
  {
    slug: "contact", title: "Contact Us",
    summary: "Questions, corrections, partnerships and advertising enquiries.",
    sections: [
      { heading: "Send an enquiry", body: [
        "Use the form below for general enquiries, content corrections, partnerships, advertising and writing for Travelling. Include the page URL for corrections so we can verify and update quickly.",
        "A connected support inbox is being set up. Until it is live, submissions are recorded in your browser and we say so plainly rather than pretending an email was sent.",
      ] },
    ],
  },
  {
    slug: "editorial-policy", title: "Editorial Policy",
    summary: "How Travelling researches, writes, reviews and updates travel content.",
    sections: [
      { heading: "Standards", body: [
        "Every destination, attraction, guide and itinerary is written to be genuinely useful: distinct content per page, no thin or duplicated pages, and no fabricated reviews, ratings, testimonials, prices or statistics.",
        "Authorship is attributed to the Travelling Editorial Team. We do not invent named authors, credentials or first-hand experiences.",
      ] },
      { heading: "Workflow", body: [
        "Content moves through idea, research, draft, fact check, editorial review, SEO and media review, approval, publication, monitoring and scheduled updates. Sponsored or affiliate content, when it exists, is clearly labelled and never disguised as editorial.",
        UPDATED,
      ] },
    ],
  },
  {
    slug: "fact-checking-policy", title: "Fact-Checking Policy",
    summary: "Source priority, verification dates and how we handle changing travel information.",
    sections: [
      { heading: "Source priority", body: [
        "Official government and attraction sources come first for entry rules, hours and fees, followed by established reference sources and reputable reporting. Social media and anonymous posts are never treated as verification.",
        "Visa and entry content is guidance only, never legal advice and never a guarantee of approval. Where a fact cannot be verified, we say so and point readers to the official source instead of inventing a replacement.",
      ] },
      { heading: "Dates and corrections", body: [
        "Pages show review dates, and last verified is kept separate from last updated in our content system. Outdated information is flagged for review, and corrections can be sent through the contact page.",
        UPDATED,
      ] },
    ],
  },
  {
    slug: "privacy-policy", title: "Privacy Policy",
    summary: "What data Travelling collects, why, and the control you have over it.",
    sections: [
      { heading: "Data we collect", body: [
        "At launch, Travelling stores saved items, itineraries, recent searches and form entries only in your own browser (local storage). We do not run accounts yet, and registration will always be optional.",
        "If analytics, newsletter or account services are connected later, this policy will be updated before they collect data, naming the provider and purpose.",
      ] },
      { heading: "Your control", body: [
        "You can delete all locally saved data at any time from the Saved Items page, or by clearing your browser storage. We never sell personal data.",
        UPDATED,
      ] },
    ],
  },
  {
    slug: "terms-and-conditions", title: "Terms and Conditions",
    summary: "The terms that govern use of the Travelling website and tools.",
    sections: [
      { heading: "Use of the site", body: [
        "Travelling provides general travel information and planning tools. Content is guidance only and does not replace official sources, professional advice or your own judgement.",
        "Estimates from tools are based on your inputs and stated assumptions. Live data, where shown, names its source and date. You are responsible for confirming entry rules, bookings, hours and prices before travel.",
      ] },
      { heading: "Liability", body: [
        "To the extent permitted by law, Travelling is not liable for losses arising from reliance on general guidance or third-party services linked from the site.",
        UPDATED,
      ] },
    ],
  },
  {
    slug: "disclaimer", title: "Disclaimer",
    summary: "Important limits of travel guidance, estimates and external links.",
    sections: [
      { heading: "General guidance", body: [
        "Destination, visa, safety, health and budget content is general information, not legal, medical or financial advice. Rules and conditions change; always confirm with official sources and qualified professionals.",
        "We do not guarantee rankings, prices, availability, entry approval or travel outcomes. External links lead to third-party sites we do not control.",
        UPDATED,
      ] },
    ],
  },
  {
    slug: "cookie-policy", title: "Cookie Policy",
    summary: "How Travelling uses browser storage and cookies.",
    sections: [
      { heading: "What we store", body: [
        "Travelling uses browser local storage for saved items, itineraries, packing progress and recent searches so tools work without an account. This data stays on your device.",
        "If analytics or advertising cookies are introduced, they will be listed here with consent controls before use.",
        UPDATED,
      ] },
    ],
  },
  {
    slug: "affiliate-disclosure", title: "Affiliate Disclosure",
    summary: "How affiliate links work on Travelling, when they exist.",
    sections: [
      { heading: "Current status", body: [
        "At launch, Travelling has no live affiliate booking integrations, so no page implies direct booking or earns commission from your clicks.",
        "When affiliate partnerships are connected, affected links and pages will be clearly labelled, and editorial recommendations will remain independent of commission.",
        UPDATED,
      ] },
    ],
  },
  {
    slug: "advertising-disclosure", title: "Advertising Disclosure",
    summary: "Advertising, sponsorship and partnership labelling on Travelling.",
    sections: [
      { heading: "Labelling promise", body: [
        "Sponsored content, destination campaigns and paid placements, when they exist, are clearly labelled and separated from editorial content. We do not run intrusive popups or ads that damage readability.",
        "For advertising enquiries, use the contact page and choose the Advertising topic.",
        UPDATED,
      ] },
    ],
  },
];
