import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/new-arrivals")({
  head: () => ({
    meta: [
      { title: "New Arrivals — Lumière" },
      { name: "description", content: "Fresh from the Lumière atelier: the latest human-hair wigs and limited drops." },
    ],
  }),
  component: () => {
    const list = Array.from(new Map(products.filter((p) => p.newArrival).concat(products).map((p) => [p.slug, p])).values());
    return (
      <section className="pb-24 pt-36 sm:pt-44">
        <div className="mx-auto max-w-7xl px-6">
          <header className="mb-12 max-w-2xl">
            <span className="eyebrow">Fresh from the Atelier</span>
            <h1 className="mt-4 font-serif text-5xl sm:text-6xl">New Arrivals</h1>
            <p className="mt-4 text-muted-foreground">Just landed — limited quantities, hand-finished this week.</p>
          </header>
          <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p, i) => <ProductCard key={p.slug + i} product={p} />)}
          </div>
        </div>
      </section>
    );
  },
});
