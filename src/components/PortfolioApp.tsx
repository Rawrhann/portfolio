"use client";

import { useCallback, useEffect, useState } from "react";
import { CommandPalette } from "./CommandPalette";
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

export function PortfolioApp() {
  const [theme, setTheme] = useState<"mocha" | "latte">("mocha");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    if (saved === "latte" || saved === "mocha") {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "mocha" ? "latte" : "mocha";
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
    <div className="min-h-screen bg-[var(--ctp-base)] text-[var(--ctp-text)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--ctp-mauve)] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--ctp-crust)]"
      >
        Skip to content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection onNotify={notify} />
      </main>

      <StatusBarFooter />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNotify={notify}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-lg border border-[var(--ctp-green)] bg-[var(--ctp-mantle)] px-4 py-2.5 font-mono text-xs text-[var(--ctp-green)] shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
