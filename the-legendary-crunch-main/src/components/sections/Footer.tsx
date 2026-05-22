export function Footer() {
  return (
    <footer className="relative border-t border-amber/15 px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
        <div className="font-display text-xs tracking-[0.5em] text-gradient-amber">
          THE LEGENDARY CRUNCH
        </div>
        <p className="text-xs text-muted-foreground">
          Sebuah arsip sinematik untuk Kroket / Risol &amp; Colenak — © {new Date().getFullYear()}
        </p>
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/70">
          Dipersembahkan oleh Para Penjaga Legenda
        </p>
      </div>
    </footer>
  );
}
