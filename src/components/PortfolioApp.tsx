"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CommandPalette } from "./CommandPalette";
import { CourierTransit, type CourierFlight } from "./CourierTransit";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import {
  AboutSection,
  CertificationsSection,
  ContactSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
  StatusBarFooter,
} from "./PortfolioSections";
import { TerrainBackdrop, type TerrainId } from "./TerrainBackdrop";

const SECTION_ORDER: TerrainId[] = [
  "hero",
  "about",
  "experience",
  "skills",
  "projects",
  "certifications",
  "contact",
];

export function PortfolioApp() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [activeTerrain, setActiveTerrain] = useState<TerrainId>("hero");
  const [courierFlight, setCourierFlight] = useState<CourierFlight | null>(null);
  const flightTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          const id = visible[0].target.id as TerrainId;
          if (SECTION_ORDER.includes(id)) {
            setActiveTerrain(id);
          }
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    SECTION_ORDER.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navigateToSection = useCallback(
    (target: TerrainId) => {
      const currentIdx = SECTION_ORDER.indexOf(activeTerrain);
      const targetIdx = SECTION_ORDER.indexOf(target);
      const direction = targetIdx >= currentIdx ? "forward" : "backward";

      setActiveTerrain(target);
      setCourierFlight({ id: Date.now(), target, direction });

      if (flightTimerRef.current) {
        clearTimeout(flightTimerRef.current);
      }
      flightTimerRef.current = setTimeout(() => {
        setCourierFlight(null);
      }, 950);

      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    },
    [activeTerrain]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      window.localStorage.setItem("portfolio-theme", next);
      return next;
    });
  }, []);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--dota-void)] text-[var(--dota-text)]">
      <TerrainBackdrop activeTerrain={activeTerrain} theme={theme} />

      <div className="relative z-10">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[var(--dota-gold)] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#111317]"
        >
          Skip to content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          onNavigate={navigateToSection}
        />

        <main id="main-content">
          <Hero onNavigate={navigateToSection} />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <CertificationsSection />
          <ContactSection onNotify={notify} />
        </main>

        <StatusBarFooter onNavigate={navigateToSection} />
      </div>

      <CourierTransit flight={courierFlight} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNotify={notify}
        onNavigate={navigateToSection}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded border border-[var(--dota-gold)] bg-[var(--dota-stone)] px-4 py-2.5 font-mono text-xs text-[var(--dota-gold)] shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
