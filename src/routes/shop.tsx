import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { ChevronDown, SlidersHorizontal, Star } from "lucide-react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { waLink } from "@/lib/site";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Luxury Wigs — Lumière" },
      { name: "description", content: "Browse Lumière's full atelier collection of human-hair wigs — HD lace, glueless, curly, straight, and bob." },
    ],
  }),
  component: ShopPage,
});

const filters = [
  { name: "Wig Type", options: ["Lace Front", "Glueless", "HD Lace", "Closure"] },
  { name: "Length", options: ['10"', '14"', '18"', '22"', '26"', '30"'] },
  { name: "Texture", options: ["Straight", "Body Wave", "Deep Wave", "Curly", "Kinky"] },
  { name: "Price", options: ["Under $400", "$400 – $600", "$600+"] },
  { name: "Color", options: ["Natural Black", "Brown", "Honey Blonde", "Custom"] },
  { name: "Availability", options: ["In stock", "Pre-order"] },
];

function ShopPage() {
  const [open, setOpen] = useState<string | null>("Wig Type");
  const [sort, setSort] = useState("Featured");
  const sorted = useMemo(() => {
    const arr = [...products];
    if (sort === "Price ↑") arr.sort((a, b) => a.price - b.price);
    if (sort === "Price ↓") arr.sort((a, b) => b.price - a.price);
    if (sort === "Top Rated") arr.sort((a, b) => b.rating - a.rating);
    return arr;
  }, [sort]);

  return (
    <>
      <section className="bg-[var(--champagne)]/40 pb-12 pt-36 sm:pt-44">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="eyebrow">The Shop</span>
          <h1 className="mt-4 font-serif text-5xl sm:text-7xl">Curated, never compromised.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Every silhouette in our atelier is hand-tied from 100% human hair and finished to editorial standard.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium">
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </div>
            <div className="space-y-2 rounded-3xl border border-border/60 bg-card p-3">
              {filters.map((f) => {
                const isOpen = open === f.name;
                return (
                  <div key={f.name} className="overflow-hidden rounded-2xl">
                    <button
                      onClick={() => setOpen(isOpen ? null : f.name)}
                      className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-medium hover:bg-[var(--blush)]/40"
                    >
                      {f.name}
                      <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && (
                      <ul className="animate-fade-in space-y-1 px-3 pb-3 pt-1">
                        {f.options.map((o) => (
                          <li key={o}>
                            <label className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-foreground hover:bg-[var(--ivory)]">
                              <input type="checkbox" className="accent-[var(--gold)]" />
                              {o}
                            </label>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
              <p className="text-sm text-muted-foreground">{sorted.length} pieces</p>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Sort:</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm">
                  <option>Featured</option>
                  <option>Top Rated</option>
                  <option>Price ↑</option>
                  <option>Price ↓</option>
                </select>
              </div>
            </div>
            <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
              {sorted.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <ShopTestimonials />
      <ShopCTA />
    </>
  );
}

function ShopTestimonials() {
  const reviews = [
    { name: "Noor F.", text: "The HD lace is unreal — invisible on my skin." },
    { name: "Imani T.", text: "Glueless install in under 10 minutes. I'm obsessed." },
    { name: "Camille B.", text: "I get stopped weekly asking where I got it." },
  ];
  return (
    <section className="bg-[var(--blush)]/35 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-2xl bg-card p-6">
              <div className="flex gap-0.5 text-[var(--gold)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-3 font-serif text-lg">"{r.text}"</p>
              <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">{r.name} · Verified</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShopCTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="rounded-3xl bg-gradient-to-br from-[var(--ivory)] to-[var(--champagne)] p-10 text-center sm:p-16">
        <span className="eyebrow">Not sure which?</span>
        <h3 className="mt-3 font-serif text-3xl sm:text-4xl">Speak with a Lumière stylist.</h3>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Free 1:1 consultation over WhatsApp — we'll help you find the perfect texture, length, and cap.
        </p>
        <a href={waLink()} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#1ebe5b]">
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}
