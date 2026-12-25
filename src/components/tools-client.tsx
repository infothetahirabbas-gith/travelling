"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { cities, countries, attractions, regions, islands } from "@/data/destinations";
import { MONTHS } from "@/data/types";
import { haversineKm, titleCase } from "@/lib/site";

const ALL_PLACES = [
  ...cities.map((c) => ({ slug: c.slug, name: c.name, place: c.countryName, coords: c.coordinates, href: `/destinations/cities/${c.slug}`, months: c.bestMonths, styles: c.styles, highlights: c.highlights, tagline: c.tagline })),
  ...countries.map((c) => ({ slug: c.slug, name: c.name, place: c.region, coords: c.coordinates, href: `/destinations/countries/${c.slug}`, months: c.bestMonths, styles: c.styles, highlights: c.highlights, tagline: c.tagline })),
  ...regions.map((r) => ({ slug: r.slug, name: r.name, place: r.area, coords: r.coordinates, href: `/destinations/regions/${r.slug}`, months: r.bestMonths, styles: r.styles, highlights: r.highlights, tagline: r.tagline })),
  ...islands.map((r) => ({ slug: r.slug, name: r.name, place: r.area, coords: r.coordinates, href: `/destinations/islands/${r.slug}`, months: r.bestMonths, styles: r.styles, highlights: r.highlights, tagline: r.tagline })),
];
const fmt = (n: number) => n.toLocaleString(undefined, { maximumFractionDigits: 0 });
const money = (n: number, cur = "USD") => `${cur} ${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

function Result({ children }: { children: React.ReactNode }) {
  return <div role="status" className="rounded-3xl border border-[var(--line)] bg-[var(--ink)] p-6 text-white">{children}</div>;
}
function Num({ label, value, set, min = 0, step = 1, id }: { label: string; value: number; set: (n: number) => void; min?: number; step?: number; id: string }) {
  return (
    <div>
      <label className="lbl" htmlFor={id}>{label}</label>
      <input id={id} type="number" className="input" value={Number.isNaN(value) ? "" : value} min={min} step={step}
        onChange={(e) => set(e.target.value === "" ? NaN : Number(e.target.value))} />
    </div>
  );
}
function PlaceSelect({ label, value, set, id }: { label: string; value: string; set: (s: string) => void; id: string }) {
  return (
    <div>
      <label className="lbl" htmlFor={id}>{label}</label>
      <select id={id} className="input" value={value} onChange={(e) => set(e.target.value)}>
        {ALL_PLACES.map((p) => <option key={p.href} value={p.href}>{p.name}, {p.place}</option>)}
      </select>
    </div>
  );
}
const place = (href: string) => ALL_PLACES.find((p) => p.href === href) || ALL_PLACES[0];

/* ---------- Budget ---------- */
function Budget() {
  const [days, setDays] = useState(7), [people, setPeople] = useState(2);
  const [stay, setStay] = useState(60), [food, setFood] = useState(35), [transport, setTransport] = useState(15),
    [activities, setActivities] = useState(25), [other, setOther] = useState(10), [buffer, setBuffer] = useState(10);
  const [cur, setCur] = useState("USD");
  const presets: Record<string, [number, number, number, number, number]> = {
    Backpacker: [25, 20, 8, 12, 5], Comfort: [60, 35, 15, 25, 10], Premium: [150, 80, 40, 60, 25],
  };
  const perDay = [stay, food, transport, activities, other].reduce((a, b) => a + (b || 0), 0);
  const valid = days > 0 && people > 0 && perDay > 0;
  const subtotal = valid ? perDay * days * people : 0;
  const total = subtotal * (1 + (buffer || 0) / 100);
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <p className="mb-4 text-[var(--muted)]">Presets are editable starting points only, not price data. Replace every figure with your own research for your destination and dates.</p>
        <div className="mb-5 flex flex-wrap gap-2">
          {Object.entries(presets).map(([name, v]) => (
            <button key={name} type="button" className="chip" onClick={() => { setStay(v[0]); setFood(v[1]); setTransport(v[2]); setActivities(v[3]); setOther(v[4]); }}>{name} starting point</button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Num id="b-days" label="Trip days" value={days} set={setDays} min={1} />
          <Num id="b-people" label="Travellers" value={people} set={setPeople} min={1} />
          <Num id="b-stay" label="Stay, per person per day" value={stay} set={setStay} />
          <Num id="b-food" label="Food, per person per day" value={food} set={setFood} />
          <Num id="b-trans" label="Local transport, per day" value={transport} set={setTransport} />
          <Num id="b-act" label="Activities, per day" value={activities} set={setActivities} />
          <Num id="b-other" label="Other, per day" value={other} set={setOther} />
          <Num id="b-buffer" label="Buffer percent" value={buffer} set={setBuffer} />
          <div><label className="lbl" htmlFor="b-cur">Currency label</label>
            <select id="b-cur" className="input" value={cur} onChange={(e) => setCur(e.target.value)}>
              {["USD", "EUR", "GBP", "PKR", "AED", "JPY", "AUD", "CAD"].map((c) => <option key={c}>{c}</option>)}
            </select></div>
        </div>
      </div>
      <Result>
        {valid ? <>
          <p className="eyebrow !text-amber-200">Planning estimate</p>
          <p className="font-display mt-2 text-5xl font-bold">{money(total, cur)}</p>
          <dl className="mt-6 space-y-2 text-white/85">
            <div className="flex justify-between"><dt>Per person, per day</dt><dd className="font-bold">{money(perDay, cur)}</dd></div>
            <div className="flex justify-between"><dt>Per person, whole trip</dt><dd className="font-bold">{money(total / people, cur)}</dd></div>
            <div className="flex justify-between"><dt>Before buffer</dt><dd className="font-bold">{money(subtotal, cur)}</dd></div>
            <div className="flex justify-between"><dt>Buffer ({buffer || 0}%)</dt><dd className="font-bold">{money(total - subtotal, cur)}</dd></div>
          </dl>
          <p className="mt-5 text-sm text-white/65">Estimate only, based entirely on figures you entered. It excludes international travel to the destination unless you add it under Other.</p>
        </> : <p>Enter trip days, travellers and at least one daily figure to see your estimate.</p>}
      </Result>
    </div>
  );
}

/* ---------- Packing ---------- */
const PACK_BASE: Record<string, string[]> = {
  Essentials: ["Passport and copies", "Payment cards and some local cash", "Phone and charger", "Travel insurance documents", "Medications in hand luggage", "Reusable water bottle"],
  Clothing: ["Weather-appropriate layers", "Comfortable walking shoes", "Sleepwear", "Underwear and socks", "Rain jacket or umbrella", "Swimwear if relevant"],
  Toiletries: ["Toothbrush and toothpaste", "Sunscreen", "Deodorant", "Basic first aid kit", "Hand sanitiser", "Lip balm"],
  Tech: ["Power bank", "Plug adapter for destination", "Charging cables", "Headphones", "Offline maps downloaded"],
};
const PACK_EXTRA: Record<string, string[]> = {
  Beach: ["Beach towel", "Dry bag", "After-sun care", "Sandals"],
  Business: ["Formal outfit", "Laptop and charger", "Notebook", "Wrinkle-release spray"],
  Adventure: ["Daypack", "Head torch", "Insect repellent", "Blister plasters", "Microfibre towel"],
  Family: ["Snacks for travel days", "Change of clothes in hand luggage", "Entertainment for children", "Wet wipes"],
  Winter: ["Thermal base layers", "Gloves and warm hat", "Insulated boots", "Hand warmers"],
};
function Packing() {
  const [type, setType] = useState("Beach");
  const [days, setDays] = useState(7);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [custom, setCustom] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const groups = { ...PACK_BASE, [type]: PACK_EXTRA[type] || [], ...(custom.length ? { "Your items": custom } : {}) };
  const all = Object.values(groups).flat();
  const done = all.filter((i) => checked[i]).length;
  const pct = all.length ? Math.round((done / all.length) * 100) : 0;
  function copyList() {
    const text = Object.entries(groups).map(([g, items]) => `${g}\n${items.map((i) => `${checked[i] ? "[x]" : "[ ]"} ${i}`).join("\n")}`).join("\n\n");
    navigator.clipboard?.writeText(`Packing checklist, ${type} trip, ${days} days\n\n${text}`);
  }
  return (
    <div>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div><label className="lbl" htmlFor="p-type">Trip type</label>
          <select id="p-type" className="input" value={type} onChange={(e) => setType(e.target.value)}>
            {Object.keys(PACK_EXTRA).map((t) => <option key={t}>{t}</option>)}
          </select></div>
        <Num id="p-days" label="Trip days" value={days} set={setDays} min={1} />
        <div className="flex items-end gap-2">
          <button type="button" className="btn btn-outline !py-2.5 text-sm" onClick={copyList}>Copy list</button>
          <button type="button" className="btn btn-outline !py-2.5 text-sm" onClick={() => window.print()}>Print</button>
        </div>
      </div>
      <p className="mb-2 font-semibold">{done} of {all.length} packed ({pct}%){days > 10 ? ". For trips over 10 days, plan laundry instead of packing more." : ""}</p>
      <div className="mb-8 h-3 overflow-hidden rounded-full bg-[var(--line)]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full bg-[var(--teal)] transition-all" style={{ width: `${pct}%` }} />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(groups).map(([g, items]) => (
          <fieldset key={g} className="card p-5">
            <legend className="font-display px-1 text-lg font-bold">{g}</legend>
            <ul className="space-y-2.5">
              {items.map((i) => (
                <li key={i}>
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--teal)]" checked={!!checked[i]}
                      onChange={() => setChecked({ ...checked, [i]: !checked[i] })} />
                    <span className={checked[i] ? "text-[var(--muted)] line-through" : ""}>{i}</span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        ))}
      </div>
      <form className="mt-6 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (draft.trim()) { setCustom([...custom, draft.trim()]); setDraft(""); } }}>
        <label className="sr-only" htmlFor="p-custom">Add your own item</label>
        <input id="p-custom" className="input" placeholder="Add your own item" value={draft} onChange={(e) => setDraft(e.target.value)} />
        <button type="submit" className="btn btn-primary shrink-0">Add</button>
      </form>
    </div>
  );
}

/* ---------- Currency ---------- */
const CURRENCIES = ["USD", "EUR", "GBP", "PKR", "AED", "JPY", "AUD", "CAD", "CHF", "THB", "SGD", "INR"];
function Currency() {
  const [amount, setAmount] = useState(100), [from, setFrom] = useState("USD"), [to, setTo] = useState("EUR");
  const [rate, setRate] = useState<number | null>(null), [date, setDate] = useState(""), [status, setStatus] = useState("loading");
  const [manual, setManual] = useState(NaN);
  useEffect(() => {
    let live = true;
    setStatus("loading"); setRate(null);
    if (from === to) { setRate(1); setDate("same currency"); setStatus("ok"); return; }
    fetch(`https://api.frankfurter.app/latest?from=${from}&to=${to}`)
      .then((r) => { if (!r.ok) throw new Error("bad"); return r.json(); })
      .then((d) => { if (!live) return; setRate(d.rates[to]); setDate(d.date); setStatus("ok"); })
      .catch(() => { if (live) setStatus("error"); });
    return () => { live = false; };
  }, [from, to]);
  const effective = status === "ok" ? rate : (manual > 0 ? manual : null);
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="grid grid-cols-2 gap-4">
        <Num id="cur-amt" label="Amount" value={amount} set={setAmount} step={0.01} />
        <div><label className="lbl" htmlFor="cur-from">From</label>
          <select id="cur-from" className="input" value={from} onChange={(e) => setFrom(e.target.value)}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label className="lbl" htmlFor="cur-to">To</label>
          <select id="cur-to" className="input" value={to} onChange={(e) => setTo(e.target.value)}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <button type="button" className="btn btn-outline self-end !py-2.5 text-sm" onClick={() => { setFrom(to); setTo(from); }}>Swap currencies</button>
        {status === "error" && <Num id="cur-manual" label="Manual rate (live rate unavailable)" value={manual} set={setManual} step={0.0001} />}
      </div>
      <Result>
        {status === "loading" && <p>Fetching the latest reference rate...</p>}
        {effective && amount >= 0 ? <>
          <p className="font-display text-4xl font-bold">{to} {(amount * effective).toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
          <p className="mt-3 text-white/80">1 {from} = {effective.toLocaleString(undefined, { maximumFractionDigits: 6 })} {to}</p>
          <p className="mt-2 text-sm text-white/60">{status === "ok" ? `Reference rate from Frankfurter (European Central Bank data), dated ${date}. Banks and exchange services use their own rates and fees.` : "Using the manual rate you entered. No live rate is being claimed."}</p>
        </> : status !== "loading" && <p>The live rate service could not be reached. Enter a manual rate from your bank to continue. We never show a stored rate as current.</p>}
      </Result>
    </div>
  );
}

