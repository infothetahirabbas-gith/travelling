import Link from "next/link";
import type { Faq } from "@/data/types";
import { SaveButton } from "./client";
import { imageFor, thumb } from "@/lib/images";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="Travelling logo" width={38} height={38} className="rounded-xl" />
      <span className={`font-display text-2xl font-bold ${light ? "text-white" : "text-[var(--ink)]"}`}>
        Travelling
      </span>
    </span>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="wrap pt-6 text-sm text-[var(--muted)]">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li><Link href="/" className="hover:text-[var(--teal)] font-medium">Home</Link></li>
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <span aria-hidden="true">/</span>
            {it.href ? (
              <Link href={it.href} className="hover:text-[var(--teal)] font-medium">{it.label}</Link>
            ) : (
              <span aria-current="page" className="font-semibold text-[var(--ink)]">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHead({ eyebrow, title, copy, href, linkLabel }: {
  eyebrow: string; title: string; copy?: string; href?: string; linkLabel?: string;
}) {
  return (
    <div className="io mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">{title}</h2>
        {copy && <p className="mt-3 leading-relaxed text-[var(--muted)]">{copy}</p>}
      </div>
      {href && (
        <Link href={href} className="btn btn-outline !py-2.5 text-sm">
          {linkLabel || "View all"} <span aria-hidden="true">-&gt;</span>
        </Link>
      )}
    </div>
  );
}

export function Photo({ imageKey, alt, className = "h-44", credit = false, eager = false, width = 800 }: {
  imageKey?: string; alt?: string; className?: string; credit?: boolean; eager?: boolean; width?: 640 | 800 | 1280;
}) {
  const img = imageFor(imageKey);
  return (
    <div className={`photo ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={thumb(img, width)} alt={alt || img.alt} loading={eager ? "eager" : "lazy"} decoding="async" />
      {credit && <span className="photo-credit">Photo: {img.credit} ({img.license}) via Wikimedia Commons</span>}
    </div>
  );
}

export function Artwork({ gradient, label, tall = false, imageKey }: { gradient: [string, string]; label: string; tall?: boolean; imageKey?: string }) {
  void gradient;
  return <Photo imageKey={imageKey || label.toLowerCase().replace(/[^a-z0-9]+/g, "-")} alt={`${label} travel photography`} className={tall ? "h-64 md:h-80" : "h-44"} />;
}

export function DestCard({ href, name, place, tagline, gradient, meta, imageKey }: {
  href: string; name: string; place: string; tagline: string; gradient: [string, string]; meta?: string; imageKey?: string;
}) {
  void gradient;
  const slug = href.split("/").filter(Boolean).pop();
  return (
    <article className="card group io relative">
      <Link href={href} className="block">
        <div className="relative">
          <Photo imageKey={imageKey || slug} alt={`${name}, ${place} travel photography`} className="h-48" />
          <span className="absolute left-3 top-3 z-[2] rounded-full bg-black/45 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">{place}</span>
        </div>
        <div className="p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--amber)]">{place}</p>
          <h3 className="font-display mt-1 text-xl font-bold group-hover:text-[var(--teal-dark)]">{name}</h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">{tagline}</p>
          {meta && <p className="mt-3 text-xs font-semibold text-[var(--teal-dark)]">{meta}</p>}
        </div>
      </Link>
      <div className="absolute right-3 top-3"><SaveButton href={href} title={name} /></div>
    </article>
  );
}

export function FaqBlock({ faqs, title = "Frequently asked questions" }: { faqs: Faq[]; title?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="wrap py-12" aria-label={title}>
      <h2 className="font-display mb-6 text-3xl font-bold">{title}</h2>
      <div className="grid gap-3 md:grid-cols-2">
        {faqs.map((f) => (
          <details key={f.q} className="faq">
            <summary>{f.q}</summary>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ChipRow({ items }: { items: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => (
        <Link key={i.href + i.label} href={i.href} className="chip">{i.label}</Link>
      ))}
    </div>
  );
}

export function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-display mb-3 text-xl font-bold">{title}</h3>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i} className="flex gap-2.5 leading-relaxed text-[#2c3e47]">
            <span aria-hidden="true" className="mt-1 text-[var(--teal)]">&#10003;</span>{i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PageHero({ eyebrow, title, copy, gradient = ["#0b1d2a", "#0e7c7b"], imageKey }: {
  eyebrow: string; title: string; copy: string; gradient?: [string, string]; imageKey?: string;
}) {
  const img = imageFor(imageKey || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  return (
    <section className="relative overflow-hidden text-white" style={{ background: `linear-gradient(120deg, ${gradient[0]}, ${gradient[1]})` }}>
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumb(img, 1280)} alt={img.alt} className="kenburns h-full w-full object-cover" loading="eager" decoding="async" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[rgba(7,24,38,.88)] via-[rgba(7,24,38,.62)] to-[rgba(7,24,38,.25)]" />
      </div>
      <div className="wrap relative py-16 md:py-24">
        <p className="eyebrow reveal !text-amber-200">{eyebrow}</p>
        <h1 className="font-display reveal reveal-1 mt-3 max-w-3xl text-4xl font-bold leading-tight drop-shadow md:text-6xl">{title}</h1>
        <p className="reveal reveal-2 mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{copy}</p>
        <div className="gold-rule reveal reveal-3 mt-7 w-40" aria-hidden="true" />
      </div>
      <span className="photo-credit">Photo: {img.credit} ({img.license}) via Wikimedia Commons</span>
    </section>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
