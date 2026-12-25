"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { NAV } from "@/lib/site";
import { searchEntries, POPULAR_SEARCHES } from "@/lib/search-index";
import { Logo } from "./ui";

const MEGA: Record<string, { heading: string; links: { label: string; href: string }[] }[]> = {
  "/destinations": [
    { heading: "Popular countries", links: [["Italy", "italy"], ["France", "france"], ["Japan", "japan"], ["Switzerland", "switzerland"], ["Spain", "spain"], ["Thailand", "thailand"]].map(([label, s]) => ({ label, href: `/destinations/countries/${s}` })) },
    { heading: "Popular cities", links: [["Paris", "paris"], ["London", "london"], ["Tokyo", "tokyo"], ["New York", "new-york"], ["Dubai", "dubai"], ["Rome", "rome"]].map(([label, s]) => ({ label, href: `/destinations/cities/${s}` })) },
    { heading: "Regions and islands", links: [
      { label: "Swiss Alps", href: "/destinations/regions/swiss-alps" },
      { label: "Hunza Valley", href: "/destinations/regions/hunza-valley" },
      { label: "Bali", href: "/destinations/islands/bali" },
      { label: "Santorini", href: "/destinations/islands/santorini" },
      { label: "All destinations", href: "/destinations" },
      { label: "When to visit", href: "/when-to-visit" },
    ] },
  ],
  "/travel-styles": [
    { heading: "Travel styles", links: [["Luxury", "luxury"], ["Budget", "budget"], ["Adventure", "adventure"], ["Family", "family"], ["Solo", "solo"], ["Couple", "couple"]].map(([label, s]) => ({ label, href: `/travel-styles/${s}` })) },
    { heading: "More ways to travel", links: [
      { label: "Cultural", href: "/travel-styles/cultural" },
      { label: "Sustainable (eco-tourism)", href: "/travel-styles/eco-tourism" },
      { label: "Slow travel", href: "/travel-styles/slow-travel" },
      { label: "Road trips", href: "/travel-styles/road-trips" },
      { label: "Digital nomad", href: "/travel-styles/digital-nomad" },
      { label: "All travel styles", href: "/travel-styles" },
    ] },
  ],
  "/things-to-do": [
    { heading: "Experiences", links: [
      { label: "Tourist attractions", href: "/things-to-do/tourist-attractions" },
      { label: "Historical landmarks", href: "/things-to-do/historical-landmarks" },
      { label: "Museums", href: "/things-to-do/museums" },
      { label: "National parks", href: "/things-to-do/national-parks" },
      { label: "Beaches", href: "/things-to-do/beaches" },
      { label: "Local experiences", href: "/things-to-do/local-experiences" },
    ] },
    { heading: "More to explore", links: [
      { label: "Food and culture", href: "/food-and-culture" },
      { label: "Outdoor activities", href: "/things-to-do/outdoor-activities" },
      { label: "Nightlife", href: "/things-to-do/nightlife" },
      { label: "Shopping", href: "/things-to-do/shopping" },
      { label: "Hidden gems", href: "/inspiration/hidden-gems" },
      { label: "All things to do", href: "/things-to-do" },
    ] },
  ],
  "/travel-guides": [
    { heading: "Planning essentials", links: [
      { label: "First-time travel", href: "/travel-guides/first-time-travel" },
      { label: "Travel planning", href: "/travel-guides/travel-planning" },
      { label: "Packing guides", href: "/travel-guides/packing-guides" },
      { label: "Travel budget", href: "/travel-guides/travel-budget" },
      { label: "Travel safety", href: "/travel-guides/travel-safety" },
      { label: "Travel insurance", href: "/travel-guides/travel-insurance" },
    ] },
    { heading: "Documentation and more", links: [
      { label: "Visa and entry requirements", href: "/visa-travel-requirements" },
      { label: "Passport guides", href: "/visa-travel-requirements/passport-guides" },
      { label: "When to visit", href: "/when-to-visit" },
      { label: "Transportation", href: "/transportation" },
      { label: "Blog", href: "/blog" },
      { label: "All travel guides", href: "/travel-guides" },
    ] },
  ],
};

export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll(".io:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e) => io.observe(e));
    const fallback = setTimeout(() => els.forEach((e) => e.classList.add("in")), 2500);
    return () => { io.disconnect(); clearTimeout(fallback); };
  }, [pathname]);
  return null;
}

