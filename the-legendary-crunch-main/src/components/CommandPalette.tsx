import { useEffect, useMemo, useState } from "react";
import { SECTIONS } from "./Navbar";

const ENTRIES = [
  ...SECTIONS.map((s) => ({ id: s.id, title: s.label, hint: "Lompat ke bagian" })),
  { id: "kroket", title: "Sejarah Kroket Belanda-Indonesia", hint: "Topik" },
  { id: "colenak", title: "Asal Usul Colenak Sunda", hint: "Topik" },
  { id: "lini-masa", title: "Garis Waktu Global 1700–2025", hint: "Topik" },
  { id: "peta", title: "Peta Persebaran Nusantara", hint: "Topik" },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return ENTRIES.slice(0, 8);
    return ENTRIES.filter((e) => e.title.toLowerCase().includes(term)).slice(0, 8);
  }, [q]);

  if (!open) return null;

  const go = (id: string) => {
    onClose();
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 60);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center pt-[14vh]" onClick={onClose}>
      <div className="absolute inset-0 bg-obsidian/70 backdrop-blur-xl" />
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-strong relative w-[92%] max-w-xl overflow-hidden rounded-2xl shadow-2xl"
        style={{ boxShadow: "var(--shadow-glow-amber)" }}
      >
        <div className="flex items-center gap-3 border-b border-amber/20 px-5 py-4">
          <span className="text-amber">⌘</span>
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Telusuri legenda…"
            className="flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">ESC</kbd>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-muted-foreground">Tidak ada hasil.</li>
          )}
          {results.map((r, i) => (
            <li key={r.id + i}>
              <button
                onClick={() => go(r.id)}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition hover:bg-amber/10"
              >
                <span className="font-display text-sm tracking-wide">{r.title}</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{r.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
