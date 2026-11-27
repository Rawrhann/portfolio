"use client";

import { useState } from "react";
import { FileDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import type { TerrainId } from "./TerrainBackdrop";

const NAV_LINKS: { id: TerrainId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onNavigate: (id: TerrainId) => void;
}

export function Navbar({ theme, onToggleTheme, onOpenPalette, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--dota-border)] bg-[var(--dota-void)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("hero");
          }}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-[var(--dota-text)]"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded border border-[var(--dota-gold)]/60 bg-gradient-to-br from-[var(--dota-crimson)] to-[#6b1d14] font-display text-xs font-bold text-[var(--dota-gold)] shadow-sm"
          >
            M
          </span>
          <span className="font-display tracking-wider uppercase">{PROFILE.handle}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.id);
              }}
              className="rounded px-3 py-1.5 text-xs font-medium tracking-wide text-[var(--dota-subtext)] transition-colors hover:bg-[var(--dota-slot)] hover:text-[var(--dota-gold)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick search (Ctrl+K)"
            className="flex items-center gap-2 rounded border border-[var(--dota-border)] bg-[var(--dota-stone)] px-2.5 py-1.5 font-mono text-xs text-[var(--dota-subtext)] transition-colors hover:border-[var(--dota-gold)] hover:text-[var(--dota-text)]"
          >
            <Search className="h-3.5 w-3.5 text-[var(--dota-gold)]" />
            <span className="hidden sm:inline">Quick Search</span>
            <kbd className="hidden rounded bg-[var(--dota-slot)] px-1.5 py-0.5 text-[10px] text-[var(--dota-muted)] lg:inline">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="rounded border border-[var(--dota-border)] bg-[var(--dota-stone)] p-2 text-[var(--dota-subtext)] transition-colors hover:border-[var(--dota-gold)] hover:text-[var(--dota-gold)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded border border-[var(--dota-gold)]/70 bg-gradient-to-b from-[#d9a852] to-[#a9792b] px-3 py-1.5 text-xs font-semibold text-[#111317] shadow-sm transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="rounded border border-[var(--dota-border)] bg-[var(--dota-stone)] p-2 text-[var(--dota-text)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[var(--dota-border)] bg-[var(--dota-stone)] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate(link.id);
                }}
                className="rounded px-3 py-2 text-sm font-medium text-[var(--dota-subtext)] hover:bg-[var(--dota-slot)] hover:text-[var(--dota-gold)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded border border-[var(--dota-gold)]/70 bg-gradient-to-b from-[#d9a852] to-[#a9792b] px-3 py-2 text-xs font-semibold text-[#111317]"
            >
              <FileDown className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
