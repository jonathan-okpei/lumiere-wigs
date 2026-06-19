import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

const links = [
  { to: "/shop", label: "Shop Wigs" },
  { to: "/collections", label: "Collections" },
  { to: "/new-arrivals", label: "New Arrivals" },
  { to: "/best-sellers", label: "Best Sellers" },
  { to: "/about", label: "About" },
  { to: "/faqs", label: "FAQs" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/40 px-4 py-2.5 transition-all duration-500 sm:px-6 ${
          scrolled
            ? "glass shadow-[var(--shadow-soft)]"
            : "bg-white/30 backdrop-blur-md"
        }`}
      >
        <Link to="/" className="flex items-center gap-2">
          <span className="font-serif text-2xl tracking-tight text-foreground">
            {SITE.brand}
          </span>
          <span className="hidden h-1.5 w-1.5 rounded-full bg-[var(--gold)] sm:inline-block" />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="text-sm font-medium text-foreground/75 transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={waLink("Hi! I'd like to book a consultation.")}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-foreground/15 px-4 py-2 text-xs font-medium text-foreground/80 transition hover:border-foreground/40 hover:text-foreground md:inline-flex"
          >
            Book a Consultation
          </a>
          <Link
            to="/shop"
            className="hidden items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition hover:bg-foreground/85 md:inline-flex"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> Shop Wigs
          </Link>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="rounded-full p-2 text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="animate-fade-in mx-auto mt-2 max-w-7xl rounded-3xl border border-white/50 bg-white/80 p-4 shadow-[var(--shadow-luxe)] backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-foreground/80 transition hover:bg-[var(--blush)]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex gap-2 px-1">
              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full border border-foreground/15 px-4 py-2.5 text-center text-xs font-medium"
              >
                Consultation
              </a>
              <Link
                to="/shop"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full bg-foreground px-4 py-2.5 text-center text-xs font-medium text-background"
              >
                Shop Wigs
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
