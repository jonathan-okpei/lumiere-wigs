import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/best-sellers")({
  head: () => ({
    meta: [
      { title: "Best Sellers — Lumière" },
      { name: "description", content: "Lumière's most-loved human-hair wigs, restocked monthly and ready to ship." },
    ],
  }),
  component: () => {
    const list = products.filter((p) => p.bestSeller);
    return (
      <section className="pb-24 pt-36 sm:pt-44">
        <div className="mx-auto max-w-7xl px-6">
          <header className="mb-12 max-w-2xl">
            <span className="eyebrow">Loved by Thousands</span>
            <h1 className="mt-4 font-serif text-5xl sm:text-6xl">Best Sellers</h1>
            <p className="mt-4 text-muted-foreground">The silhouettes our community keeps coming back to.</p>
          </header>
          <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>
    );
  },
});
