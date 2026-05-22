import a1 from "@/assets/archive-1.jpg";
import a2 from "@/assets/archive-2.jpg";
import a3 from "@/assets/archive-3.jpg";
import a4 from "@/assets/archive-4.jpg";

const ITEMS = [
  { src: a1, year: "1920", caption: "Pedagang kaki lima Batavia" },
  { src: a2, year: "1935", caption: "Dapur Sunda di Bandung" },
  { src: a3, year: "1907", caption: "Halaman buku masak kolonial" },
  { src: a4, year: "2024", caption: "Gerobak risol malam hari" },
];

export function Gallery() {
  return (
    <section id="arsip" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.5em] text-amber">Arsip &amp; Galeri</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">
            Bilik <span className="text-gradient-amber">Penyimpan Jejak</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it) => (
            <figure
              key={it.caption}
              className="group glass relative overflow-hidden rounded-2xl"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={it.src}
                  alt={it.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent opacity-90" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <div className="font-display text-xs tracking-[0.3em] text-amber">{it.year}</div>
                <div className="mt-1 text-sm text-foreground/90">{it.caption}</div>
              </figcaption>
              <span className="absolute right-4 top-4 rounded-full border border-amber/40 bg-obsidian/70 px-2 py-1 text-[10px] uppercase tracking-widest text-amber backdrop-blur">
                Arsip
              </span>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
