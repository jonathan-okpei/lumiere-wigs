import { createFileRoute, Link } from "@tanstack/react-router";
import { collections } from "@/lib/products";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — Lumière" },
      { name: "description", content: "Editorial collections of human-hair wigs: lace front, glueless, HD lace, curly, straight, and bob." },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <section className="pb-24 pt-36 sm:pt-44">
      <div className="mx-auto max-w-7xl px-6">
        <header className="mb-12 max-w-2xl">
          <span className="eyebrow">Collections</span>
          <h1 className="mt-4 font-serif text-5xl sm:text-6xl">Six worlds. One atelier.</h1>
          <p className="mt-4 text-muted-foreground">
            Each collection is curated around a silhouette, a feeling, and a finish.
          </p>
        </header>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <Link key={c.slug} to="/shop" className="group relative block overflow-hidden rounded-3xl">
              <div className="aspect-[4/5]">
                <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="text-[10px] uppercase tracking-[0.25em] opacity-80">{c.count} styles</div>
                <h2 className="mt-1 font-serif text-3xl">{c.name}</h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
