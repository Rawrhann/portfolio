"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Award, Github, Linkedin, Mail, ShieldCheck } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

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
      className="ide-grid-bg relative border-b border-[var(--ctp-surface0)] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--ctp-surface1)] bg-[var(--ctp-mantle)] px-3.5 py-1.5 font-mono text-xs text-[var(--ctp-subtext1)]">
              <span className="h-2 w-2 rounded-full bg-[var(--ctp-green)]" />
              <span>status: available for opportunities</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[var(--ctp-text)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Hi, I&apos;m{" "}
              <span className="text-[var(--ctp-mauve)]">{PROFILE.shortName}</span>
            </h1>

            <p className="mt-4 flex items-center gap-2 font-mono text-base text-[var(--ctp-sapphire)] sm:text-lg">
              <span className="text-[var(--ctp-green)]">$</span>
              <span>{PROFILE.headlineRoles[roleIndex]}</span>
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ctp-subtext0)] sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--ctp-mauve)] px-5 py-2.5 font-mono text-sm font-semibold text-[var(--ctp-crust)] transition-opacity hover:opacity-90"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--ctp-surface1)] bg-[var(--ctp-mantle)] px-5 py-2.5 font-mono text-sm font-medium text-[var(--ctp-text)] transition-colors hover:border-[var(--ctp-blue)]"
              >
                <Mail className="h-4 w-4 text-[var(--ctp-blue)]" />
                <span>Get in Touch</span>
              </a>
            </div>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-2.5 text-[var(--ctp-subtext0)] transition-colors hover:border-[var(--ctp-mauve)] hover:text-[var(--ctp-text)]"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-2.5 text-[var(--ctp-subtext0)] transition-colors hover:border-[var(--ctp-blue)] hover:text-[var(--ctp-text)]"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Marc Rohann Ching"
                className="rounded-lg border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-2.5 text-[var(--ctp-subtext0)] transition-colors hover:border-[var(--ctp-green)] hover:text-[var(--ctp-text)]"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-xl border border-[var(--ctp-surface1)] bg-[var(--ctp-mantle)] shadow-xl">
              {/* Neovim / IDE Buffer Header */}
              <div className="flex items-center justify-between border-b border-[var(--ctp-surface0)] bg-[var(--ctp-crust)] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--ctp-red)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--ctp-yellow)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--ctp-green)]" />
                </div>
                <span className="font-mono text-xs text-[var(--ctp-subtext0)]">
                  whoami.ts
                </span>
                <span className="rounded bg-[var(--ctp-surface0)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ctp-green)]">
                  NORMAL
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="mb-5 flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-[var(--ctp-mauve)] bg-[var(--ctp-base)]">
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
                    <p className="truncate font-mono text-sm font-semibold text-[var(--ctp-text)]">
                      {PROFILE.name}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[var(--ctp-subtext0)]">
                      PUP Manila · BS CpE
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded bg-[var(--ctp-surface0)] px-2 py-0.5 font-mono text-[11px] text-[var(--ctp-sapphire)]">
                        <ShieldCheck className="h-3 w-3" />
                        CCNA
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-[var(--ctp-surface0)] px-2 py-0.5 font-mono text-[11px] text-[var(--ctp-yellow)]">
                        <Award className="h-3 w-3" />
                        President&apos;s Lister
                      </span>
                    </div>
                  </div>
                </div>

                <pre className="overflow-x-auto rounded-lg border border-[var(--ctp-surface0)] bg-[var(--ctp-crust)] p-3.5 font-mono text-xs leading-6 text-[var(--ctp-subtext1)]">
                  <code>
                    <span className="text-[var(--ctp-mauve)]">const</span>{" "}
                    <span className="text-[var(--ctp-blue)]">engineer</span>{" "}
                    <span className="text-[var(--ctp-teal)]">=</span> {"{\n"}
                    {"  "}focus: [
                    <span className="text-[var(--ctp-green)]">&quot;Full-Stack&quot;</span>,{" "}
                    <span className="text-[var(--ctp-green)]">&quot;Networking&quot;</span>],{"\n"}
                    {"  "}location:{" "}
                    <span className="text-[var(--ctp-green)]">&quot;Makati, PH&quot;</span>,{"\n"}
                    {"  "}practicumHours:{" "}
                    <span className="text-[var(--ctp-peach)]">553</span>,{"\n"}
                    {"  "}commandPalette:{" "}
                    <span className="text-[var(--ctp-yellow)]">&quot;Ctrl+K&quot;</span>
                    {"\n}"};
                  </code>
                </pre>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
