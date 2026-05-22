import { useEffect, useRef } from "react";
import kroketImg from "@/assets/kroket-lore.jpg";
import colenakImg from "@/assets/colenak-lore.jpg";

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            io.unobserve(el);
          }
        }
      },
      { threshold: 0.18 },
    );
    el.style.opacity = "0";
    el.style.transform = "translateY(60px)";
    el.style.transition = "opacity 1s ease, transform 1.1s cubic-bezier(.16,1,.3,1)";
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function Story() {
  return (
    <>
      <section id="kisah" className="relative mx-auto max-w-4xl px-6 py-32 text-center">
        <p className="mb-4 text-[11px] uppercase tracking-[0.5em] text-amber">Pengantar</p>
        <h2 className="font-display text-3xl leading-tight sm:text-5xl">
          <span className="text-gradient-amber">Dua Cita Rasa</span>, Satu Garis Sejarah
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Di setiap suapan tersembunyi narasi panjang: kapal-kapal dagang, dapur kolonial, pasar pagi,
          dan tungku arang nenek di Bandung. Kroket dan Colenak adalah artefak rasa — saksi bisu
          pertemuan budaya yang masih bertahan hingga kini.
        </p>
        <div className="mx-auto mt-10 h-px w-32 bg-gradient-to-r from-transparent via-amber to-transparent" />
      </section>

      <KroketLore />
      <ColenakLore />
    </>
  );
}

function KroketLore() {
  const r = useReveal<HTMLDivElement>();
  return (
    <section id="kroket" className="relative px-6 py-28">
      <div ref={r} className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative order-2 lg:order-1">
          <p className="text-[11px] uppercase tracking-[0.5em] text-amber">Bab I — Sang Renyah</p>
          <h3 className="mt-4 font-display text-4xl leading-tight sm:text-5xl text-gradient-amber">
            Kroket &amp; Risol
          </h3>
          <p className="mt-2 font-display text-sm tracking-[0.3em] text-emerald-glow">
            Persilangan Eropa &amp; Nusantara
          </p>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              Lahir dari <em className="text-foreground">croquette</em> Prancis abad ke-18, kemudian
              menyeberang ke Belanda dan tiba di Hindia melalui meja-meja kolonial. Di Nusantara,
              ragout krim berubah: ada yang diisi ragout daging, ada pula kentang berbumbu rempah.
            </p>
            <p>
              <span className="text-amber">Risol</span>, saudaranya yang dibungkus kulit dadar tipis,
              menjadi primadona pasar pagi—bukti bagaimana lidah Nusantara menulis ulang resep dunia.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { k: "1700-an", v: "Akar Eropa" },
              { k: "1900-an", v: "Era Kolonial" },
              { k: "Kini", v: "Ikon Pasar" },
            ].map((s) => (
              <li key={s.k} className="glass rounded-xl px-3 py-4">
                <div className="font-display text-sm text-amber">{s.k}</div>
                <div className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                  {s.v}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative order-1 overflow-hidden rounded-3xl lg:order-2">
          <div
            className="absolute -inset-4 -z-10 blur-3xl"
            style={{ background: "var(--gradient-aura)" }}
          />
          <img
            src={kroketImg}
            alt="Kroket terbelah dengan ragout krim"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="absolute inset-0 ring-1 ring-amber/20" />
        </div>
      </div>
    </section>
  );
}

function ColenakLore() {
  const r = useReveal<HTMLDivElement>();
  const ingredients = ["🌿", "🥥", "🔥", "🍯", "🍃"];
  return (
    <section id="colenak" className="relative px-6 py-28">
      <div ref={r} className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative overflow-hidden rounded-3xl">
          <div
            className="absolute -inset-4 -z-10 blur-3xl"
            style={{ background: "radial-gradient(circle, oklch(0.55 0.13 155 / 0.35), transparent 60%)" }}
          />
          <img
            src={colenakImg}
            alt="Colenak di atas daun pisang"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="absolute inset-0 ring-1 ring-emerald/30" />

          {/* floating ingredients */}
          <div className="pointer-events-none absolute inset-0">
            {ingredients.map((ic, i) => (
              <span
                key={i}
                className="animate-float absolute text-2xl"
                style={{
                  left: `${10 + i * 18}%`,
                  top: `${15 + (i % 2) * 60}%`,
                  animationDelay: `${i * 0.5}s`,
                  filter: "drop-shadow(0 0 12px oklch(0.7 0.16 150 / 0.6))",
                }}
              >
                {ic}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.5em] text-emerald-glow">Bab II — Sang Manis</p>
          <h3 className="mt-4 font-display text-4xl leading-tight sm:text-5xl text-gradient-emerald">
            Colenak
          </h3>
          <p className="mt-2 font-display text-sm tracking-[0.3em] text-amber/80">
            Seni Mencocol dari Tatar Sunda
          </p>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              <span className="text-emerald-glow">Colenak</span> — singkatan dari "dicocol enak" —
              lahir di Bandung sekitar 1930-an. Tape singkong dibakar di atas bara hingga karamel,
              lalu dicocol ke saus kinca dari gula merah dan kelapa parut.
            </p>
            <p>
              Hidangan ini menjadi simbol kelembutan kuliner Sunda: sederhana di bahan, dalam pada
              rasa, dan lekat dengan sore-sore di kaki Gunung Tangkuban Perahu.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { k: "Tape", v: "Fermentasi" },
              { k: "Bara", v: "Karamelisasi" },
              { k: "Kinca", v: "Gula &amp; Kelapa" },
            ].map((s) => (
              <li key={s.k} className="glass rounded-xl px-3 py-4">
                <div className="font-display text-sm text-emerald-glow">{s.k}</div>
                <div
                  className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: s.v }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