/* ---------- Time zone ---------- */
const ZONES = ["Asia/Karachi", "Europe/London", "Europe/Paris", "Asia/Dubai", "Asia/Tokyo", "Asia/Bangkok", "America/New_York", "America/Toronto", "Australia/Sydney", "Europe/Zurich", "Africa/Casablanca", "Pacific/Auckland"];
function TimeZone() {
  const [from, setFrom] = useState("Asia/Karachi"), [to, setTo] = useState("Europe/London");
  const [when, setWhen] = useState(() => new Date().toISOString().slice(0, 16));
  const result = useMemo(() => {
    try {
      const d = new Date(when);
      if (isNaN(d.getTime())) return null;
      const fmtIn = (tz: string) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, dateStyle: "full", timeStyle: "short" }).format(d);
      return { from: fmtIn(from), to: fmtIn(to) };
    } catch { return null; }
  }, [from, to, when]);
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="grid gap-4">
        <div><label className="lbl" htmlFor="tz-when">Date and time (your device time)</label>
          <input id="tz-when" type="datetime-local" className="input" value={when} onChange={(e) => setWhen(e.target.value)} /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="lbl" htmlFor="tz-from">Show in</label>
            <select id="tz-from" className="input" value={from} onChange={(e) => setFrom(e.target.value)}>{ZONES.map((z) => <option key={z}>{z}</option>)}</select></div>
          <div><label className="lbl" htmlFor="tz-to">And in</label>
            <select id="tz-to" className="input" value={to} onChange={(e) => setTo(e.target.value)}>{ZONES.map((z) => <option key={z}>{z}</option>)}</select></div>
        </div>
        <p className="text-sm text-[var(--muted)]">Calculated with the IANA time zone database built into your browser, including daylight saving rules.</p>
      </div>
      <Result>
        {result ? <dl className="space-y-4">
          <div><dt className="eyebrow !text-amber-200">{from}</dt><dd className="font-display mt-1 text-2xl font-bold">{result.from}</dd></div>
          <div><dt className="eyebrow !text-amber-200">{to}</dt><dd className="font-display mt-1 text-2xl font-bold">{result.to}</dd></div>
        </dl> : <p>Enter a valid date and time.</p>}
      </Result>
    </div>
  );
}

