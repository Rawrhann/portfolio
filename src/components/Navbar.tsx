"use client";

import { useState } from "react";
import { FileDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#skills", label: "skills" },
  { href: "#projects", label: "projects" },
  { href: "#certifications", label: "certs" },
  { href: "#contact", label: "contact" },
];

interface NavbarProps {
  theme: "mocha" | "latte";
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export function Navbar({ theme, onToggleTheme, onOpenPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-1.5 font-mono text-base font-semibold tracking-tight text-[var(--ctp-text)]"
        >
          <span className="text-[var(--ctp-mauve)]">~</span>
          <span className="text-[var(--ctp-subtext0)]">/</span>
          <span>{PROFILE.handle.toLowerCase()}</span>
          <span className="inline-block h-4 w-2 animate-pulse bg-[var(--ctp-green)]" aria-hidden="true" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 font-mono text-xs text-[var(--ctp-subtext0)] transition-colors hover:bg-[var(--ctp-surface0)] hover:text-[var(--ctp-text)]"
            >
              <span className="mr-1 text-[var(--ctp-mauve)]">0{idx + 1}.</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K)"
            className="flex items-center gap-2 rounded-lg border border-[var(--ctp-surface1)] bg-[var(--ctp-base)] px-2.5 py-1.5 font-mono text-xs text-[var(--ctp-subtext0)] transition-colors hover:border-[var(--ctp-mauve)] hover:text-[var(--ctp-text)]"
          >
            <Search className="h-3.5 w-3.5 text-[var(--ctp-blue)]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded bg-[var(--ctp-surface0)] px-1.5 py-0.5 text-[10px] text-[var(--ctp-subtext1)] lg:inline">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "mocha" ? "Switch to light theme" : "Switch to dark theme"}
            className="rounded-lg border border-[var(--ctp-surface1)] bg-[var(--ctp-base)] p-2 text-[var(--ctp-subtext1)] transition-colors hover:border-[var(--ctp-mauve)] hover:text-[var(--ctp-text)]"
          >
            {theme === "mocha" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg bg-[var(--ctp-mauve)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--ctp-crust)] transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="rounded-lg border border-[var(--ctp-surface1)] bg-[var(--ctp-base)] p-2 text-[var(--ctp-text)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 font-mono text-sm text-[var(--ctp-subtext1)] hover:bg-[var(--ctp-surface0)] hover:text-[var(--ctp-text)]"
              >
                <span className="mr-2 text-[var(--ctp-mauve)]">0{idx + 1}.</span>
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--ctp-mauve)] px-3 py-2 font-mono text-xs font-semibold text-[var(--ctp-crust)]"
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
