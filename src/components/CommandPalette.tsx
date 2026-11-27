"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Copy,
  FileText,
  Github,
  Linkedin,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PROFILE } from "@/data/portfolio";
import type { TerrainId } from "./TerrainBackdrop";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  icon: "nav" | "copy" | "resume" | "github" | "linkedin" | "theme";
  perform: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onNotify: (message: string) => void;
  onNavigate: (id: TerrainId) => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onNotify,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const commands = useMemo<CommandItem[]>(() => {
    const goTo = (id: TerrainId) => {
      onClose();
      onNavigate(id);
    };

    return [
      {
        id: "nav-about",
        label: "Go to About",
        hint: "#about",
        keywords: "about bio education pup",
        icon: "nav",
        perform: () => goTo("about"),
      },
      {
        id: "nav-experience",
        label: "Go to Experience",
        hint: "#experience",
        keywords: "experience internship cliqueha goldilocks work",
        icon: "nav",
        perform: () => goTo("experience"),
      },
      {
        id: "nav-skills",
        label: "Go to Technical Skills",
        hint: "#skills",
        keywords: "skills stack languages frameworks ccna docker",
        icon: "nav",
        perform: () => goTo("skills"),
      },
      {
        id: "nav-projects",
        label: "Go to Featured Projects",
        hint: "#projects",
        keywords: "projects kanban dsa arduino portfolio",
        icon: "nav",
        perform: () => goTo("projects"),
      },
      {
        id: "nav-certifications",
        label: "Go to Certifications & Honors",
        hint: "#certifications",
        keywords: "certifications ccna awards lister speaker",
        icon: "nav",
        perform: () => goTo("certifications"),
      },
      {
        id: "nav-contact",
        label: "Go to Contact",
        hint: "#contact",
        keywords: "contact email message hire",
        icon: "nav",
        perform: () => goTo("contact"),
      },
      {
        id: "action-copy-email",
        label: "Copy Email Address",
        hint: PROFILE.email,
        keywords: "copy email mail contact",
        icon: "copy",
        perform: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          onNotify("Email copied to clipboard");
          onClose();
        },
      },
      {
        id: "action-resume",
        label: "Open Resume (PDF)",
        hint: "resume.pdf",
        keywords: "resume cv pdf download",
        icon: "resume",
        perform: () => {
          window.open(PROFILE.resumePath, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-theme",
        label: `Switch to ${theme === "dark" ? "Light Mode" : "Dark Reborn Mode"}`,
        hint: "theme",
        keywords: "theme dark light toggle",
        icon: "theme",
        perform: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "ext-github",
        label: "Open GitHub Profile",
        hint: "@Rawrhann",
        keywords: "github repos code",
        icon: "github",
        perform: () => {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "ext-linkedin",
        label: "Open LinkedIn Profile",
        hint: "in/marc-rohann-ching",
        keywords: "linkedin profile network",
        icon: "linkedin",
        perform: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];
  }, [onClose, onNavigate, onNotify, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].perform();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  const renderIcon = (type: CommandItem["icon"]) => {
    const cls = "h-4 w-4 shrink-0 text-[var(--dota-gold)]";
    switch (type) {
      case "copy":
        return <Copy className={cls} />;
      case "resume":
        return <FileText className={cls} />;
      case "github":
        return <Github className={cls} />;
      case "linkedin":
        return <Linkedin className={cls} />;
      case "theme":
        return theme === "dark" ? <Sun className={cls} /> : <Moon className={cls} />;
      default:
        return <ArrowRight className={cls} />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick search"
          initial={prefersReducedMotion ? undefined : { opacity: 0 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: -8 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="reborn-bevel-gold w-full max-w-xl overflow-hidden rounded-lg bg-[var(--dota-stone)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--dota-border)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--dota-gold)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, resume, or actions..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-[var(--dota-text)] placeholder:text-[var(--dota-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick search"
                className="rounded p-1 text-[var(--dota-muted)] hover:bg-[var(--dota-slot)] hover:text-[var(--dota-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-[var(--dota-muted)]">
                  No matching results for &ldquo;{query}&rdquo;
                </div>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.perform}
                          className={`flex w-full items-center justify-between rounded px-3 py-2.5 text-left text-sm transition-colors ${
                            isActive
                              ? "bg-[var(--dota-slot)] text-[var(--dota-gold)]"
                              : "text-[var(--dota-subtext)] hover:bg-[var(--dota-slot)]/60"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            {renderIcon(item.icon)}
                            <span>{item.label}</span>
                          </span>
                          <span className="font-mono text-xs text-[var(--dota-muted)]">
                            {item.hint}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--dota-border)] bg-[var(--dota-void)] px-4 py-2 font-mono text-[11px] text-[var(--dota-muted)]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[var(--dota-gold)]" />
                <span>quick-buy search</span>
              </span>
              <span className="hidden sm:inline">↑↓ navigate · ↵ select · esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
