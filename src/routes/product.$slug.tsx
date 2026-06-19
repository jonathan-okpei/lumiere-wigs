import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, Truck, RotateCcw, BadgeCheck, ShoppingBag, Plus, Minus, Star } from "lucide-react";
import { getProduct, products, type Product } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { waLink } from "@/lib/site";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const p = getProduct(params.slug);
    return {
      meta: [
        { title: p ? `${p.name} — Lumière` : "Product — Lumière" },
        { name: "description", content: p?.tagline ?? "Luxury human-hair wig from Lumière." },
        ...(p ? [{ property: "og:image", content: p.image }] : []),
      ],
    };
  },
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center px-6 pt-32 text-center">
      <div>
        <h1 className="font-serif text-4xl">Piece not found</h1>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-foreground px-6 py-3 text-sm text-background">Back to shop</Link>
      </div>
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="flex min-h-screen items-center justify-center px-6 pt-32 text-center">
      <div>
        <h1 className="font-serif text-3xl">Something went wrong</h1>
        <p className="mt-3 text-sm text-muted-foreground">{error.message}</p>
        <button onClick={reset} className="mt-6 rounded-full bg-foreground px-6 py-3 text-sm text-background">Try again</button>
      </div>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const [active, setActive] = useState(0);
  const [len, setLen] = useState(product.lengths[Math.floor(product.lengths.length / 2)]);
  const [color, setColor] = useState(product.colors[0]);
  const [cap, setCap] = useState("Medium");
  const [lace, setLace] = useState("HD Lace");
  const [openCare, setOpenCare] = useState<string | null>("Maintenance");

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <section className="pt-32 sm:pt-40">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-3xl bg-[var(--champagne)]/50">
              <img src={product.gallery[active]} alt={product.name} className="aspect-[4/5] w-full object-cover transition hover:scale-105" />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.gallery.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`overflow-hidden rounded-2xl transition ${active === i ? "ring-2 ring-[var(--gold)]" : "opacity-70 hover:opacity-100"}`}
                >
                  <img src={src} alt="" className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:pt-4">
            {product.badge && (
              <span className="eyebrow inline-block rounded-full bg-[var(--blush)] px-3 py-1 !text-foreground">
                {product.badge}
              </span>
            )}
            <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">{product.name}</h1>
            <p className="mt-3 text-lg italic text-[var(--taupe)]">{product.tagline}</p>

            <div className="mt-5 flex items-center gap-4">
              <div className="flex items-center gap-1 text-[var(--gold)]">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                <span className="ml-1 text-sm font-medium text-foreground">{product.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">{product.reviews} reviews</span>
              <span className="text-xs uppercase tracking-widest text-green-700">● In stock</span>
            </div>

            <div className="mt-7 flex items-baseline gap-3">
              <span className="font-serif text-4xl">${product.price}</span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">{product.hairType}</span>
            </div>

            <div className="mt-8 space-y-6">
              <Option label={`Length: ${len}″`}>
                {product.lengths.map((l) => (
                  <button key={l} onClick={() => setLen(l)} className={`rounded-full border px-4 py-2 text-sm transition ${len === l ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground/40"}`}>
                    {l}″
                  </button>
                ))}
              </Option>

              <Option label={`Color: ${color.name}`}>
                {product.colors.map((c) => (
                  <button key={c.name} onClick={() => setColor(c)} title={c.name} className={`h-9 w-9 rounded-full border-2 transition ${color.name === c.name ? "border-[var(--gold)]" : "border-transparent"}`} style={{ background: c.hex }} />
                ))}
              </Option>

              <Option label={`Cap size: ${cap}`}>
                {["Small", "Medium", "Large"].map((c) => (
                  <button key={c} onClick={() => setCap(c)} className={`rounded-full border px-4 py-2 text-sm transition ${cap === c ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground/40"}`}>
                    {c}
                  </button>
                ))}
              </Option>

              <Option label={`Lace: ${lace}`}>
                {["HD Lace", "Transparent", "Swiss"].map((c) => (
                  <button key={c} onClick={() => setLace(c)} className={`rounded-full border px-4 py-2 text-sm transition ${lace === c ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground/40"}`}>
                    {c}
                  </button>
                ))}
              </Option>

              <div>
                <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Add-ons</div>
                <div className="mt-3 space-y-2">
                  {["Pre-plucked hairline (+$40)", "Baby hairs styled (+$25)", "Custom coloring (+$80)"].map((a) => (
                    <label key={a} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm hover:border-[var(--gold)]">
                      <input type="checkbox" className="accent-[var(--gold)]" />
                      {a}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button className="flex flex-1 items-center justify-center gap-2 rounded-full border border-foreground/20 bg-card px-6 py-4 text-sm font-medium transition hover:border-foreground">
                <ShoppingBag className="h-4 w-4" /> Add to Cart
              </button>
              <button className="flex-1 rounded-full bg-foreground px-6 py-4 text-sm font-medium text-background hover:bg-foreground/85">
                Buy Now
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: BadgeCheck, t: "100% Human Hair" },
                { icon: ShieldCheck, t: "Secure Payment" },
                { icon: Truck, t: "Free Shipping" },
                { icon: RotateCcw, t: "14-Day Returns" },
              ].map(({ icon: I, t }) => (
                <div key={t} className="flex flex-col items-center rounded-2xl border border-border/60 bg-card p-3 text-center">
                  <I className="h-4 w-4 text-[var(--gold)]" />
                  <div className="mt-1.5 text-[10px] uppercase tracking-widest text-muted-foreground">{t}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 space-y-3">
              {["Maintenance", "Washing", "Storage", "Video tutorials"].map((title) => {
                const isOpen = openCare === title;
                return (
                  <div key={title} className="overflow-hidden rounded-2xl border border-border/60 bg-card">
                    <button onClick={() => setOpenCare(isOpen ? null : title)} className="flex w-full items-center justify-between px-5 py-4 text-left">
                      <span className="font-serif text-lg">{title}</span>
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </button>
                    {isOpen && (
                      <div className="animate-fade-in px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                        Detailed {title.toLowerCase()} guidance from our atelier — included with every order.
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <a href={waLink(`Hi! I'd love to ask about ${product.name}.`)} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#25D366] hover:underline">
              Have a question? Chat on WhatsApp →
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[var(--ivory)] py-20 mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-3xl sm:text-4xl">Reviews</h2>
            <div className="text-sm text-muted-foreground">{product.reviews} verified · ★ {product.rating}</div>
          </header>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { n: "Layla A.", t: "Truly the most natural lace I've worn. Compliments daily." },
              { n: "Brielle M.", t: "Glueless install, no slip. The hair is butter-soft." },
              { n: "Ife O.", t: "Worth every dollar. Will be ordering a second." },
            ].map((r) => (
              <figure key={r.n} className="rounded-2xl bg-card p-6">
                <div className="flex gap-0.5 text-[var(--gold)]">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}</div>
                <p className="mt-3 font-serif text-lg leading-snug">"{r.t}"</p>
                <figcaption className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">{r.n} · Verified ✓</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <header className="mb-10">
          <span className="eyebrow">You may also love</span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Pairs beautifully with</h2>
        </header>
        <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </>
  );
}

function Option({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
