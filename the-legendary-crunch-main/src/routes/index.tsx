import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ParticleField } from "@/components/ParticleField";
import { Navbar } from "@/components/Navbar";
import { ProgressBar } from "@/components/ProgressBar";
import { CommandPalette } from "@/components/CommandPalette";
import { Achievement } from "@/components/Achievement";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Timeline } from "@/components/sections/Timeline";
import { TimeMap } from "@/components/sections/TimeMap";
import { Gallery } from "@/components/sections/Gallery";
import { Architects } from "@/components/sections/Architects";
import { Footer } from "@/components/sections/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Legendary Crunch — Kroket/Risol & Colenak" },
      {
        name: "description",
        content:
          "Pengalaman digital sinematik menelusuri sejarah Kroket, Risol, dan Colenak — dua legenda rasa Nusantara.",
      },
      { property: "og:title", content: "The Legendary Crunch — Kroket/Risol & Colenak" },
      {
        property: "og:description",
        content:
          "Sebuah arsip sinematik tentang persilangan rasa Eropa-Nusantara dan kelembutan kuliner Sunda.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [achieved, setAchieved] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <SmoothScroll />
      <ParticleField />
      <ProgressBar onComplete={() => setAchieved(true)} />
      <Navbar onSearchOpen={() => setPaletteOpen(true)} />

      <main id="legend-main" className="relative z-10">
        <Hero />
        <Story />
        <Timeline />
        <TimeMap />
        <Gallery />
        <Architects />
        <Footer />
      </main>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <Achievement show={achieved} onClose={() => setAchieved(false)} />
    </div>
  );
}
