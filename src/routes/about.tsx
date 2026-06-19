import { createFileRoute, Link } from "@tanstack/react-router";
import founder from "@/assets/founder.jpg";
import craft from "@/assets/craft.jpg";
import deep from "@/assets/collection-deepwave.jpg";
import curly from "@/assets/collection-curly.jpg";
import lace from "@/assets/collection-lace.jpg";
import { waLink } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Lumière" },
      { name: "description", content: "How Lumière became a quiet authority in luxury human-hair wigs — craftsmanship, ethics, and the women we serve." },
      { property: "og:image", content: founder },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="pb-16 pt-36 sm:pt-44">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="eyebrow">Our Story</span>
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] sm:text-7xl">
            A house built on<br /><em className="italic text-[var(--taupe)]">craftsmanship,</em> for women who notice.
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:items-center">
        <img src={craft} alt="Lumière atelier" loading="lazy" className="aspect-[5/6] w-full rounded-3xl object-cover" />
        <div>
          <span className="eyebrow">The Brand</span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Born from a missing standard.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Lumière began in 2019 when our founder couldn't find a wig that felt as elevated as the dress, the handbag, the rest of her life. So she built one — partnering with master ateliers known for their work with European couture houses, sourcing only single-donor virgin hair, and refusing to ship a single piece that didn't pass her own mirror.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Today, Lumière is worn by women who care less about being seen and more about feeling unmistakably themselves.
          </p>
        </div>
      </section>

      <section className="bg-[var(--blush)]/35 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <header className="mx-auto mb-12 max-w-2xl text-center">
            <span className="eyebrow">Mission & Values</span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">What we stand for.</h2>
          </header>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { t: "Quality", d: "Single-donor virgin hair, nothing else." },
              { t: "Empowerment", d: "Confidence as standard issue." },
              { t: "Inclusivity", d: "Every texture, every skin tone." },
              { t: "Trust", d: "If it ships, it earned its name." },
              { t: "Innovation", d: "HD lace, glueless caps, always evolving." },
            ].map((v) => (
              <div key={v.t} className="rounded-3xl bg-card p-6">
                <h3 className="font-serif text-xl">{v.t}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[3fr_4fr] lg:items-center">
        <img src={founder} alt="Lumière founder" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover" />
        <div>
          <span className="eyebrow">The Founder</span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">"I made the wig I couldn't find."</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            After fifteen years between Lagos, Paris, and New York — and a wardrobe of wigs that always felt like compromises — Aïsha founded Lumière to bring couture standards to hair. Her vision is simple: every woman deserves to feel beautiful without trade-offs.
          </p>
          <p className="mt-6 font-serif text-2xl italic text-[var(--taupe)]">— Aïsha, Founder & Creative Director</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <header className="mb-10">
          <span className="eyebrow">Behind the Scenes</span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Inside the atelier.</h2>
        </header>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[craft, lace, deep, curly].map((img, i) => (
            <img key={i} src={img} alt="" loading="lazy" className="aspect-square w-full rounded-2xl object-cover transition hover:scale-[1.02]" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-3xl bg-gradient-to-br from-[var(--champagne)] to-[var(--blush)] p-12 text-center sm:p-16">
          <h3 className="font-serif text-3xl sm:text-5xl">Become part of the story.</h3>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background">Shop Wigs</Link>
            <a href={waLink()} target="_blank" rel="noreferrer" className="rounded-full border border-foreground/15 px-6 py-3 text-sm font-medium">Book a Consultation</a>
            <a href={waLink()} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