/* ---------- Distance / flight / road trip ---------- */
function Distance({ flight = false }: { flight?: boolean }) {
  const [a, setA] = useState(ALL_PLACES[0].href), [b, setB] = useState(ALL_PLACES[4].href);
  const km = haversineKm(place(a).coords, place(b).coords);
  const hours = km / 800 + 0.75;
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="grid gap-4">
        <PlaceSelect id="d-a" label="From" value={a} set={setA} />
        <PlaceSelect id="d-b" label="To" value={b} set={setB} />
        <p className="text-sm text-[var(--muted)]">Great-circle distance from published city coordinates. Real routes, roads and flight paths are longer.</p>
      </div>
      <Result>
        <p className="font-display text-5xl font-bold">{fmt(km)} km</p>
        <p className="mt-2 text-white/80">{fmt(km * 0.621371)} miles, {place(a).name} to {place(b).name}</p>
        {flight && <p className="mt-4 text-white/85">Estimated flight time: about {Math.floor(hours)}h {Math.round((hours % 1) * 60)}m.
          <span className="block text-sm text-white/60">Estimate assumes roughly 800 km/h cruise plus 45 minutes for climb, descent and taxi. It is not a schedule. Check your airline for actual times.</span></p>}
      </Result>
    </div>
  );
}
function RoadTrip() {
  const [stops, setStops] = useState<string[]>([ALL_PLACES[0].href, ALL_PLACES[5].href]);
  const [speed, setSpeed] = useState(70);
  const legs = stops.slice(1).map((s, i) => haversineKm(place(stops[i]).coords, place(s).coords) * 1.25);
  const total = legs.reduce((x, y) => x + y, 0);
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        {stops.map((s, i) => (
          <div key={i} className="flex items-end gap-2">
            <div className="flex-1"><PlaceSelect id={`rt-${i}`} label={`Stop ${i + 1}`} value={s} set={(v) => setStops(stops.map((x, j) => j === i ? v : x))} /></div>
            {stops.length > 2 && <button type="button" className="chip" aria-label={`Remove stop ${i + 1}`} onClick={() => setStops(stops.filter((_, j) => j !== i))}>Remove</button>}
          </div>
        ))}
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn btn-outline !py-2.5 text-sm" onClick={() => setStops([...stops, ALL_PLACES[1].href])}>Add stop</button>
          <div className="w-44"><Num id="rt-speed" label="Average speed km/h" value={speed} set={setSpeed} min={10} /></div>
        </div>
      </div>
      <Result>
        <p className="font-display text-5xl font-bold">{fmt(total)} km</p>
        <p className="mt-2 text-white/80">Estimated driving distance, about {speed > 0 ? (total / speed).toFixed(1) : "-"} hours at your average speed, before breaks.</p>
        <ul className="mt-4 space-y-1.5 text-sm text-white/75">
          {legs.map((l, i) => <li key={i}>{place(stops[i]).name} to {place(stops[i + 1]).name}: about {fmt(l)} km</li>)}
        </ul>
        <p className="mt-4 text-sm text-white/60">Straight-line distance increased by 25 percent as a road allowance. Always confirm the real route in a maps service before driving.</p>
      </Result>
    </div>
  );
}

