import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs — Lumière" },
      { name: "description", content: "Everything to know about Lumière human-hair wigs: care, shipping, returns, customization." },
    ],
  }),
  component: FAQPage,
});

const groups = [
  {
    title: "Wig Care",
    items: [
      { q: "How often should I wash my wig?", a: "Every 8–10 wears or every 2 weeks. Use sulfate-free shampoo and avoid the cap." },
      { q: "Can I style with heat?", a: "Yes — our human hair tolerates up to 350°F. Always use a heat protectant." },
      { q: "How do I store it?", a: "On a wig stand in the silk pouch we provide. Keep out of direct sunlight." },
    ],
  },
  {
    title: "Shipping",
    items: [
      { q: "How long does shipping take?", a: "Ready-to-ship: 2–4 business days. Custom: 7–14 days. Express free on orders over $300." },
      { q: "Do you ship worldwide?", a: "Yes — to 80+ countries with full tracking and duties-paid options." },
    ],
  },
  {
    title: "Custom Orders",
    items: [
      { q: "Can I request a custom color?", a: "Absolutely. Add a consultation at checkout or message us on WhatsApp." },
      { q: "Can I get a custom cap size?", a: "Yes — XS through XL, with adjustable straps and combs available." },
    ],
  },
  {
    title: "Returns & Exchanges",
    items: [
      { q: "What's your return policy?", a: "Unopened pieces returnable within 14 days. Custom items are final sale." },
      { q: "What if my wig arrives damaged?", a: "Reach out within 48 hours — we'll replace it immediately at no cost." },
    ],
  },
];

function FAQPage() {
  return (
    <section className="pb-24 pt-36 sm:pt-44">
      <div className="mx-auto max-w-3xl px-6">
        <header className="mb-12 text-center">
          <span className="eyebrow">Help Centre</span>
          <h1 className="mt-4 font-serif text-5xl sm:text-6xl">Questions, answered.</h1>
        </header>
        <div className="space-y-12">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="font-serif text-2xl">{g.title}</h2>
              <Accordion items={g.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mt-5 space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className="overflow-hidden rounded-2xl border border-border/60 bg-card">
            <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
              <span className="font-medium">{it.q}</span>
              {isOpen ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}
            </button>
            {isOpen && <div className="animate-fade-in px-6 pb-5 text-sm leading-relaxed text-muted-foreground">{it.a}</div>}
          </div>
        );
      })}
    </div>
  );
}