export function Counter({ value, label }: { value: number; label: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1200);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return (
    <div ref={ref}>
      <dd className="font-display text-4xl font-bold tabular-nums">{n}</dd>
      <dd className="text-sm font-semibold uppercase tracking-widest text-white/70">{label}</dd>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => { setOpen(false); setSearchOpen(false); }, [pathname]);
  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${scrolled ? "border-[var(--line)] bg-[rgba(247,242,233,.96)] shadow-[0_10px_35px_rgba(11,29,42,.14)]" : "border-transparent bg-[rgba(247,242,233,.88)]"}`}>
      <div className="wrap flex items-center justify-between gap-4 py-3">
        <Link href="/" aria-label="Travelling home"><Logo /></Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {NAV.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const mega = MEGA[item.href];
            return (
              <div key={item.href} className="group/nav relative">
                <Link href={item.href} aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 text-[15px] font-semibold transition hover:bg-white hover:text-[var(--teal-dark)] ${active ? "bg-[var(--ink)] text-white hover:bg-[var(--ink)] hover:text-white" : ""}`}>
                  {item.label}{mega ? <span aria-hidden="true" className="ml-1 text-xs">&#9662;</span> : null}
                </Link>
                {mega && (
                  <div className="mega absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3">
                    <div className="grid grid-cols-2 gap-6 rounded-3xl border border-[var(--line)] bg-white p-6 shadow-[var(--shadow)]">
                      {mega.map((col) => (
                        <div key={col.heading}>
                          <p className="eyebrow mb-3">{col.heading}</p>
                          <ul className="space-y-2">
                            {col.links.map((l) => (
                              <li key={l.href + l.label}><Link className="font-medium hover:text-[var(--teal)]" href={l.href}>{l.label}</Link></li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setSearchOpen((v) => !v)} aria-expanded={searchOpen} aria-label="Search Travelling"
            className="rounded-full border border-[var(--line)] bg-white p-2.5 hover:border-[var(--teal)]">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </button>
          <Link href="/saved" className="hidden rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-semibold hover:border-[var(--teal)] sm:block">Saved</Link>
          <Link href="/travel-tools/itinerary-builder" className="btn btn-primary hidden !px-4 !py-2 text-sm md:inline-flex">Start Planning</Link>
          <button type="button" className="rounded-full border border-[var(--line)] bg-white p-2.5 xl:hidden" aria-expanded={open} aria-label="Open menu" onClick={() => setOpen((v) => !v)}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
      </div>
      {searchOpen && (
        <div className="border-t border-[var(--line)] bg-white">
          <div className="wrap py-4"><SearchBox autoFocus large /></div>
        </div>
      )}
      {open && (
        <nav aria-label="Mobile" className="border-t border-[var(--line)] bg-white xl:hidden">
          <div className="wrap grid gap-1 py-4 sm:grid-cols-2">
            {[...NAV,
              { label: "Transportation", href: "/transportation" },
              { label: "Visa and Entry", href: "/visa-travel-requirements" },
              { label: "Food and Culture", href: "/food-and-culture" },
              { label: "When to Visit", href: "/when-to-visit" },
              { label: "Inspiration", href: "/inspiration" },
              { label: "Blog", href: "/blog" },
              { label: "Saved Items", href: "/saved" },
            ].map((i) => (
              <Link key={i.href} href={i.href} className="rounded-xl px-4 py-3 font-semibold hover:bg-[var(--paper)]">{i.label}</Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export function SearchBox({ autoFocus = false, large = false }: { autoFocus?: boolean; large?: boolean }) {
  const [q, setQ] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    try { setRecent(JSON.parse(localStorage.getItem("travelling-recent-searches") || "[]")); } catch { setRecent([]); }
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);
  const results = useMemo(() => searchEntries(q, 8), [q]);
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    const next = [term, ...recent.filter((r) => r.toLowerCase() !== term.toLowerCase())].slice(0, 5);
    try { localStorage.setItem("travelling-recent-searches", JSON.stringify(next)); } catch { /* private mode */ }
    router.push(`/search?q=${encodeURIComponent(term)}`);
  }
  return (
    <div className="relative">
      <form onSubmit={submit} role="search" className="flex overflow-hidden rounded-full border-2 border-[var(--line)] bg-white shadow-sm focus-within:border-[var(--teal)]">
        <label className="sr-only" htmlFor={large ? "site-search-large" : "site-search"}>Search destinations, cities, guides and tools</label>
        <input id={large ? "site-search-large" : "site-search"} ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="Search Paris, Japan, packing, itineraries..." autoComplete="off"
          className={`w-full px-5 text-[var(--ink)] outline-none ${large ? "py-4 text-lg" : "py-3.5"}`} />
        <button type="submit" className="btn btn-amber m-1.5 shrink-0 !px-5">Search</button>
      </form>
      {q.trim() && (
        <div className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-[var(--line)] bg-white text-left shadow-[var(--shadow)]">
          {results.length ? results.map((r) => (
            <Link key={r.href} href={r.href} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-[var(--paper)]">
              <span><span className="font-semibold text-[var(--ink)]">{r.title}</span>
              <span className="block truncate text-sm text-[var(--muted)]">{r.summary}</span></span>
              <span className="chip shrink-0 !py-1 text-xs">{r.type}</span>
            </Link>
          )) : (
            <p className="px-5 py-4 text-sm text-[var(--muted)]">No matches yet. Try a country, city or topic, for example Paris, Japan or packing.</p>
          )}
        </div>
      )}
      {!q.trim() && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold text-white/80 [text-shadow:0_1px_8px_rgba(0,0,0,.4)]">Popular:</span>
          {POPULAR_SEARCHES.slice(0, 5).map((p) => (
            <button key={p} type="button" onClick={() => setQ(p)} className="chip !bg-white/90">{p}</button>
          ))}
          {recent.length > 0 && <span className="ml-2 font-semibold text-white/80">Recent: {recent.join(", ")}</span>}
        </div>
      )}
    </div>
  );
}

const SAVED_KEY = "travelling-saved-items";
export type SavedItem = { href: string; title: string };
export function getSaved(): SavedItem[] {
  try { return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]"); } catch { return []; }
}
export function SaveButton({ href, title }: SavedItem) {
  const [saved, setSaved] = useState(false);
  useEffect(() => { setSaved(getSaved().some((s) => s.href === href)); }, [href]);
  function toggle() {
    const items = getSaved();
    const next = saved ? items.filter((s) => s.href !== href) : [...items, { href, title }];
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* ignore */ }
    setSaved(!saved);
  }
  return (
    <button type="button" onClick={toggle} aria-pressed={saved} aria-label={saved ? `Remove ${title} from saved` : `Save ${title}`}
      className={`rounded-full p-2 shadow-sm transition ${saved ? "bg-[var(--amber)] text-white" : "bg-white/92 text-[var(--ink)] hover:bg-white"}`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z" /></svg>
    </button>
  );
}

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setState("error"); return; }
    try {
      const list = JSON.parse(localStorage.getItem("travelling-newsletter") || "[]");
      if (!list.includes(email.trim())) list.push(email.trim());
      localStorage.setItem("travelling-newsletter", JSON.stringify(list));
    } catch { /* ignore */ }
    setState("done");
  }
  if (state === "done") {
    return <p role="status" className={`rounded-2xl p-4 font-medium ${dark ? "bg-white/10 text-white" : "bg-emerald-50 text-emerald-900"}`}>
      Thank you. Your email is saved in this browser. Newsletter sending activates once an email provider is connected, and we will never claim otherwise.
    </p>;
  }
  return (
    <form onSubmit={submit} noValidate>
      <label className={`lbl ${dark ? "!text-white" : ""}`} htmlFor={dark ? "nl-footer" : "nl-main"}>Email address</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input id={dark ? "nl-footer" : "nl-main"} type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }}
          placeholder="you@example.com" className="input" aria-invalid={state === "error"} />
        <button type="submit" className="btn btn-amber shrink-0 justify-center">Subscribe</button>
      </div>
      {state === "error" && <p role="alert" className="mt-2 text-sm font-medium text-red-600">Please enter a valid email address.</p>}
    </form>
  );
}

export function BackToTop() {
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="chip !bg-white/10 !text-white !border-white/25">Back to top <span aria-hidden="true">&#8593;</span></button>
  );
}

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", topic: "General enquiry", message: "" });
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 10) { setState("error"); return; }
    try {
      const list = JSON.parse(localStorage.getItem("travelling-enquiries") || "[]");
      list.push({ ...form, at: new Date().toISOString() });
      localStorage.setItem("travelling-enquiries", JSON.stringify(list));
    } catch { /* ignore */ }
    setState("done");
  }
  if (state === "done") return (
    <p role="status" className="rounded-2xl bg-emerald-50 p-5 font-medium text-emerald-900">
      Thank you, {form.name.split(" ")[0]}. Your enquiry is recorded in this browser. A connected inbox is pending, so for anything urgent please also reach us through the channels listed by the site owner.
    </p>
  );
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="lbl" htmlFor="c-name">Your name</label>
          <input id="c-name" className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
        <div><label className="lbl" htmlFor="c-email">Email</label>
          <input id="c-email" type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
      </div>
      <div><label className="lbl" htmlFor="c-topic">Topic</label>
        <select id="c-topic" className="input" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
          {["General enquiry", "Content correction", "Partnership", "Advertising", "Write for us", "Privacy"].map((t) => <option key={t}>{t}</option>)}
        </select></div>
      <div><label className="lbl" htmlFor="c-msg">Message</label>
        <textarea id="c-msg" rows={5} className="input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
      {state === "error" && <p role="alert" className="font-medium text-red-600">Please add your name, a valid email and a message of at least 10 characters.</p>}
      <button type="submit" className="btn btn-primary justify-center">Send enquiry</button>
    </form>
  );
}
