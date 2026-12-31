import Link from "next/link";
import type { Hub, Article } from "@/data/types";
import { countries, cities } from "@/data/destinations";
import { itineraries } from "@/data/itineraries";
import { Breadcrumbs, PageHero, DestCard, FaqBlock, ListBlock, ChipRow, SectionHead, JsonLd, Photo } from "./ui";
import { NewsletterForm } from "./client";
import { SITE, titleCase } from "@/lib/site";
import { imageFor } from "@/lib/images";

export function HubIndex({ eyebrow, title, copy, base, hubs, extra }: {
  eyebrow: string; title: string; copy: string; base: string; hubs: Hub[]; extra?: React.ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} copy={copy} imageKey={base.replace(/\//g, "-")} />
      <Breadcrumbs items={[{ label: title }]} />
      <section className="wrap py-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hubs.map((h, i) => (
            <Link key={h.slug} href={`${base}/${h.slug}`} className={`card group io block ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <Photo imageKey={h.slug} alt={`${h.title} travel photography`} className="h-44" />
              <div className="p-6">
                <p className="eyebrow">{eyebrow}</p>
                <h2 className="font-display mt-2 text-2xl font-bold group-hover:text-[var(--teal-dark)]">{h.title}</h2>
                <p className="mt-2 leading-relaxed text-[var(--muted)]">{h.tagline}</p>
                <p className="mt-4 font-semibold text-[var(--teal-dark)]">Explore <span aria-hidden="true">-&gt;</span></p>
              </div>
            </Link>
          ))}
        </div>
        {extra}
      </section>
    </>
  );
}

function relatedCities(slug: string) {
  const byStyle = cities.filter((c) => c.styles.includes(slug));
  if (byStyle.length >= 3) return byStyle.slice(0, 6);
  const seed = slug.split("").reduce((a, ch) => a + ch.charCodeAt(0), 0) % Math.max(1, cities.length - 6);
  return [...byStyle, ...cities.slice(seed, seed + 6)].filter((c, i, arr) => arr.indexOf(c) === i).slice(0, 6);
}

export function HubDetail({ hub, base, parentLabel, parentHref, children }: {
  hub: Hub; base: string; parentLabel: string; parentHref: string; children?: React.ReactNode;
}) {
  const related = relatedCities(hub.slug);
  const relatedItin = itineraries.slice(0, 3);
  return (
    <>
      <PageHero eyebrow={parentLabel} title={hub.title} copy={hub.tagline} imageKey={hub.slug} />
      <Breadcrumbs items={[{ label: parentLabel, href: parentHref }, { label: hub.title }]} />
      <article className="wrap grid gap-12 py-10 lg:grid-cols-[1fr_340px]">
        <div className="prose-t">
          {hub.intro.map((p) => <p key={p.slice(0, 40)} className="text-lg">{p}</p>)}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <ListBlock title="Highlights" items={hub.highlights} />
            <ListBlock title="Expert advice" items={hub.tips} />
          </div>
          {children}
          <div className="mt-10">
            <h2 className="font-display mb-4 text-2xl font-bold">Keep planning</h2>
            <ChipRow items={[
              { label: "Itinerary builder", href: "/travel-tools/itinerary-builder" },
              { label: "Budget calculator", href: "/travel-tools/travel-budget-calculator" },
              { label: "Packing checklist", href: "/travel-tools/packing-checklist" },
              { label: "When to visit", href: "/when-to-visit" },
              { label: "Visa and entry", href: "/visa-travel-requirements" },
              { label: "All destinations", href: "/destinations" },
            ]} />
          </div>
        </div>
        <aside className="space-y-6">
          <figure className="io overflow-hidden rounded-3xl">
            <Photo imageKey={hub.slug} alt={`${hub.title} travel photography`} className="h-56" credit />
          </figure>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Related itineraries</h2>
            <ul className="mt-3 space-y-3">
              {relatedItin.map((i) => (
                <li key={i.slug}><Link href={`/itineraries/${i.slug}`} className="font-semibold hover:text-[var(--teal-dark)]">{i.title}</Link>
                  <span className="block text-sm text-[var(--muted)]">{i.durationDays} days, {i.travellerType}</span></li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Countries to pair with this</h2>
            <div className="mt-3"><ChipRow items={countries.slice(0, 6).map((c) => ({ label: c.name, href: `/destinations/countries/${c.slug}` }))} /></div>
          </div>
        </aside>
      </article>
      <section className="wrap pb-4">
        <SectionHead eyebrow="Featured destinations" title={`Places that suit ${hub.title.toLowerCase()}`} href="/destinations" linkLabel="All destinations" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((c) => (
            <DestCard key={c.slug} href={`/destinations/cities/${c.slug}`} name={c.name} place={c.countryName}
              tagline={c.tagline} gradient={c.gradient} meta={`Best: ${c.bestTime}`} />
          ))}
        </div>
      </section>
      <FaqBlock faqs={hub.faqs} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: hub.title, description: hub.tagline, url: `${SITE.url}${base}/${hub.slug}` }} />
    </>
  );
}

function headingId(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
}

export function ArticlePage({ article, base, parentLabel, parentHref, related, categoryLabel, categoryHref }: {
  article: Article; base: string; parentLabel: string; parentHref: string; related: Article[]; categoryLabel?: string; categoryHref?: string;
}) {
  const destLinks = article.relatedDestinations.map((slug) => {
    const city = cities.find((c) => c.slug === slug);
    if (city) return { label: city.name, href: `/destinations/cities/${slug}` };
    const country = countries.find((c) => c.slug === slug);
    if (country) return { label: country.name, href: `/destinations/countries/${slug}` };
    return { label: titleCase(slug), href: "/destinations" };
  });
  return (
    <>
      <PageHero eyebrow={`${parentLabel} | ${titleCase(article.category)}`} title={article.title} copy={article.excerpt} imageKey={article.imageKey || article.category} />
      <Breadcrumbs items={[{ label: parentLabel, href: parentHref }, { label: categoryLabel || titleCase(article.category), href: categoryHref || `${base}/${article.category}` }, { label: article.title }]} />
      <article className="wrap grid gap-12 py-10 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="mb-6 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--muted)]">
            <span>By the <strong className="text-[var(--ink)]">Travelling Editorial Team</strong></span>
            <span>Published {article.published}</span>
            <span>Updated {article.updated}</span>
            <span>{article.readingMinutes} minute read</span>
          </p>
          <figure className="io mb-8 overflow-hidden rounded-3xl">
            <Photo imageKey={article.imageKey || article.category} alt={imageFor(article.imageKey || article.category).alt} className="h-72 md:h-96" credit eager width={1280} />
          </figure>
          <p className="text-xl leading-relaxed">{article.intro}</p>
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <div className="mt-6 rounded-3xl bg-white p-6">
              <h2 className="font-display text-xl font-bold">Key takeaways</h2>
              <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
                {article.keyTakeaways.map((t) => <li key={t.slice(0, 40)}>{t}</li>)}
              </ul>
            </div>
          )}
          <nav aria-label="Table of Contents" className="mt-6">
            <details className="toc-dropdown card p-6">
              <summary>
                <span className="font-display text-xl font-bold">Table of Contents</span>
                <span className="toc-arrow" aria-hidden="true">&#9662;</span>
              </summary>
              <ol className="mt-3 list-decimal space-y-2 pl-5">
                {article.sections.map((sec) => (
                  <li key={sec.heading}><a className="hover:text-[var(--teal-dark)]" href={`#${headingId(sec.heading)}`}>{sec.heading}</a></li>
                ))}
                {article.faqs && article.faqs.length > 0 && (
                  <li>
                    <a className="hover:text-[var(--teal-dark)]" href="#frequently-asked-questions">Frequently asked questions</a>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                      {article.faqs.map((f) => (
                        <li key={f.q}><a className="hover:text-[var(--teal-dark)]" href={`#${headingId(f.q)}`}>{f.q}</a></li>
                      ))}
                    </ul>
                  </li>
                )}
              </ol>
            </details>
          </nav>
          {article.sections.map((s) => (
            <section key={s.heading} id={headingId(s.heading)} className="mt-10">
              <h2 className="font-display text-3xl font-bold">{s.heading}</h2>
              <div className="prose-t mt-4">{s.body.map((p) => p.startsWith("- ") ? <ul key={p.slice(0, 40)} className="list-disc space-y-1 pl-6">{p.split("\n").map((li) => <li key={li.slice(0, 40)}>{li.replace(/^- /, "")}</li>)}</ul> : <p key={p.slice(0, 40)}>{p}</p>)}{s.table && (<div className="table-wrap"><table><caption>{s.table.caption}</caption><thead><tr>{s.table.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, j) => j === 0 ? <th key={c} scope="row">{c}</th> : <td key={c}>{c}</td>)}</tr>)}</tbody></table></div>)}</div>
            </section>
          ))}
          {article.faqs && article.faqs.length > 0 && (
            <section id="frequently-asked-questions" className="mt-12">
              <h2 className="font-display text-3xl font-bold">Frequently asked questions</h2>
              <div className="mt-4 space-y-4">
                {article.faqs.map((f) => (
                  <details key={f.q} id={headingId(f.q)} className="faq rounded-3xl bg-white p-6">
                    <summary className="font-display text-lg font-bold"><span>{f.q}</span><span className="faq-icon" aria-hidden="true"></span></summary>
                    <p className="mt-2 leading-relaxed text-[var(--muted)]">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
          <div className="mt-12 rounded-3xl bg-white p-6">
            <h2 className="font-display text-xl font-bold">Sources and verification</h2>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">
              This guide is general planning guidance reviewed by the Travelling Editorial Team on {article.updated}.
              Rules, hours and prices change, so confirm changing details with official sources before you travel.
              See our <Link className="font-semibold text-[var(--teal-dark)] underline" href="/fact-checking-policy">fact-checking policy</Link>.
            </p>
            {article.sources && article.sources.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-6">
                {article.sources.map((src) => (
                  <li key={src.url}><a className="font-semibold text-[var(--teal-dark)] underline" href={src.url} target="_blank" rel="noopener noreferrer">{src.label}</a></li>
                ))}
              </ul>
            )}
            <div className="mt-4"><ChipRow items={[...destLinks, ...(article.internalLinks || [])]} /></div>
          </div>
          <div className="mt-8 rounded-3xl bg-[var(--ink)] p-6 text-white">
            <h2 className="font-display text-2xl font-bold">Travel smarter, every week</h2>
            <p className="mb-4 mt-2 text-white/75">Destination ideas and practical planning guidance, no spam.</p>
            <NewsletterForm dark />
          </div>
        </div>
        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Related reading</h2>
            <ul className="mt-3 space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={r.slug.startsWith("/") ? r.slug : `${base}/${r.slug}`} className="group flex items-center gap-3">
                    <Photo imageKey={r.imageKey || r.category} alt={`${r.title} travel photography`} className="h-14 w-20 shrink-0 rounded-xl" width={640} />
                    <span><span className="font-semibold group-hover:text-[var(--teal-dark)]">{r.title}</span>
                    <span className="block text-sm text-[var(--muted)]">{r.readingMinutes} minute read</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Plan with our tools</h2>
            <div className="mt-3"><ChipRow items={[
              { label: "Itinerary builder", href: "/travel-tools/itinerary-builder" },
              { label: "Budget calculator", href: "/travel-tools/travel-budget-calculator" },
              { label: "Packing checklist", href: "/travel-tools/packing-checklist" },
            ]} /></div>
          </div>
        </aside>
      </article>
{article.faqs && article.faqs.length > 0 && (
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }} />
      )}
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url + "/" },
          { "@type": "ListItem", position: 2, name: parentLabel, item: SITE.url + parentHref },
          { "@type": "ListItem", position: 3, name: categoryLabel || titleCase(article.category), item: SITE.url + (categoryHref || `${base}/${article.category}`) },
          { "@type": "ListItem", position: 4, name: article.title, item: `${SITE.url}${base}/${article.slug}` },
        ],
      }} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": base === "/blog" ? "BlogPosting" : "Article",
        headline: article.title, description: article.excerpt, datePublished: article.published, dateModified: article.updated,
        author: { "@type": "Organization", name: "Travelling Editorial Team" },
        publisher: { "@type": "Organization", name: "Travelling" },
        mainEntityOfPage: `${SITE.url}${base}/${article.slug}`,
      }} />
    </>
  );
}
