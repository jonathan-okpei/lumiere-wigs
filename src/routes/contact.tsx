import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Instagram, Facebook, MessageCircle } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Lumière" },
      { name: "description", content: "Reach Lumière by email, WhatsApp, or social. We respond within one business day." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <section className="pb-24 pt-36 sm:pt-44">
      <div className="mx-auto max-w-7xl px-6">
        <header className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow">Get in Touch</span>
          <h1 className="mt-4 font-serif text-5xl sm:text-6xl">We're here, always.</h1>
          <p className="mt-4 text-muted-foreground">
            Whether you need styling help or just want to say hi — we'd love to hear from you.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <aside className="space-y-3">
            <a href={`mailto:${SITE.email}`} className="flex items-start gap-4 rounded-3xl border border-border/60 bg-card p-6 transition hover:border-[var(--gold)]">
              <Mail className="mt-1 h-5 w-5 text-[var(--gold)]" />
              <div>
                <div className="font-serif text-xl">Email</div>
                <div className="text-sm text-muted-foreground">{SITE.email}</div>
              </div>
            </a>
            <a href={waLink()} target="_blank" rel="noreferrer" className="flex items-start gap-4 rounded-3xl border border-border/60 bg-card p-6 transition hover:border-[#25D366]">
              <MessageCircle className="mt-1 h-5 w-5 text-[#25D366]" />
              <div>
                <div className="font-serif text-xl">WhatsApp</div>
                <div className="text-sm text-muted-foreground">{SITE.whatsappDisplay}</div>
              </div>
            </a>
            <div className="flex gap-3">
              <a href={SITE.instagram} className="flex-1 rounded-3xl border border-border/60 bg-card p-5 text-center transition hover:border-[var(--gold)]">
                <Instagram className="mx-auto h-5 w-5" />
                <div className="mt-2 text-xs">Instagram</div>
              </a>
              <a href={SITE.facebook} className="flex-1 rounded-3xl border border-border/60 bg-card p-5 text-center transition hover:border-[var(--gold)]">
                <Facebook className="mx-auto h-5 w-5" />
                <div className="mt-2 text-xs">Facebook</div>
              </a>
              <a href={SITE.pinterest} className="flex-1 rounded-3xl border border-border/60 bg-card p-5 text-center transition hover:border-[var(--gold)]">
                <span className="font-serif text-lg">P</span>
                <div className="mt-2 text-xs">Pinterest</div>
              </a>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[var(--champagne)] to-[var(--blush)] p-6">
              <div className="eyebrow">Newsletter</div>
              <h3 className="mt-2 font-serif text-2xl">Atelier Letters</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">Exclusive launches, styling tips & quiet promotions.</p>
              <form className="mt-4 flex overflow-hidden rounded-full border border-border bg-background">
                <input type="email" placeholder="your@email.com" className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm outline-none" />
                <button className="bg-foreground px-4 text-xs font-medium text-background">Subscribe</button>
              </form>
            </div>
          </aside>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="rounded-3xl border border-border/60 bg-card p-8 sm:p-10"
          >
            {sent ? (
              <div className="text-center">
                <h3 className="font-serif text-3xl">Thank you.</h3>
                <p className="mt-3 text-muted-foreground">We'll reply within one business day.</p>
              </div>
            ) : (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" type="text" />
                  <Field label="Email" type="email" />
                </div>
                <div className="mt-5">
                  <Field label="Subject" type="text" />
                </div>
                <div className="mt-5">
                  <label className="block text-xs font-medium uppercase tracking-widest text-muted-foreground">Message</label>
                  <textarea rows={6} className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-[var(--gold)]" required />
                </div>
                <div className="mt-5">
                  <label className="block text-xs font-medium uppercase tracking-widest text-muted-foreground">Attach (optional)</label>
                  <input type="file" className="mt-2 w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-[var(--blush)] file:px-4 file:py-2 file:text-xs" />
                </div>
                <button type="submit" className="mt-7 w-full rounded-full bg-foreground py-3.5 text-sm font-medium text-background transition hover:bg-foreground/85">
                  Send message
                </button>
                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Prefer instant answers?{" "}
                  <a href={waLink()} target="_blank" rel="noreferrer" className="text-[#25D366] underline-offset-4 hover:underline">
                    Chat with us on WhatsApp →
                  </a>
                </p>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, type }: { label: string; type: string }) {
  return (
    <div>
      <label className="block text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</label>
      <input type={type} required className="mt-2 w-full rounded-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-[var(--gold)]" />
    </div>
  );
}