/* ---------- Itinerary builder / trip planner ---------- */
type Stop = { id: number; name: string; href: string; days: number; note: string };
function Builder({ planner = false }: { planner?: boolean }) {
  const key = planner ? "travelling-trip-plan" : "travelling-itinerary";
  const [stops, setStops] = useState<Stop[]>([]);
  const [pick, setPick] = useState(ALL_PLACES[0].href);
  const [start, setStart] = useState("");
  useEffect(() => {
    try { const raw = localStorage.getItem(key); if (raw) setStops(JSON.parse(raw)); } catch { /* ignore */ }
  }, [key]);
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(stops)); } catch { /* ignore */ } }, [stops, key]);
  const totalDays = stops.reduce((a, s) => a + (s.days || 0), 0);
  const routeKm = stops.slice(1).reduce((sum, s, i) => {
    const a = ALL_PLACES.find((p) => p.href === stops[i].href), b = ALL_PLACES.find((p) => p.href === s.href);
    return a && b ? sum + haversineKm(a.coords, b.coords) : sum;
  }, 0);
  function move(i: number, dir: number) {
    const next = [...stops]; const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]]; setStops(next);
  }
  function exportText() {
    const text = stops.map((s, i) => `${i + 1}. ${s.name}, ${s.days} day(s)${s.note ? `: ${s.note}` : ""}`).join("\n");
    navigator.clipboard?.writeText(`${planner ? "Trip plan" : "Itinerary"}, ${totalDays} days total\n\n${text}`);
  }
  const attractionPicks = attractions.slice(0, 8);
  return (
    <div>
      <div className="mb-6 grid gap-4 md:grid-cols-[1fr_auto_auto] md:items-end">
        <PlaceSelect id="bd-pick" label="Add a destination" value={pick} set={setPick} />
        <button type="button" className="btn btn-primary justify-center"
          onClick={() => setStops([...stops, { id: Date.now() + stops.length, name: place(pick).name, href: pick, days: 2, note: "" }])}>Add stop</button>
        <div><label className="lbl" htmlFor="bd-start">Start date (optional)</label>
          <input id="bd-start" type="date" className="input" value={start} onChange={(e) => setStart(e.target.value)} /></div>
      </div>
      {!planner && (
        <div className="mb-6">
          <p className="lbl">Quick add an attraction city</p>
          <div className="flex flex-wrap gap-2">
            {attractionPicks.map((a) => (
              <button key={a.slug} type="button" className="chip"
                onClick={() => { const city = ALL_PLACES.find((p) => p.slug === a.city); if (city) setStops([...stops, { id: Date.now() + Math.random(), name: `${a.name} (${a.cityName})`, href: city.href, days: 1, note: "" }]); }}>
                {a.name}
              </button>
            ))}
          </div>
        </div>
      )}
      {stops.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-[var(--line)] bg-white p-8 text-center text-[var(--muted)]">
          No stops yet. Add your first destination above, then set days and notes for each stop. Your plan saves automatically in this browser.
        </p>
      ) : (
        <ol className="space-y-3">
          {stops.map((s, i) => (
            <li key={s.id} className="card flex flex-wrap items-center gap-3 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--teal)] font-bold text-white">{i + 1}</span>
              <div className="min-w-40 flex-1">
                <Link href={s.href} className="font-display text-lg font-bold hover:text-[var(--teal-dark)]">{s.name}</Link>
                <input aria-label={`Note for ${s.name}`} className="input mt-1 !py-1.5 text-sm" placeholder="Add a note, for example must-see sights"
                  value={s.note} onChange={(e) => setStops(stops.map((x) => x.id === s.id ? { ...x, note: e.target.value } : x))} />
              </div>
              <div className="w-24">
                <label className="lbl" htmlFor={`days-${s.id}`}>Days</label>
                <input id={`days-${s.id}`} type="number" min={1} className="input !py-2" value={s.days}
                  onChange={(e) => setStops(stops.map((x) => x.id === s.id ? { ...x, days: Math.max(1, Number(e.target.value) || 1) } : x))} />
              </div>
              <div className="flex gap-1.5">
                <button type="button" className="chip" aria-label={`Move ${s.name} up`} onClick={() => move(i, -1)}>&#8593;</button>
                <button type="button" className="chip" aria-label={`Move ${s.name} down`} onClick={() => move(i, 1)}>&#8595;</button>
                <button type="button" className="chip" aria-label={`Remove ${s.name}`} onClick={() => setStops(stops.filter((x) => x.id !== s.id))}>Remove</button>
              </div>
            </li>
          ))}
        </ol>
      )}
      {stops.length > 0 && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Result>
            <p className="font-display text-3xl font-bold">{totalDays} days, {stops.length} stop{stops.length > 1 ? "s" : ""}</p>
            <p className="mt-2 text-white/80">Route distance between stops: about {fmt(routeKm)} km in a straight line.
              {start && <> Starting {new Date(start + "T00:00:00").toLocaleDateString(undefined, { dateStyle: "long" })}, finishing {new Date(new Date(start + "T00:00:00").getTime() + (totalDays - 1) * 86400000).toLocaleDateString(undefined, { dateStyle: "long" })}.</>}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="chip" onClick={exportText}>Copy itinerary</button>
              <button type="button" className="chip" onClick={() => window.print()}>Print</button>
              <Link href="/travel-tools/travel-budget-calculator" className="chip">Estimate budget</Link>
            </div>
          </Result>
          <div className="card relative min-h-56 overflow-hidden p-5" role="img" aria-label="Coordinate plot of your stops">
            <p className="eyebrow">Stop map (coordinate plot)</p>
            <svg viewBox="0 0 100 60" className="mt-2 h-44 w-full">
              {stops.map((s, i) => {
                const p = ALL_PLACES.find((x) => x.href === s.href);
                if (!p) return null;
                const x = ((p.coords[1] + 180) / 360) * 100, y = ((90 - p.coords[0]) / 180) * 60;
                const prev = i > 0 ? ALL_PLACES.find((x2) => x2.href === stops[i - 1].href) : null;
                return (
                  <g key={s.id}>
                    {prev && <line x1={((prev.coords[1] + 180) / 360) * 100} y1={((90 - prev.coords[0]) / 180) * 60} x2={x} y2={y} stroke="#0e7c7b" strokeDasharray="1.5 1" strokeWidth=".5" />}
                    <circle cx={x} cy={y} r="2.2" fill="#c2701e" />
                    <text x={x} y={y - 3} fontSize="3.4" textAnchor="middle" fill="#0b1d2a" fontWeight="bold">{i + 1}</text>
                  </g>
                );
              })}
            </svg>
            <p className="text-xs text-[var(--muted)]">Simple longitude and latitude plot for orientation, not a navigation map.</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Expense splitter ---------- */
function Splitter() {
  const [people, setPeople] = useState<{ name: string; paid: number }[]>([
    { name: "Traveller 1", paid: 120 }, { name: "Traveller 2", paid: 40 }, { name: "Traveller 3", paid: 0 },
  ]);
  const total = people.reduce((a, p) => a + (p.paid || 0), 0);
  const share = people.length ? total / people.length : 0;
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-3">
        {people.map((p, i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_auto] items-end gap-2">
            <div><label className="lbl" htmlFor={`sp-n-${i}`}>Name</label>
              <input id={`sp-n-${i}`} className="input" value={p.name} onChange={(e) => setPeople(people.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} /></div>
            <Num id={`sp-p-${i}`} label="Paid" value={p.paid} set={(v) => setPeople(people.map((x, j) => j === i ? { ...x, paid: v } : x))} step={0.01} />
            {people.length > 2 && <button type="button" className="chip" aria-label={`Remove ${p.name}`} onClick={() => setPeople(people.filter((_, j) => j !== i))}>Remove</button>}
          </div>
        ))}
        <button type="button" className="btn btn-outline !py-2.5 text-sm" onClick={() => setPeople([...people, { name: `Traveller ${people.length + 1}`, paid: 0 }])}>Add person</button>
      </div>
      <Result>
        <p className="font-display text-4xl font-bold">Total {total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
        <p className="mt-1 text-white/80">Fair share each: {share.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
        <ul className="mt-4 space-y-2">
          {people.map((p, i) => {
            const diff = (p.paid || 0) - share;
            return <li key={i} className="flex justify-between gap-3"><span>{p.name || `Traveller ${i + 1}`}</span>
              <strong>{Math.abs(diff) < 0.005 ? "settled" : diff > 0 ? `is owed ${diff.toFixed(2)}` : `owes ${Math.abs(diff).toFixed(2)}`}</strong></li>;
          })}
        </ul>
      </Result>
    </div>
  );
}

/* ---------- Comparison / seasonal / readiness / cost compare ---------- */
function Comparison() {
  const [a, setA] = useState(ALL_PLACES[0].href), [b, setB] = useState(ALL_PLACES[2].href);
  const col = (href: string) => {
    const p = place(href);
    return (
      <div className="card p-6">
        <h3 className="font-display text-2xl font-bold"><Link href={p.href} className="hover:text-[var(--teal-dark)]">{p.name}</Link></h3>
        <p className="text-sm font-semibold text-[var(--amber)]">{p.place}</p>
        <p className="mt-3 leading-relaxed text-[var(--muted)]">{p.tagline}</p>
        <p className="mt-4 font-semibold">Best months</p>
        <p className="text-[var(--muted)]">{p.months.map((m) => MONTHS[m - 1]).join(", ") || "See destination guide"}</p>
        <p className="mt-4 font-semibold">Suits</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">{p.styles.map((s) => <Link key={s} href={`/travel-styles/${s}`} className="chip !py-1 text-xs">{titleCase(s)}</Link>)}</div>
        <p className="mt-4 font-semibold">Highlights</p>
        <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[var(--muted)]">{p.highlights.slice(0, 4).map((h) => <li key={h}>{h}</li>)}</ul>
      </div>
    );
  };
  return (
    <div>
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <PlaceSelect id="cmp-a" label="Destination A" value={a} set={setA} />
        <PlaceSelect id="cmp-b" label="Destination B" value={b} set={setB} />
      </div>
      <div className="grid gap-6 md:grid-cols-2">{col(a)}{col(b)}</div>
    </div>
  );
}
function Seasonal() {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [style, setStyle] = useState("all");
  const styles = Array.from(new Set(ALL_PLACES.flatMap((p) => p.styles))).sort();
  const matches = ALL_PLACES.filter((p) => p.months.includes(month) && (style === "all" || p.styles.includes(style)));
  return (
    <div>
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <div><label className="lbl" htmlFor="sf-month">Travel month</label>
          <select id="sf-month" className="input" value={month} onChange={(e) => setMonth(Number(e.target.value))}>
            {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </select></div>
        <div><label className="lbl" htmlFor="sf-style">Travel style</label>
          <select id="sf-style" className="input" value={style} onChange={(e) => setStyle(e.target.value)}>
            <option value="all">Any style</option>
            {styles.map((s) => <option key={s} value={s}>{titleCase(s)}</option>)}
          </select></div>
      </div>
      <p className="mb-4 font-semibold">{matches.length} destination{matches.length === 1 ? "" : "s"} in a good season in {MONTHS[month - 1]}.
        <span className="font-normal text-[var(--muted)]"> Based on typical seasonal patterns in our guides, not a weather forecast.</span></p>
      {matches.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((p) => (
            <Link key={p.href} href={p.href} className="card block p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--amber)]">{p.place}</p>
              <h3 className="font-display mt-1 text-xl font-bold">{p.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-[var(--muted)]">{p.tagline}</p>
            </Link>
          ))}
        </div>
      ) : <p className="rounded-2xl bg-white p-6 text-[var(--muted)]">No matches for that combination yet. Try another month or style, or browse <Link className="font-semibold text-[var(--teal-dark)] underline" href="/when-to-visit">when to visit</Link>.</p>}
    </div>
  );
}
const READY: Record<string, string[]> = {
  Documents: ["Passport valid for your destination requirements", "Visa or entry authorisation confirmed from official sources", "Travel insurance arranged", "Copies of documents saved offline and in cloud storage", "Driving licence and permit if renting a car"],
  Money: ["Cards enabled for travel", "Small amount of local currency", "Bank notified if required", "Budget estimated with the budget calculator"],
  Health: ["Prescriptions and medication packed", "Vaccination requirements checked with a clinician", "First aid basics packed"],
  Tech: ["Offline maps downloaded", "Plug adapter packed", "Power bank charged", "Important bookings saved offline"],
  Home: ["Someone knows your itinerary", "Mail and deliveries paused if needed", "Home secured"],
};
function Readiness() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const all = Object.values(READY).flat();
  const done = all.filter((i) => checked[i]).length;
  return (
    <div>
      <p className="mb-6 font-semibold">{done} of {all.length} checks complete{done === all.length ? ". You are ready to go. Safe travels." : "."}</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(READY).map(([g, items]) => (
          <fieldset key={g} className="card p-5">
            <legend className="font-display px-1 text-lg font-bold">{g}</legend>
            <ul className="space-y-2.5">{items.map((i) => (
              <li key={i}><label className="flex cursor-pointer items-start gap-2.5">
                <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--teal)]" checked={!!checked[i]} onChange={() => setChecked({ ...checked, [i]: !checked[i] })} />
                <span className={checked[i] ? "text-[var(--muted)] line-through" : ""}>{i}</span>
              </label></li>
            ))}</ul>
          </fieldset>
        ))}
      </div>
      <p className="mt-6 text-sm text-[var(--muted)]">Entry rules change. Confirm passport, visa and health requirements with official government sources for your nationality before booking.</p>
    </div>
  );
}
function CostCompare() {
  const [a, setA] = useState({ name: "Trip A", days: 5, daily: 120, travel: 300 });
  const [b, setB] = useState({ name: "Trip B", days: 7, daily: 80, travel: 450 });
  const total = (t: typeof a) => (t.days || 0) * (t.daily || 0) + (t.travel || 0);
  const panel = (t: typeof a, set: (v: typeof a) => void, id: string) => (
    <div className="card space-y-4 p-6">
      <div><label className="lbl" htmlFor={`${id}-name`}>Trip name</label>
        <input id={`${id}-name`} className="input" value={t.name} onChange={(e) => set({ ...t, name: e.target.value })} /></div>
      <Num id={`${id}-days`} label="Days" value={t.days} set={(v) => set({ ...t, days: v })} min={1} />
      <Num id={`${id}-daily`} label="Daily spend, all-in" value={t.daily} set={(v) => set({ ...t, daily: v })} />
      <Num id={`${id}-travel`} label="Travel to destination" value={t.travel} set={(v) => set({ ...t, travel: v })} />
      <p className="font-display text-3xl font-bold">{fmt(total(t))}</p>
    </div>
  );
  const diff = Math.abs(total(a) - total(b));
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2">{panel(a, setA, "cc-a")}{panel(b, setB, "cc-b")}</div>
      <p role="status" className="mt-6 rounded-2xl bg-white p-5 font-semibold">
        {diff === 0 ? "Both plans cost the same on your figures." : `${total(a) < total(b) ? a.name : b.name} is ${fmt(diff)} less on your figures.`}
        <span className="font-normal text-[var(--muted)]"> Comparison uses only numbers you entered.</span>
      </p>
    </div>
  );
}

