import { useEffect, useRef, useState } from "react";

export type NavSection = { id: string; label: string };

export const SECTIONS: NavSection[] = [
  { id: "beranda", label: "Beranda" },
  { id: "kisah", label: "Kisah" },
  { id: "kroket", label: "Kroket" },
  { id: "colenak", label: "Colenak" },
  { id: "lini-masa", label: "Lini Masa" },
  { id: "peta", label: "Peta Waktu" },
  { id: "arsip", label: "Arsip" },
  { id: "penjaga", label: "Penjaga" },
];

/** Quantum-jump click: shatters current view, scrolls to section, then fades main back in. */
export function Navbar({ onSearchOpen }: { onSearchOpen: () => void }) {
  const [active, setActive] = useState("beranda");
  const [scrolled, setScrolled] = useState(false);
  const lockRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      if (lockRef.current) return;
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = s.id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const quantumJump = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const main = document.getElementById("legend-main");
    if (!main) {
      target.scrollIntoView({ behavior: "smooth" });
      return;
    }
    lockRef.current = true;
    setActive(id);

    // burst aura
    spawnAura();

    main.classList.remove("quantum-in");
    main.classList.add("quantum-out");

    setTimeout(() => {
      target.scrollIntoView({ behavior: "auto", block: "start" });
      main.classList.remove("quantum-out");
      main.classList.add("quantum-in");
      setTimeout(() => {
        main.classList.remove("quantum-in");
        lockRef.current = false;
      }, 900);
    }, 700);
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <button
          onClick={() => quantumJump("beranda")}
          className="font-display text-sm font-bold tracking-[0.3em] text-gradient-amber sm:text-base"
        >
          THE LEGENDARY CRUNCH
        </button>

        <nav className="glass hidden rounded-full px-2 py-1.5 lg:block">
          <ul className="flex items-center gap-1">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => quantumJump(s.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium uppercase tracking-widest transition-colors ${
                    active === s.id ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {active === s.id && (
                    <span
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{ background: "var(--gradient-amber)", boxShadow: "var(--shadow-glow-amber)" }}
                    />
                  )}
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <button
          onClick={onSearchOpen}
          className="glass flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-widest text-foreground/80 transition hover:text-foreground"
          aria-label="Buka pencarian"
        >
          <span className="hidden sm:inline">Cari</span>
          <kbd className="rounded border border-amber/40 bg-amber/10 px-1.5 py-0.5 text-[10px] text-amber">⌘K</kbd>
        </button>
      </div>
    </header>
  );
}

function spawnAura() {
  const layer = document.createElement("div");
  layer.className = "pointer-events-none fixed inset-0 z-[55]";
  document.body.appendChild(layer);
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  for (let i = 0; i < 40; i++) {
    const dot = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 40 + Math.random() * 0.6;
    const dist = 200 + Math.random() * 380;
    dot.style.cssText = `
      position:absolute; left:${cx}px; top:${cy}px;
      width:${4 + Math.random() * 4}px; height:${4 + Math.random() * 4}px;
      border-radius:9999px;
      background:${Math.random() > 0.6 ? "oklch(0.55 0.13 155)" : "oklch(0.85 0.18 75)"};
      box-shadow:0 0 16px currentColor;
      --cx:${Math.cos(angle) * dist}px; --cy:${Math.sin(angle) * dist}px;
    `;
    dot.className = "animate-confetti";
    layer.appendChild(dot);
  }
  setTimeout(() => layer.remove(), 1700);
}
