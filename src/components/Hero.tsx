"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Code2,
  Container,
  Github,
  Linkedin,
  Mail,
  Network,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { useReducedMotion } from "motion/react";
import { HERO_ABILITIES, PROFILE, type HeroAbility } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";
import type { TerrainId } from "./TerrainBackdrop";

const ATTRIBUTES = [
  {
    code: "STR",
    label: "Backend & Systems",
    detail: "Laravel · Python · Docker",
    color: "bg-[var(--dota-crimson)]",
    text: "text-[var(--dota-crimson)]",
    width: "w-[88%]",
  },
  {
    code: "AGI",
    label: "Frontend & UI",
    detail: "Next.js · React · Tailwind",
    color: "bg-[var(--dota-radiant)]",
    text: "text-[var(--dota-radiant)]",
    width: "w-[84%]",
  },
  {
    code: "INT",
    label: "Networking & Security",
    detail: "CCNA · AWS · XDR",
    color: "bg-[var(--dota-arcane)]",
    text: "text-[var(--dota-arcane)]",
    width: "w-[86%]",
  },
];

function AbilityIcon({ hotkey }: { hotkey: HeroAbility["hotkey"] }) {
  const cls = "h-5 w-5";
  switch (hotkey) {
    case "Q":
      return <Code2 className={cls} />;
    case "W":
      return <Network className={cls} />;
    case "E":
      return <ShieldAlert className={cls} />;
    case "R":
      return <Container className={cls} />;
  }
}

