import { useState } from "react";

type Marker = { x: number; y: number; label: string; era: number };
const MARKERS: Marker[] = [
  { x: 26, y: 58, label: "Batavia", era: 1900 },
  { x: 30, y: 62, label: "Bandung", era: 1930 },
  { x: 38, y: 60, label: "Semarang", era: 1920 },
  { x: 46, y: 60, label: "Surabaya", era: 1940 },
  { x: 14, y: 50, label: "Medan", era: 1950 },
  { x: 18, y: 64, label: "Padang", era: 1970 },
  { x: 60, y: 56, label: "Makassar", era: 1980 },
  { x: 76, y: 58, label: "Ambon", era: 2000 },
  { x: 90, y: 60, label: "Jayapura", era: 2010 },
];

export function TimeMap() {
  const [year, setYear] = useState(1950);

  return (
    <section id="peta" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.5em] text-emerald-glow">Peta Waktu Interaktif</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">
            Persebaran <span className="text-gradient-emerald">di Nusantara</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground">
            Tarik penggeser untuk melihat bagaimana kroket, risol, dan colenak menyebar lintas pulau.
          </p>
        </div>

        <div className="glass-strong relative mt-12 overflow-hidden rounded-3xl p-6 sm:p-10">
          <div className="relative aspect-[16/7] w-full">
            {/* Stylized SVG silhouette of Indonesia */}
            <svg viewBox="0 0 100 50" className="h-full w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="archGrad" x1="0" x2="1">
                  <stop offset="0" stopColor="oklch(0.78 0.16 70 / 0.25)" />
                  <stop offset="1" stopColor="oklch(0.55 0.13 155 / 0.25)" />
                </linearGradient>
              </defs>
              {/* Sumatra */}
              <path
                d="M5,28 Q10,18 18,20 Q22,26 24,34 Q20,40 14,38 Q8,36 5,28 Z"
                fill="url(#archGrad)"
                stroke="oklch(0.78 0.16 70 / 0.4)"
                strokeWidth="0.2"
              />
              {/* Java */}
              <path
                d="M22,32 Q32,30 44,32 Q50,33 48,36 Q34,38 22,36 Z"
                fill="url(#archGrad)"
                stroke="oklch(0.78 0.16 70 / 0.4)"
                strokeWidth="0.2"
              />
              {/* Borneo */}
              <path
                d="M40,16 Q52,14 56,22 Q54,30 46,30 Q40,26 40,16 Z"
                fill="url(#archGrad)"
                stroke="oklch(0.78 0.16 70 / 0.4)"
                strokeWidth="0.2"
              />
              {/* Sulawesi */}
              <path
                d="M58,18 Q64,16 62,28 Q66,32 60,34 Q54,28 58,18 Z"
                fill="url(#archGrad)"
                stroke="oklch(0.78 0.16 70 / 0.4)"
                strokeWidth="0.2"
              />
              {/* Maluku & Papua */}
              <path
                d="M70,28 Q78,26 80,32 Q74,36 70,32 Z"
                fill="url(#archGrad)"
                stroke="oklch(0.78 0.16 70 / 0.4)"
                strokeWidth="0.2"
              />
              <path
                d="M82,26 Q96,24 98,32 Q92,38 84,36 Q80,32 82,26 Z"
                fill="url(#archGrad)"
                stroke="oklch(0.78 0.16 70 / 0.4)"
                strokeWidth="0.2"
              />
            </svg>

            {/* Markers */}
            {MARKERS.map((m) => {
              const active = year >= m.era;
              const fresh = year - m.era < 30 && active;
              const color = fresh ? "oklch(0.85 0.18 75)" : active ? "oklch(0.55 0.13 155)" : "oklch(0.4 0.02 60)";
              return (
                <div
                  key={m.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${m.x}%`, top: `${m.y}%` }}
                >
                  <span className="relative block h-3 w-3 rounded-full" style={{ background: color, boxShadow: `0 0 16px ${color}` }}>
                    {active && (
                      <span
                        className="animate-pulse-ring absolute inset-0 rounded-full"
                        style={{ background: color }}
                      />
                    )}
                  </span>
                  <span
                    className={`absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[10px] tracking-widest transition ${
                      active ? "text-foreground" : "text-muted-foreground/60"
                    }`}
                  >
                    {m.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between font-display text-xs tracking-widest">
              <span className="text-muted-foreground">1800</span>
              <span className="text-amber text-glow-amber text-base">{year}</span>
              <span className="text-muted-foreground">2025</span>
            </div>
            <input
              type="range"
              min={1800}
              max={2025}
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full accent-amber"
              aria-label="Geser tahun"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
