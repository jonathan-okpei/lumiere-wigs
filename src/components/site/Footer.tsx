import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Mail } from "lucide-react";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border/60 bg-[var(--ivory)]">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-serif text-3xl">{SITE.brand}</div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {SITE.tagline}. Premium human-hair wigs, crafted to feel like your own.
            </p>
            <div className="mt-5 flex gap-2">
              <a href={SITE.instagram} aria-label="Instagram" className="rounded-full border border-border p-2.5 transition hover:border-[var(--gold)] hover:text-[var(--gold)]">
                <Instagram className="h-4 w-4" />
              </a>
              <a href={SITE.facebook} aria-label="Facebook" className="rounded-full border border-border p-2.5 transition hover:border-[var(--gold)] hover:text-[var(--gold)]">
                <Facebook className="h-4 w-4" />
              </a>
              <a href={`mailto:${SITE.email}`} aria-label="Email" className="rounded-full border border-border p-2.5 transition hover:border-[var(--gold)] hover:text-[var(--gold)]">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="eyebrow !text-foreground">Shop</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/shop" className="hover:text-foreground">All Wigs</Link></li>
              <li><Link to="/collections" className="hover:text-foreground">Collections</Link></li>
              <li><Link to="/new-arrivals" className="hover:text-foreground">New Arrivals</Link></li>
              <li><Link to="/best-sellers" className="hover:text-foreground">Best Sellers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="eyebrow !text-foreground">Care</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/faqs" className="hover:text-foreground">FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
              <li><Link to="/about" className="hover:text-foreground">Shipping policy</Link></li>
              <li><Link to="/about" className="hover:text-foreground">Returns & exchanges</Link></li>
              <li><Link to="/about" className="hover:text-foreground">Privacy policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="eyebrow !text-foreground">Atelier Letters</h4>
            <p className="mt-4 text-sm text-muted-foreground">
              Quiet drops, styling rituals, and early access — straight to your inbox.
            </p>
            <form className="mt-4 flex overflow-hidden rounded-full border border-border bg-background">
              <input
                type="email"
                placeholder="your@email.com"
                className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm outline-none"
              />
              <button className="bg-foreground px-4 text-xs font-medium text-background hover:bg-foreground/85">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE.brand}. All rights reserved.</p>
          <p>Crafted with care · {SITE.whatsappDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