export function Hero({ onNavigate }: { onNavigate: (id: TerrainId) => void }) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [selectedAbility, setSelectedAbility] = useState<HeroAbility>(HERO_ABILITIES[0]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.headlineRoles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <section
      id="hero"
      className="relative border-b border-[var(--dota-border)] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2 rounded border border-[var(--dota-border)] bg-[var(--dota-stone)] px-3.5 py-1.5 font-mono text-xs text-[var(--dota-subtext)]">
              <span className="h-2 w-2 rounded-full bg-[var(--dota-radiant)]" />
              <span>Available for Opportunities</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-wide text-[var(--dota-text)] sm:text-5xl lg:leading-[1.15]">
              Marc Rohann{" "}
              <span className="text-[var(--dota-gold)]">Ching</span>
            </h1>

            <p className="mt-3 font-mono text-sm text-[var(--dota-gold)] sm:text-base">
              {PROFILE.headlineRoles[roleIndex]}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--dota-subtext)] sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("projects");
                }}
                className="inline-flex items-center gap-2 rounded border border-[var(--dota-gold)]/75 bg-gradient-to-b from-[#d9a852] to-[#a9792b] px-5 py-2.5 text-sm font-semibold text-[#111317] shadow-md transition-opacity hover:opacity-90"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("contact");
                }}
                className="inline-flex items-center gap-2 rounded border border-[var(--dota-border)] bg-[var(--dota-stone)] px-5 py-2.5 text-sm font-medium text-[var(--dota-text)] transition-colors hover:border-[var(--dota-gold)]"
              >
                <Mail className="h-4 w-4 text-[var(--dota-gold)]" />
                <span>Get in Touch</span>
              </a>
            </div>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded border border-[var(--dota-border)] bg-[var(--dota-stone)] p-2.5 text-[var(--dota-subtext)] transition-colors hover:border-[var(--dota-gold)] hover:text-[var(--dota-gold)]"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded border border-[var(--dota-border)] bg-[var(--dota-stone)] p-2.5 text-[var(--dota-subtext)] transition-colors hover:border-[var(--dota-gold)] hover:text-[var(--dota-gold)]"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Marc Rohann Ching"
                className="rounded border border-[var(--dota-border)] bg-[var(--dota-stone)] p-2.5 text-[var(--dota-subtext)] transition-colors hover:border-[var(--dota-gold)] hover:text-[var(--dota-gold)]"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <div className="reborn-panel reborn-bevel-gold overflow-hidden rounded-lg">
              {/* Reborn HUD Header */}
              <div className="flex items-center justify-between border-b border-[var(--dota-border)] bg-[var(--dota-void)]/80 px-4 py-2.5">
                <span className="font-display text-xs font-semibold tracking-widest text-[var(--dota-gold)] uppercase">
                  Hero Profile
                </span>
                <span className="rounded border border-[var(--dota-crimson)]/60 bg-[var(--dota-crimson)]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--dota-gold)]">
                  BS CpE · PUP
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="mb-5 flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded border-2 border-[var(--dota-gold)]/80 bg-[var(--dota-void)] shadow-md">
                    <Image
                      src={PROFILE.avatarPath}
                      alt={PROFILE.name}
                      fill
                      sizes="80px"
                      priority
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-base font-bold text-[var(--dota-text)]">
                      {PROFILE.name}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[var(--dota-muted)]">
                      Core · Full-Stack &amp; Network Engineer
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded border border-[var(--dota-border)] bg-[var(--dota-slot)] px-2 py-0.5 font-mono text-[11px] text-[var(--dota-arcane)]">
                        <ShieldCheck className="h-3 w-3" />
                        CCNA
                      </span>
                      <span className="inline-flex items-center gap-1 rounded border border-[var(--dota-border)] bg-[var(--dota-slot)] px-2 py-0.5 font-mono text-[11px] text-[var(--dota-gold)]">
                        <Award className="h-3 w-3" />
                        President&apos;s Lister
                      </span>
                    </div>
                  </div>
                </div>

                {/* Subtle Dota 2 Attribute Bars (STR / AGI / INT) */}
                <div className="space-y-3 rounded border border-[var(--dota-border)] bg-[var(--dota-void)]/75 p-4">
                  {ATTRIBUTES.map((attr) => (
                    <div key={attr.code}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 font-medium text-[var(--dota-text)]">
                          <span className={`font-mono font-bold ${attr.text}`}>
                            {attr.code}
                          </span>
                          <span>{attr.label}</span>
                        </span>
                        <span className="hidden font-mono text-[11px] text-[var(--dota-muted)] sm:inline">
                          {attr.detail}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--dota-slot)]">
                        <div className={`h-full rounded-full ${attr.color} ${attr.width}`} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Interactive Q/W/E/R Abilities Bar */}
                <div className="mt-4 rounded border border-[var(--dota-border)] bg-[var(--dota-void)]/75 p-4">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--dota-muted)]">
                      Core Abilities
                    </span>
                    <span className="font-mono text-[10px] text-[var(--dota-gold)]">
                      click to inspect
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2" role="group" aria-label="Core abilities">
                    {HERO_ABILITIES.map((ability) => {
                      const active = selectedAbility.hotkey === ability.hotkey;
                      return (
                        <button
                          key={ability.hotkey}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedAbility(ability)}
                          className={`relative flex flex-col items-center justify-center rounded border py-2.5 transition-all ${
                            active
                              ? "border-[var(--dota-gold)] bg-[var(--dota-slot)] text-[var(--dota-gold)] shadow-sm"
                              : "border-[var(--dota-border)] bg-[var(--dota-stone)] text-[var(--dota-subtext)] hover:border-[var(--dota-gold)]/50 hover:text-[var(--dota-text)]"
                          }`}
                        >
                          <span className="absolute left-1.5 top-1 font-mono text-[10px] font-bold text-[var(--dota-muted)]">
                            {ability.hotkey}
                          </span>
                          <AbilityIcon hotkey={ability.hotkey} />
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 border-t border-[var(--dota-border)] pt-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--dota-gold)]">
                        [{selectedAbility.hotkey}] {selectedAbility.name}
                      </span>
                      <span className="rounded bg-[var(--dota-slot)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--dota-arcane)]">
                        {selectedAbility.kind}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[var(--dota-muted)]">
                      {selectedAbility.stack}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--dota-subtext)]">
                      {selectedAbility.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