export function ToolWidget({ slug }: { slug: string }) {
  switch (slug) {
    case "travel-budget-calculator": return <Budget />;
    case "packing-checklist": return <Packing />;
    case "currency-converter": return <Currency />;
    case "time-zone-converter": return <TimeZone />;
    case "travel-distance-calculator": return <Distance />;
    case "flight-duration-estimator": return <Distance flight />;
    case "road-trip-planner": return <RoadTrip />;
    case "itinerary-builder": return <Builder />;
    case "trip-planner": return <Builder planner />;
    case "expense-splitter": return <Splitter />;
    case "destination-comparison": return <Comparison />;
    case "seasonal-destination-finder": return <Seasonal />;
    case "travel-readiness-checklist": return <Readiness />;
    case "cost-comparison": return <CostCompare />;
    default: return null;
  }
}

/* ---------- Visa checker, destination explorer, search, saved ---------- */
export function VisaChecker() {
  const [nationality, setNationality] = useState("");
  const [destination, setDestination] = useState(countries[0].slug);
  const [passport, setPassport] = useState("Ordinary passport");
  const [submitted, setSubmitted] = useState(false);
  const dest = countries.find((c) => c.slug === destination);
  return (
    <div className="card p-6 md:p-8">
      <h2 className="font-display text-2xl font-bold">Entry requirements checker</h2>
      <p className="mt-2 leading-relaxed text-[var(--muted)]">
        Visa rules depend on your nationality, passport type, purpose and length of stay, and they change.
        This checker prepares your personal verification checklist and points you to official sources.
        It never guesses a requirement outcome.
      </p>
      <form className="mt-6 grid gap-4 md:grid-cols-3" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
        <div><label className="lbl" htmlFor="v-nat">Your nationality</label>
          <input id="v-nat" className="input" placeholder="For example Pakistani" value={nationality} onChange={(e) => setNationality(e.target.value)} required /></div>
        <div><label className="lbl" htmlFor="v-dest">Destination country</label>
          <select id="v-dest" className="input" value={destination} onChange={(e) => setDestination(e.target.value)}>
            {countries.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select></div>
        <div><label className="lbl" htmlFor="v-pass">Passport type</label>
          <select id="v-pass" className="input" value={passport} onChange={(e) => setPassport(e.target.value)}>
            {["Ordinary passport", "Diplomatic passport", "Official or service passport", "Travel document or refugee passport"].map((p) => <option key={p}>{p}</option>)}
          </select></div>
        <button type="submit" className="btn btn-primary justify-center md:col-span-3">Build my verification checklist</button>
      </form>
      {submitted && dest && (
        <div role="status" className="mt-6 rounded-2xl bg-[var(--paper)] p-6">
          <h3 className="font-display text-xl font-bold">Verify before you book: {nationality} traveller, {passport.toLowerCase()}, visiting {dest.name}</h3>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 leading-relaxed">
            <li>Check the official immigration or foreign affairs website of {dest.name} for entry rules for your nationality and passport type.</li>
            <li>Confirm passport validity requirements, blank page rules and any electronic travel authorisation.</li>
            <li>Check transit visa needs for every connection country on your route.</li>
            <li>Review health, vaccination and customs declaration requirements from official sources.</li>
            <li>Only pay fees through official government channels, and keep confirmation records.</li>
          </ol>
          <p className="mt-4 text-sm text-[var(--muted)]">
            {dest.visa} Last content review: 26 December 2026. Guidance only, not legal advice, and approval is never guaranteed by anyone.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link className="chip" href={`/destinations/countries/${dest.slug}`}>{dest.name} country guide</Link>
            <Link className="chip" href="/visa-travel-requirements/passport-guides">Passport guides</Link>
            <Link className="chip" href="/travel-tools/travel-readiness-checklist">Readiness checklist</Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function DestinationExplorer() {
  const [q, setQ] = useState(""), [region, setRegion] = useState("all"), [style, setStyle] = useState("all"), [month, setMonth] = useState(0);
  const regionList = Array.from(new Set(ALL_PLACES.map((p) => p.place))).sort();
  const styleList = Array.from(new Set(ALL_PLACES.flatMap((p) => p.styles))).sort();
  const matches = ALL_PLACES.filter((p) =>
    (!q || `${p.name} ${p.place} ${p.tagline}`.toLowerCase().includes(q.toLowerCase())) &&
    (region === "all" || p.place === region) &&
    (style === "all" || p.styles.includes(style)) &&
    (!month || p.months.includes(month)));
  return (
    <div>
      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <div><label className="lbl" htmlFor="de-q">Search</label>
          <input id="de-q" className="input" placeholder="City, country, island..." value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div><label className="lbl" htmlFor="de-region">Country or area</label>
          <select id="de-region" className="input" value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="all">All areas</option>{regionList.map((r) => <option key={r}>{r}</option>)}
          </select></div>
        <div><label className="lbl" htmlFor="de-style">Travel style</label>
          <select id="de-style" className="input" value={style} onChange={(e) => setStyle(e.target.value)}>
            <option value="all">Any style</option>{styleList.map((s) => <option key={s} value={s}>{titleCase(s)}</option>)}
          </select></div>
        <div><label className="lbl" htmlFor="de-month">Best in month</label>
          <select id="de-month" className="input" value={month} onChange={(e) => setMonth(Number(e.target.value))}>
            <option value={0}>Any month</option>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </select></div>
      </div>
      <p className="mb-4 font-semibold">{matches.length} destination{matches.length === 1 ? "" : "s"} found</p>
      {matches.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((p) => (
            <Link key={p.href} href={p.href} className="card block p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--amber)]">{p.place}</p>
              <h3 className="font-display mt-1 text-xl font-bold">{p.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-[var(--muted)]">{p.tagline}</p>
              <p className="mt-3 text-xs font-semibold text-[var(--teal-dark)]">Best: {p.months.map((m) => MONTHS[m - 1].slice(0, 3)).join(", ")}</p>
            </Link>
          ))}
        </div>
      ) : <p className="rounded-2xl bg-white p-6 text-[var(--muted)]">No destinations match those filters. Clear a filter and try again.</p>}
    </div>
  );
}

export function SavedList() {
  const [items, setItems] = useState<{ href: string; title: string }[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem("travelling-saved-items") || "[]")); } catch { setItems([]); }
    setLoaded(true);
  }, []);
  function remove(href: string) {
    const next = items.filter((i) => i.href !== href);
    setItems(next);
    try { localStorage.setItem("travelling-saved-items", JSON.stringify(next)); } catch { /* ignore */ }
  }
  function clearAll() {
    setItems([]);
    try {
      localStorage.removeItem("travelling-saved-items");
      localStorage.removeItem("travelling-itinerary");
      localStorage.removeItem("travelling-trip-plan");
      localStorage.removeItem("travelling-recent-searches");
    } catch { /* ignore */ }
  }
  if (!loaded) return <p className="text-[var(--muted)]">Loading your saved items...</p>;
  return (
    <div>
      {items.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <li key={i.href} className="card p-5">
              <Link href={i.href} className="font-display text-xl font-bold hover:text-[var(--teal-dark)]">{i.title}</Link>
              <p className="mt-1 truncate text-sm text-[var(--muted)]">{i.href}</p>
              <button type="button" className="chip mt-4" onClick={() => remove(i.href)}>Remove</button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-3xl border border-dashed border-[var(--line)] bg-white p-8 text-center text-[var(--muted)]">
          Nothing saved yet. Use the bookmark button on any destination card and it will appear here.
          <span className="mt-4 block"><Link href="/destinations" className="btn btn-primary">Explore destinations</Link></span>
        </p>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/travel-tools/itinerary-builder" className="btn btn-outline !py-2.5 text-sm">My itinerary</Link>
        <Link href="/travel-tools/packing-checklist" className="btn btn-outline !py-2.5 text-sm">Packing list</Link>
        <button type="button" className="btn btn-outline !py-2.5 text-sm" onClick={clearAll}>Delete all my saved data</button>
      </div>
      <p className="mt-4 text-sm text-[var(--muted)]">Saved items live only in this browser. Account sync arrives when authentication is connected, and registration will always stay optional.</p>
    </div>
  );
}
