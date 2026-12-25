import Link from "next/link";
import { SearchBox } from "@/components/client";

export default function NotFound() {
  return (
    <section className="wrap py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="font-display mt-3 text-5xl font-bold">This journey took a wrong turn</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--muted)]">
        The page you are looking for does not exist or has moved. Search Travelling or start from a popular destination.
      </p>
      <div className="mx-auto mt-8 max-w-xl text-left"><SearchBox /></div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Go home</Link>
        <Link href="/destinations" className="btn btn-outline">Explore destinations</Link>
        <Link href="/travel-tools/itinerary-builder" className="btn btn-outline">Start planning</Link>
      </div>
    </section>
  );
}
