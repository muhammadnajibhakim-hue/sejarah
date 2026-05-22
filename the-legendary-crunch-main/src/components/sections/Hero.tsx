import heroImg from "@/assets/hero-kroket.jpg";
import { MagneticButton } from "../MagneticButton";

export function Hero() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Kroket emas dengan partikel cahaya"
          className="h-full w-full object-cover opacity-40"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 0%, var(--obsidian) 75%), linear-gradient(180deg, oklch(0.08 0.012 60 / 0.3), var(--obsidian))",
          }}
        />
      </div>

      <div className="grain pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.5em] text-amber/80">
          Sebuah Pengalaman Sinematik
        </p>
        <h1 className="font-display text-4xl leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="block text-gradient-amber animate-glitch text-glow-amber">
            The Legendary Crunch
          </span>
          <span className="mt-3 block text-foreground/90">
            Kroket / Risol <span className="text-gradient-emerald">&amp;</span> Colenak
          </span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Sebuah perjalanan sinematik menelusuri persilangan dua legenda: gigitan renyah warisan
          Eropa-Nusantara, dan manisnya seni mencocol khas Sunda. Gulir untuk membuka arsipnya.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton onClick={() => document.getElementById("kisah")?.scrollIntoView({ behavior: "smooth" })}>
            Mulai Perjalanan ↓
          </MagneticButton>
          <MagneticButton
            variant="ghost"
            onClick={() => document.getElementById("penjaga")?.scrollIntoView({ behavior: "smooth" })}
          >
            Penjaga Legenda
          </MagneticButton>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <div className="mx-auto h-10 w-[2px] bg-gradient-to-b from-amber to-transparent" />
        <span className="mt-2 block text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
          Gulir
        </span>
      </div>
    </section>
  );
}
