import { useState } from "react";

const NODES = [
  { year: "1750", title: "Croquette Prancis", desc: "Ragout krim digoreng pertama tercatat di dapur istana." },
  { year: "1850", title: "Belanda Mengadopsi", desc: "Kroket menjadi camilan harian di kafe-kafe Amsterdam." },
  { year: "1900", title: "Hindia Belanda", desc: "Resep tiba di meja kolonial Batavia & Bandung." },
  { year: "1930", title: "Lahirnya Colenak", desc: "Aki Murdi memulai gerobak colenak legendaris di Bandung." },
  { year: "1950", title: "Pasar Rakyat", desc: "Risol & kroket menjadi jajanan pasar di seluruh Jawa." },
  { year: "1980", title: "Diaspora Kuliner", desc: "Versi rumahan menyebar ke Sumatera & Sulawesi." },
  { year: "2010", title: "Revival Modern", desc: "Kafe artisan menafsir ulang dengan isian kekinian." },
  { year: "2025", title: "Era Digital", desc: "Legenda diabadikan dalam pengalaman sinematik ini." },
];

export function Timeline() {
  const [active, setActive] = useState(0);
  return (
    <section id="lini-masa" className="relative overflow-hidden px-6 py-28">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-[11px] uppercase tracking-[0.5em] text-amber">Lini Masa Global</p>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl">
          Tiga Abad <span className="text-gradient-amber">Renyah &amp; Manis</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground">
          Geser ke samping untuk menelusuri simpul-simpul waktu. Hover atau ketuk simpul untuk membuka arsip.
        </p>
      </div>

      <div className="relative mt-16 overflow-x-auto pb-8 [scrollbar-width:thin]">
        <div className="relative mx-auto flex min-w-max items-center gap-16 px-12">
          <div className="absolute left-0 right-0 top-1/2 -z-10 h-px bg-gradient-to-r from-transparent via-amber/60 to-transparent" />
          {NODES.map((n, i) => (
            <button
              key={n.year}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className="group relative flex flex-col items-center"
            >
              <span className="font-display text-xs tracking-widest text-muted-foreground group-hover:text-amber">
                {n.year}
              </span>
              <span className="relative my-3 block h-4 w-4">
                <span
                  className={`absolute inset-0 rounded-full transition ${
                    active === i ? "bg-amber" : "bg-amber/40"
                  }`}
                  style={{ boxShadow: active === i ? "0 0 24px var(--amber-glow)" : undefined }}
                />
                {active === i && (
                  <span className="animate-pulse-ring absolute inset-0 rounded-full bg-amber/40" />
                )}
              </span>
              <div
                className={`glass w-56 rounded-xl p-4 text-left transition-all duration-500 ${
                  active === i ? "opacity-100 translate-y-0" : "opacity-50 translate-y-2"
                }`}
              >
                <div className="font-display text-sm text-amber">{n.title}</div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{n.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
