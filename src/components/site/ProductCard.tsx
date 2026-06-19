import { Link } from "@tanstack/react-router";
import { Eye, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group">
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="relative block overflow-hidden rounded-3xl bg-[var(--champagne)]"
      >
        <div className="aspect-[4/5] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
        </div>

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground backdrop-blur">
            {product.badge}
          </span>
        )}

        <div className="absolute inset-x-3 bottom-3 flex translate-y-3 gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <button className="glass flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-medium">
            <Eye className="h-3.5 w-3.5" /> Quick View
          </button>
          <button className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-foreground px-3 py-2.5 text-xs font-medium text-background">
            <ShoppingBag className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        <div className="min-w-0">
          <h3 className="font-serif text-lg leading-tight text-foreground">
            {product.name}
          </h3>
          <p className="mt-1 truncate text-xs text-muted-foreground">
            {product.texture} · {product.lengths[0]}″–{product.lengths.at(-1)}″
          </p>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-sm font-medium text-foreground">${product.price}</div>
          <div className="text-[10px] uppercase tracking-widest text-[var(--gold)]">
            ★ {product.rating}
          </div>
        </div>
      </div>
    </article>
  );
}
