import { useEffect, useState } from "react";

export function ProgressBar({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [fired, setFired] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      const p = total > 0 ? Math.min(1, h.scrollTop / total) : 0;
      setProgress(p);
      if (p >= 0.985 && !fired) {
        setFired(true);
        onComplete?.();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [fired, onComplete]);

  return (
    <div className="fixed left-0 right-0 top-0 z-[60] h-[3px] bg-transparent">
      <div
        className="h-full origin-left transition-transform duration-150"
        style={{
          transform: `scaleX(${progress})`,
          background: "var(--gradient-amber)",
          boxShadow: "0 0 16px var(--amber-glow)",
        }}
      />
    </div>
  );
}
