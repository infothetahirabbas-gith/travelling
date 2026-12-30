import Link from "next/link";
import { countries, cities, attractions, regions, islands } from "@/data/destinations";
import { travelStyles, accommodationTypes, foodCulture, inspiration } from "@/data/taxonomy";
import { guides, blogPosts } from "@/data/articles";
import { itineraries } from "@/data/itineraries";
import { TOOLS } from "@/data/tools";
import { MONTHS } from "@/data/types";
import { DestCard, SectionHead, ChipRow, Artwork, Photo } from "@/components/ui";
import { SearchBox, NewsletterForm, Counter } from "@/components/client";
import { imageFor, thumb } from "@/lib/images";
import { articleHref } from "@/data/editorial";

const city = (slug: string) => cities.find((c) => c.slug === slug) || cities[0];
const country = (slug: string) => countries.find((c) => c.slug === slug) || countries[0];

export default function Home() {
  const trending = [city("paris"), city("tokyo"), city("dubai"), city("rome"), city("bangkok"), city("london")];
  const popularCities = [city("new-york"), city("barcelona"), city("sydney"), city("istanbul"), city("kyoto"), city("lisbon"), city("toronto"), city("zurich")];
  const monthNow = new Date().getMonth() + 1;
  const seasonal = [...cities, ...islands.map((r) => ({ ...r, countryName: r.area, idealDays: "", hrefKind: "islands" }))]
    .filter((c) => c.bestMonths.includes(monthNow)).slice(0, 6);
  return (
    <>
      {/* 1 Hero */}
      <section className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumb(imageFor("hero"), 1280)} alt={imageFor("hero").alt} className="kenburns h-full w-full object-cover" loading="eager" decoding="async" fetchPriority="high" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[rgba(7,24,38,.90)] via-[rgba(7,24,38,.66)] to-[rgba(7,24,38,.28)]" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[rgba(7,24,38,.85)] to-transparent" />
        </div>
        <div className="wrap relative py-20 md:py-28">
          <p className="eyebrow reveal !text-amber-200">Discover the world. Plan smarter. Travel better.</p>
          <h1 className="font-display reveal reveal-1 mt-4 max-w-4xl text-5xl font-bold leading-[1.05] md:text-7xl">
            Discover the World, One Journey at a Time.
          </h1>
          <p className="reveal reveal-2 mt-6 max-w-2xl text-xl leading-relaxed text-white/85">
            Explore extraordinary destinations, discover unforgettable experiences and plan your next journey with confidence.
          </p>
          <div className="reveal reveal-3 mt-9 max-w-2xl">
            <SearchBox large />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/destinations" className="btn btn-amber">Explore Destinations</Link>
            <Link href="/travel-tools/itinerary-builder" className="btn btn-ghost">Start Planning</Link>
          </div>
          <dl className="hero-glass mt-14 grid max-w-2xl grid-cols-2 gap-6 rounded-3xl p-6 sm:grid-cols-4">
            <Counter value={countries.length} label="Countries" />
            <Counter value={cities.length} label="Cities" />
            <Counter value={attractions.length} label="Attractions" />
            <Counter value={TOOLS.length} label="Working tools" />
          </dl>
          <div className="mt-10 hidden gap-4 md:grid md:grid-cols-4" aria-label="Featured destination photography">
            {["paris", "kyoto", "santorini", "banff"].map((k, i) => (
              <figure key={k} className={`io io-d${i} group overflow-hidden rounded-3xl border border-white/25 shadow-2xl ${i % 2 ? "md:translate-y-6" : ""}`}>
                <Photo imageKey={k === "banff" ? "canada" : k} alt={`${k} featured travel photography`} className="h-40" eager={i === 0} />
              </figure>
            ))}
          </div>
          <p className="mt-4 text-xs text-white/60">Hero photo: {imageFor("hero").credit} ({imageFor("hero").license}) via Wikimedia Commons</p>
        </div>
        <div className="relative border-t border-white/15 py-4" aria-hidden="true">
          <div className="marquee font-display text-lg text-white/70">
            {[...countries, ...countries].map((c, i) => <span key={i}>{c.name} <span className="text-amber-300">&#10022;</span></span>)}
          </div>
        </div>
      </section>

      {/* 2 Trending destinations */}
      <section className="wrap py-16">
        <SectionHead eyebrow="Trending destinations" title="Where travellers are looking now"
          copy="Editorial picks from our most complete city guides, each with neighbourhoods, food, transport and best-time guidance."
          href="/destinations" linkLabel="All destinations" />
        <div className="scroll-row" aria-label="Trending destinations carousel">
          {trending.map((c) => (
            <div key={c.slug} className="w-80">
              <DestCard href={`/destinations/cities/${c.slug}`} name={c.name} place={c.countryName}
                tagline={c.tagline} gradient={c.gradient} meta={`Ideal stay: ${c.idealDays} | Best: ${c.bestTime}`} />
            </div>
          ))}
        </div>
      </section>

      {/* 3 Explore by country */}
      <section className="bg-white py-16">
        <div className="wrap">
          <SectionHead eyebrow="Explore by country" title="Country guides with real depth"
            copy="Best times, major cities, attractions, food, culture, transport, entry guidance, safety and customs, in one place."
            href="/destinations#countries" linkLabel="All countries" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {countries.slice(0, 8).map((c) => (
              <DestCard key={c.slug} href={`/destinations/countries/${c.slug}`} name={c.name} place={c.region}
                tagline={c.tagline} gradient={c.gradient} meta={`Capital: ${c.capital}`} />
            ))}
          </div>
        </div>
      </section>

      {/* 4 Explore by travel style */}
      <section className="wrap py-16">
        <SectionHead eyebrow="Explore by travel style" title="Travel your way"
          copy="Luxury or backpacking, solo or family, slow or adventurous. Start with how you travel, then find where."
          href="/travel-styles" linkLabel="All travel styles" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {travelStyles.slice(0, 8).map((s, i) => (
            <Link key={s.slug} href={`/travel-styles/${s.slug}`}
              className={`card group io block ${i === 0 ? "sm:col-span-2" : ""}`}>
              <Photo imageKey={s.slug} alt={`${s.title} travel photography`} className={i === 0 ? "h-56" : "h-36"} />
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold group-hover:text-[var(--teal-dark)]">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--muted)]">{s.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5 Popular cities */}
      <section className="bg-[var(--ink)] py-16 text-white">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow !text-amber-200">Popular cities</p>
              <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">Cities that reward a closer look</h2>
            </div>
            <Link href="/destinations#cities" className="btn btn-ghost !py-2.5 text-sm">All cities</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popularCities.map((c) => (
              <DestCard key={c.slug} href={`/destinations/cities/${c.slug}`} name={c.name} place={c.countryName}
                tagline={c.tagline} gradient={c.gradient} meta={`Best: ${c.bestTime}`} />
            ))}
          </div>
        </div>
      </section>

      {/* 6 Top attractions */}
      <section className="wrap py-16">
        <SectionHead eyebrow="Top attractions" title="Landmarks worth the journey"
          copy="History, why to visit, how to reach, accessibility and photography tips. Hours and prices only when verified."
          href="/things-to-do" linkLabel="Things to do" />
        <div className="grid gap-5 md:grid-cols-3">
          {attractions.slice(0, 3).map((a) => (
            <DestCard key={a.slug} href={`/things-to-do/attractions/${a.slug}`} name={a.name} place={a.cityName}
              tagline={a.tagline} gradient={a.gradient} meta={a.category} />
          ))}
        </div>
        <div className="mt-6">
          <ChipRow items={attractions.slice(3, 11).map((a) => ({ label: a.name, href: `/things-to-do/attractions/${a.slug}` }))} />
        </div>
      </section>

      {/* 7 Where to stay */}
      <section className="bg-white py-16">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Where to stay</p>
            <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">Choose the right stay, honestly</h2>
            <p className="mt-4 leading-relaxed text-[var(--muted)]">
              Hotels, hostels, resorts, villas, eco lodges and glamping, explained by who they suit and what to check.
              We never publish invented property prices or ratings, and booking links only appear with real providers, clearly labelled.
            </p>
            <Link href="/accommodation" className="btn btn-primary mt-6">Explore accommodation</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {accommodationTypes.slice(0, 6).map((a) => (
              <Link key={a.slug} href={`/accommodation/${a.slug}`} className="card group io block">
                <Photo imageKey={a.slug} alt={`${a.title} travel photography`} className="h-28" width={640} />
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold group-hover:text-[var(--teal-dark)]">{a.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-[var(--muted)]">{a.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Travel inspiration */}
      <section className="wrap py-16">
        <SectionHead eyebrow="Travel inspiration" title="Ideas for the next big journey"
          href="/inspiration" linkLabel="All inspiration" />
        <div className="grid gap-5 md:grid-cols-3">
          {inspiration.slice(0, 3).map((h, i) => (
            <Link key={h.slug} href={`/inspiration/${h.slug}`} className="card group block">
              <Artwork gradient={[["#0e7c7b", "#12303f"], ["#c2701e", "#7c2d12"], ["#334155", "#0e7c7b"]][i] as [string, string]} label={h.title} tall={i === 1} imageKey={h.slug} />
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold group-hover:text-[var(--teal-dark)]">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--muted)]">{h.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9 Best places by season */}
      <section className="bg-gradient-to-br from-[#fdf6e9] to-[#e8f3f1] py-16">
        <div className="wrap">
          <SectionHead eyebrow="Best places by season" title={`In season in ${MONTHS[monthNow - 1]}`}
            copy="Destinations in a good season this month, from typical climate patterns in our guides. Never a live forecast."
            href="/travel-tools/seasonal-destination-finder" linkLabel="Seasonal finder" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(seasonal.length ? seasonal : cities.slice(0, 6)).map((c) => (
              <DestCard key={c.slug}
                href={"hrefKind" in c ? `/destinations/islands/${c.slug}` : `/destinations/cities/${c.slug}`}
                name={c.name} place={"countryName" in c ? c.countryName : ""}
                tagline={c.tagline} gradient={c.gradient} meta={`Best: ${c.bestTime}`} />
            ))}
          </div>
          <div className="mt-6"><ChipRow items={MONTHS.map((m) => ({ label: m, href: "/when-to-visit/best-time-by-country" }))} /></div>
        </div>
      </section>

      {/* 10 Travel itineraries */}
      <section className="wrap py-16">
        <SectionHead eyebrow="Travel itineraries" title="Plans you can actually follow"
          copy="Morning, afternoon and evening, with transport between stops and food ideas. Adapt any plan in the builder."
          href="/itineraries" linkLabel="All itineraries" />
        <div className="grid gap-5 md:grid-cols-3">
          {itineraries.slice(0, 3).map((i) => (
            <DestCard key={i.slug} href={`/itineraries/${i.slug}`} name={i.title}
              place={`${i.durationDays} days | ${i.travellerType}`} tagline={i.overview} gradient={i.gradient} />
          ))}
        </div>
      </section>

      {/* 11 Hidden gems */}
      <section className="bg-[var(--ink)] py-16 text-white">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow !text-amber-200">Hidden gems</p>
            <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">Beyond the obvious</h2>
            <p className="mt-4 leading-relaxed text-white/80">
              Regions and islands selected editorially for character, scenery and slower pace, with honest notes on
              getting there and when to go. No auto-generated lists, no invented superlatives.
            </p>
            <Link href="/inspiration/hidden-gems" className="btn btn-amber mt-6">Discover hidden gems</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[regions[3], islands[1], regions[0], islands[0]].filter(Boolean).map((r, i) => (
              <DestCard key={r.slug} href={`/destinations/${i % 2 ? "islands" : "regions"}/${r.slug}`}
                name={r.name} place={r.area} tagline={r.tagline} gradient={r.gradient} meta={`Best: ${r.bestTime}`} />
            ))}
          </div>
        </div>
      </section>

      {/* 12 Food and culture */}
      <section className="wrap py-16">
        <SectionHead eyebrow="Food and culture" title="Taste the place, respect the people"
          copy="Signature dishes, street food, markets, festivals and etiquette, connected to the destinations where you will find them."
          href="/food-and-culture" linkLabel="Food and culture" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {foodCulture.slice(0, 8).map((f) => (
            <Link key={f.slug} href={`/food-and-culture/${f.slug}`} className="card group io block">
              <Photo imageKey={f.slug} alt={`${f.title} travel photography`} className="h-32" width={640} />
              <div className="p-5">
                <h3 className="font-display text-lg font-bold group-hover:text-[var(--teal-dark)]">{f.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-[var(--muted)]">{f.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-[var(--muted)]">
          Start with <Link className="font-semibold text-[var(--teal-dark)] underline" href={`/destinations/countries/${country("italy").slug}`}>Italy</Link>,{" "}
          <Link className="font-semibold text-[var(--teal-dark)] underline" href={`/destinations/countries/${country("japan").slug}`}>Japan</Link> or{" "}
          <Link className="font-semibold text-[var(--teal-dark)] underline" href={`/destinations/countries/${country("thailand").slug}`}>Thailand</Link> for food-led trips.
        </p>
      </section>

      {/* 13 Adventure and experiences */}
      <section className="bg-white py-16">
        <div className="wrap">
          <SectionHead eyebrow="Adventure and experiences" title="Do something unforgettable"
            href="/things-to-do/outdoor-activities" linkLabel="Outdoor activities" />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { title: "Adventure travel", img: "adventure", href: "/travel-styles/adventure", copy: "Mountains, water and wild places, planned with safety first." },
              { title: "National parks", img: "national-park", href: "/things-to-do/national-parks", copy: "Protected landscapes, trails and wildlife, visited responsibly." },
              { title: "Local experiences", img: "market", href: "/things-to-do/local-experiences", copy: "Markets, workshops and neighbourhoods with the people who live there." },
            ].map((x) => (
              <Link key={x.href} href={x.href} className="card group io block">
                <Photo imageKey={x.img} alt={`${x.title} travel photography`} className="h-48" />
                <div className="p-7">
                  <h3 className="font-display text-2xl font-bold group-hover:text-[var(--teal-dark)]">{x.title}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--muted)]">{x.copy}</p>
                  <p className="mt-4 font-semibold text-[var(--teal-dark)]">Explore <span aria-hidden="true">-&gt;</span></p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 14 Travel guides */}
      <section className="wrap py-16">
        <SectionHead eyebrow="Travel guides" title="Practical guidance, step by step"
          href="/travel-guides" linkLabel="All guides" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {guides.slice(0, 4).map((g) => (
            <Link key={g.slug} href={`/travel-guides/${g.slug}`} className="card group io block">
              <Photo imageKey={g.imageKey || g.category} alt={`${g.title} travel photography`} className="h-36" width={640} />
              <div className="p-6">
                <h3 className="font-display text-xl font-bold group-hover:text-[var(--teal-dark)]">{g.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">{g.excerpt}</p>
                <p className="mt-3 text-xs font-semibold text-[var(--teal-dark)]">{g.readingMinutes} minute read</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 15 Travel planning tools */}
      <section className="bg-[var(--ink)] py-16 text-white">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow !text-amber-200">Travel planning tools</p>
              <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">Tools that really work</h2>
              <p className="mt-3 max-w-2xl text-white/75">Budget, packing, currency with live reference rates, time zones, distances and a full itinerary builder. Assumptions shown, nothing faked.</p>
            </div>
            <Link href="/travel-tools" className="btn btn-amber !py-2.5 text-sm">All {TOOLS.length} tools</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.slice(0, 8).map((t) => (
              <Link key={t.slug} href={`/travel-tools/${t.slug}`} className="group io block overflow-hidden rounded-3xl border border-white/15 bg-white/5 transition hover:bg-white/10">
                <Photo imageKey={t.slug} alt={`${t.title} travel photography`} className="h-28" width={640} />
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold">{t.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-white/70">{t.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 16 Featured articles */}
      <section className="wrap py-16">
        <SectionHead eyebrow="Featured articles" title="From the Travelling blog"
          href="/blog" linkLabel="All articles" />
        <div className="grid gap-5 md:grid-cols-3">
          {[...blogPosts].slice(-3).reverse().map((g, i) => (
            <Link key={g.slug} href={articleHref(g.slug)} className={`card group io block ${i === 0 ? "md:col-span-1" : ""}`}>
              <Photo imageKey={g.imageKey || g.category} alt={`${g.title} travel photography`} className={i === 0 ? "h-60" : "h-44"} credit={i === 0} />
              <div className="p-6">
                <p className="eyebrow">{g.category.replace(/-/g, " ")}</p>
                <h3 className="font-display mt-2 text-2xl font-bold group-hover:text-[var(--teal-dark)]">{g.title}</h3>
                <p className="mt-2 line-clamp-3 leading-relaxed text-[var(--muted)]">{g.excerpt}</p>
                <p className="mt-3 text-xs font-semibold text-[var(--teal-dark)]">Travelling Editorial Team | {g.readingMinutes} minute read, {g.published}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 17 Newsletter */}
      <section className="wrap pb-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[var(--teal)] to-[var(--ink)] p-8 text-white md:p-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumb(imageFor("bucket-list"), 1280)} alt="Hot air balloons over Cappadocia at sunrise" className="absolute inset-0 h-full w-full object-cover opacity-35" loading="lazy" decoding="async" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[rgba(7,24,38,.75)] to-transparent" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow !text-amber-200">Newsletter</p>
              <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">One thoughtful travel email, weekly</h2>
              <p className="mt-3 leading-relaxed text-white/85">
                Destination ideas, seasonal picks and practical planning guidance. No spam, no sold data,
                and we will tell you plainly when sending goes live.
              </p>
            </div>
            <NewsletterForm dark />
          </div>
        </div>
      </section>
      {/* 18 Footer renders in the root layout */}
    </>
  );
}
