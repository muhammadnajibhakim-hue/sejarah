import { useEffect, useState } from "react";

export function Achievement({ show, onClose }: { show: boolean; onClose: () => void }) {
  const [pieces, setPieces] = useState<number[]>([]);
  useEffect(() => {
    if (show) setPieces(Array.from({ length: 80 }, (_, i) => i));
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-obsidian/80 backdrop-blur-2xl" />
      <div
        className="glass-strong relative z-10 mx-4 max-w-md rounded-3xl px-8 py-10 text-center"
        style={{ boxShadow: "var(--shadow-glow-amber)" }}
      >
        <div className="mb-3 text-xs uppercase tracking-[0.4em] text-amber">Pencapaian</div>
        <h3 className="font-display text-3xl text-gradient-amber text-glow-amber">Master Historian</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Anda telah menelusuri seluruh legenda Kroket/Risol &amp; Colenak. Selamat, Penjaga Sejarah.
        </p>
        <button
          onClick={onClose}
          className="mt-6 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground"
          style={{ background: "var(--gradient-amber)" }}
        >
          Lanjutkan Perjalanan
        </button>
      </div>
      {pieces.map((i) => {
        const angle = (Math.PI * 2 * i) / pieces.length;
        const dist = 250 + Math.random() * 350;
        return (
          <span
            key={i}
            className="animate-confetti pointer-events-none absolute"
            style={{
              left: "50%",
              top: "50%",
              width: 8 + Math.random() * 6,
              height: 8 + Math.random() * 6,
              borderRadius: Math.random() > 0.5 ? 9999 : 2,
              background:
                Math.random() > 0.5 ? "oklch(0.85 0.18 75)" : "oklch(0.55 0.13 155)",
              boxShadow: "0 0 12px currentColor",
              ["--cx" as string]: `${Math.cos(angle) * dist}px`,
              ["--cy" as string]: `${Math.sin(angle) * dist}px`,
            }}
          />
        );
      })}
    </div>
  );
}
