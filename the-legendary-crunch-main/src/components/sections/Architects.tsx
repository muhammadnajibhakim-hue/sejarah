import { useRef } from "react";

const TEAM = [
  { name: "Muhammad Najib Hakim", role: "Penjaga Naskah", initials: "MN", accent: "amber" as const },
  { name: "Dhanis Akmal Safaraz", role: "Penjaga Ritual", initials: "DA", accent: "emerald" as const },
  { name: "Fahrirafa Setiawan", role: "Penjaga Memori", initials: "FS", accent: "amber" as const },
];

export function Architects() {
  return (
    <section id="penjaga" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.5em] text-amber">Para Arsitek</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">
            Tiga <span className="text-gradient-amber">Penjaga Legenda</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
            Mereka yang menyusun ulang serpihan sejarah menjadi pengalaman yang dapat Anda rasakan.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {TEAM.map((m) => (
            <TiltCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TiltCard({ member }: { member: (typeof TEAM)[number] }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * 14}deg) rotateX(${-py * 14}deg) translateZ(0)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "perspective(900px) rotateY(0) rotateX(0)";
  };

  const isAmber = member.accent === "amber";

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="glass-strong group relative overflow-hidden rounded-3xl p-8 transition-transform duration-300 [transform-style:preserve-3d]"
    >
      <div
        className="absolute -inset-1 -z-10 opacity-50 blur-2xl transition group-hover:opacity-90"
        style={{
          background: isAmber ? "var(--gradient-amber)" : "var(--gradient-emerald)",
        }}
      />
      <div
        className="flex h-24 w-24 items-center justify-center rounded-2xl font-display text-3xl"
        style={{
          background: isAmber ? "var(--gradient-amber)" : "var(--gradient-emerald)",
          boxShadow: isAmber ? "var(--shadow-glow-amber)" : "var(--shadow-glow-emerald)",
          color: "var(--obsidian)",
        }}
      >
        {member.initials}
      </div>
      <h3 className="mt-7 font-display text-2xl leading-tight">{member.name}</h3>
      <p className="mt-2 text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
        {member.role}
      </p>
      <div className="mt-6 h-px w-12 bg-gradient-to-r from-amber to-transparent" />
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        Menafsir kembali warisan rasa menjadi narasi visual yang hidup di layar Anda.
      </p>
    </div>
  );
}
