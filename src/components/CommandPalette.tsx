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
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PROFILE } from "@/data/portfolio";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: "Navigate" | "Actions" | "External";
  keywords: string;
  icon: "nav" | "copy" | "resume" | "github" | "linkedin" | "theme";
  perform: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: "mocha" | "latte";
  onToggleTheme: () => void;
  onNotify: (message: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const commands = useMemo<CommandItem[]>(() => {
    const goTo = (id: string) => {
      onClose();
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      {
        id: "nav-about",
        label: "Go to About",
        hint: "#about",
        group: "Navigate",
        keywords: "about bio education pup",
        icon: "nav",
        perform: () => goTo("about"),
      },
      {
        id: "nav-experience",
        label: "Go to Experience",
        hint: "#experience",
        group: "Navigate",
        keywords: "experience internship cliqueha goldilocks work",
        icon: "nav",
        perform: () => goTo("experience"),
      },
      {
        id: "nav-skills",
        label: "Go to Technical Skills",
        hint: "#skills",
        group: "Navigate",
        keywords: "skills stack languages frameworks ccna docker",
        icon: "nav",
        perform: () => goTo("skills"),
      },
      {
        id: "nav-projects",
        label: "Go to Featured Projects",
        hint: "#projects",
        group: "Navigate",
        keywords: "projects kanban dsa arduino portfolio",
        icon: "nav",
        perform: () => goTo("projects"),
      },
      {
        id: "nav-certifications",
        label: "Go to Certifications & Honors",
        hint: "#certifications",
        group: "Navigate",
        keywords: "certifications ccna awards lister speaker",
        icon: "nav",
        perform: () => goTo("certifications"),
      },
      {
        id: "nav-contact",
        label: "Go to Contact",
        hint: "#contact",
        group: "Navigate",
        keywords: "contact email message hire",
        icon: "nav",
        perform: () => goTo("contact"),
      },
      {
        id: "action-copy-email",
        label: "Copy Email Address",
        hint: PROFILE.email,
        group: "Actions",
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
        group: "Actions",
        keywords: "resume cv pdf download",
        icon: "resume",
        perform: () => {
          window.open(PROFILE.resumePath, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-theme",
        label: `Switch to ${theme === "mocha" ? "Catppuccin Latte (Light)" : "Catppuccin Mocha (Dark)"}`,
        hint: "theme",
        group: "Actions",
        keywords: "theme dark light mocha latte toggle",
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
        group: "External",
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
        group: "External",
        keywords: "linkedin profile network",
        icon: "linkedin",
        perform: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];
  }, [onClose, onNotify, onToggleTheme, theme]);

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
    const cls = "h-4 w-4 shrink-0 text-[var(--ctp-mauve)]";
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
        return theme === "mocha" ? <Sun className={cls} /> : <Moon className={cls} />;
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
          aria-label="Command palette"
          initial={prefersReducedMotion ? undefined : { opacity: 0 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: -8 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--ctp-surface1)] bg-[var(--ctp-mantle)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--ctp-surface0)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--ctp-subtext0)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-[var(--ctp-text)] placeholder:text-[var(--ctp-overlay1)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md p-1 text-[var(--ctp-subtext0)] hover:bg-[var(--ctp-surface0)] hover:text-[var(--ctp-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-[var(--ctp-subtext0)]">
                  No matching commands for &ldquo;{query}&rdquo;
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
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                            isActive
                              ? "bg-[var(--ctp-surface0)] text-[var(--ctp-text)]"
                              : "text-[var(--ctp-subtext1)] hover:bg-[var(--ctp-surface0)]/60"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            {renderIcon(item.icon)}
                            <span>{item.label}</span>
                          </span>
                          <span className="font-mono text-xs text-[var(--ctp-subtext0)]">
                            {item.hint}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--ctp-surface0)] bg-[var(--ctp-crust)] px-4 py-2 font-mono text-[11px] text-[var(--ctp-subtext0)]">
              <span className="flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-[var(--ctp-green)]" />
                <span>command-palette</span>
              </span>
              <span className="hidden sm:inline">
                ↑↓ navigate · ↵ select · esc close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
