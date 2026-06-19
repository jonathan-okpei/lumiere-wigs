import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, Star, ArrowRight, Plus, Minus } from "lucide-react";
import { useState } from "react";
import heroVideo from "@/assets/hero.mp4.asset.json";
import wig2 from "@/assets/wig2.jpg.asset.json";
const heroImg = wig2.url;
import craftImg from "@/assets/craft.jpg";
import { products, collections } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { waLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lumière — Luxury Human Hair Wigs, Crafted by Hand" },
      {
        name: "description",
        content:
          "Discover Lumière: 100% human-hair wigs with HD lace, glueless fits, and editorial finish. Free worldwide shipping & 14-day returns.",
      },
      { property: "og:title", content: "Lumière — Luxury Human Hair Wigs" },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedCollections />
      <BestSellers />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <InstagramGallery />
      <FAQ />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <video
          src={heroVideo.url}
          poster={heroImg}
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-6 pb-24 pt-40 sm:justify-center sm:pb-32">
        <div className="max-w-2xl animate-fade-up">
          <span className="eyebrow inline-flex items-center gap-2 text-white/85">
            New Atelier Collection · F/W 26
          </span>
          <h1 className="mt-5 font-serif text-5xl leading-[0.95] text-white sm:text-7xl lg:text-[5.5rem]">
            Hair that feels<br />
            <em className="font-normal italic text-[var(--gold)] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">unmistakably</em> yours.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
            Hand-crafted human-hair wigs in HD lace and glueless silhouettes —
            engineered for comfort, finished like couture.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-medium text-foreground shadow-[var(--shadow-soft)] transition hover:bg-white/90"
            >
              Shop Wigs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={waLink("Hi! I'd like to book a consultation.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Book a Consultation
            </a>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/70 sm:flex">
          <span>Scroll</span>
          <div className="relative h-10 w-px overflow-hidden bg-white/25">
            <span className="animate-scroll-hint absolute inset-x-0 top-0 h-3 bg-[var(--gold)]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "100% Virgin Human Hair",
    "HD Lace Couture",
    "Worldwide Shipping",
    "Glueless Comfort Fit",
    "14-Day Returns",
    "Hand-Tied Atelier",
  ];
  return (
    <div className="border-y border-border/60 bg-[var(--champagne)]/40">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-2 px-6 py-4 text-xs uppercase tracking-[0.25em] text-foreground/65">
        {items.map((i, idx) => (
          <span key={i} className="flex items-center gap-3">
            {idx > 0 && <span className="hidden h-1 w-1 rounded-full bg-[var(--gold)] sm:inline-block" />}
            {i}
          </span>
        ))}
      </div>
    </div>
  );
}

function FeaturedCollections() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <header className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="eyebrow">The Atelier</span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Curated Collections</h2>
        </div>
        <Link to="/collections" className="group inline-flex items-center gap-2 text-sm font-medium text-foreground/75 hover:text-foreground">
          Explore all
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </header>

      <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
        {collections.map((c, i) => (
          <Link
            key={c.slug}
            to="/collections"
            className={`group relative overflow-hidden rounded-3xl ${
              i === 0 ? "md:col-span-2 md:row-span-2" : ""
            }`}
          >
            <div className={`relative ${i === 0 ? "aspect-[4/5] md:aspect-[5/6]" : "aspect-[4/5]"}`}>
              <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="text-[10px] uppercase tracking-[0.25em] text-white/75">{c.count} styles</div>
              <h3 className="mt-1 font-serif text-2xl text-white sm:text-3xl">{c.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function BestSellers() {
  return (
    <section className="bg-[var(--blush)]/35 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <header className="mb-12 max-w-xl">
          <span className="eyebrow">Loved by Thousands</span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Best Sellers</h2>
          <p className="mt-3 text-muted-foreground">
            Our most-requested silhouettes — restocked monthly, never compromised.
          </p>
        </header>

        <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const items = [
    { icon: HandHeart, title: "100% Human Hair", text: "Ethically sourced, single-donor virgin hair." },
    { icon: Sparkles, title: "Premium Craftsmanship", text: "Hand-tied lace by master atelier artisans." },
    { icon: ShieldCheck, title: "Beginner-Friendly", text: "Glueless caps, pre-plucked, ready in minutes." },
    { icon: Truck, title: "Worldwide Shipping", text: "Free express delivery on orders over $300." },
    { icon: CreditCard, title: "Secure Payments", text: "256-bit encryption, all major cards & Klarna." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <header className="mx-auto mb-14 max-w-2xl text-center">
        <span className="eyebrow">Why Lumière</span>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">A standard you can feel.</h2>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="group rounded-3xl border border-border/60 bg-card p-6 transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--champagne)] text-[var(--taupe)] transition group-hover:bg-[var(--gold)] group-hover:text-white">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-serif text-xl">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", title: "Choose Your Wig", text: "Browse curated silhouettes or chat with a stylist." },
    { n: "02", title: "Customize", text: "Pick length, color, cap size, lace type, and finishing." },
    { n: "03", title: "Receive & Wear", text: "Pre-styled, pre-plucked, ready straight from the box." },
  ];
  return (
    <section className="bg-[var(--ivory)]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:items-center">
        <div className="relative overflow-hidden rounded-3xl">
          <img src={craftImg} alt="Lumière atelier craftsmanship" loading="lazy" className="aspect-[5/6] w-full object-cover" />
          <div className="absolute bottom-4 left-4 right-4 glass rounded-2xl px-5 py-4">
            <div className="eyebrow">Atelier</div>
            <p className="mt-1 font-serif text-lg">Each cap hand-tied over 40+ hours.</p>
          </div>
        </div>

        <div>
          <span className="eyebrow">The Process</span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">From atelier to mirror.</h2>
          <ol className="mt-10 space-y-6">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-5 border-b border-border/60 pb-6 last:border-0">
                <div className="font-serif text-3xl text-[var(--gold)]">{s.n}</div>
                <div>
                  <h3 className="font-serif text-xl">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Amara K.", text: "The most natural wig I've owned in 10 years. The HD lace truly disappears.", rating: 5 },
    { name: "Priya R.", text: "I wore it straight out of the box to a wedding. Zero adjustments needed.", rating: 5 },
    { name: "Sienna L.", text: "Worth every cent. Feels weightless, looks like it grew from my scalp.", rating: 5 },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <header className="mx-auto mb-14 max-w-2xl text-center">
        <span className="eyebrow">Loved by Lumière Women</span>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Stories that stay with us.</h2>
      </header>
      <div className="grid gap-5 md:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.name} className="rounded-3xl border border-border/60 bg-card p-7 transition hover:shadow-[var(--shadow-soft)]">
            <div className="flex gap-0.5 text-[var(--gold)]">
              {Array.from({ length: r.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-5 font-serif text-xl leading-snug text-foreground">"{r.text}"</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--blush)] font-serif text-foreground">
                {r.name[0]}
              </div>
              <div>
                <div className="text-sm font-medium">{r.name}</div>
                <div className="text-xs text-muted-foreground">Verified customer</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function InstagramGallery() {
  const imgs = [
    "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600",
    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600",
    "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600",
    "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600",
    "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600",
  ];
  return (
    <section className="bg-[var(--champagne)]/35 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">@lumiere.hair</span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Shop the feed</h2>
          </div>
          <a href="https://instagram.com" className="text-sm font-medium hover:text-[var(--gold)]">Follow on Instagram →</a>
        </header>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {imgs.map((src, i) => (
            <a key={i} href="https://instagram.com" className="group relative aspect-square overflow-hidden rounded-2xl">
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/30" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "How should I care for my Lumière wig?", a: "Wash every 8–10 wears with sulfate-free shampoo, condition mid-lengths to ends, air-dry on a stand, and store in the silk pouch provided." },
    { q: "What's your shipping timeline?", a: "Ready-to-ship pieces leave the atelier within 48 hours. Custom orders take 7–14 business days. Free express worldwide on orders over $300." },
    { q: "Can I customize a wig?", a: "Absolutely. Bleached knots, baby hairs, custom coloring, and bespoke cap sizing are all available at checkout or via consultation." },
    { q: "What's the return policy?", a: "Unopened, untried pieces can be returned within 14 days for a full refund. Custom orders are final sale but always quality-guaranteed." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
      <header className="mb-10 text-center">
        <span className="eyebrow">Frequently Asked</span>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Good to know.</h2>
      </header>
      <div className="space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="overflow-hidden rounded-2xl border border-border/60 bg-card">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-serif text-lg">{f.q}</span>
                {isOpen ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}
              </button>
              {isOpen && (
                <div className="animate-fade-in px-6 pb-5 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-8 text-center">
        <Link to="/faqs" className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-[var(--gold)]">
          See all FAQs <ChevronDown className="h-4 w-4 -rotate-90" />
        </Link>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="mx-auto max-w-7xl px-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[var(--champagne)] via-[var(--blush)] to-[var(--nude)] p-12 sm:p-20">
        <div className="relative max-w-2xl">
          <span className="eyebrow">Ready when you are</span>
          <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-6xl">
            Begin your<br /><em className="italic text-[var(--taupe)]">Lumière</em> moment.
          </h2>
          <p className="mt-4 text-foreground/75">
            Free worldwide shipping. 14-day returns. A stylist on call whenever you need.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="rounded-full bg-foreground px-7 py-4 text-sm font-medium text-background hover:bg-foreground/85">
              Shop Now
            </Link>
            <a href={waLink()} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-7 py-4 text-sm font-medium text-white hover:bg-[#1ebe5b]">
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-12 h-80 w-80 rounded-full bg-[var(--gold)]/20 blur-3xl" />
      </div>
    </section>
  );
}
