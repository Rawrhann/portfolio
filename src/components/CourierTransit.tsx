"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { TERRAINS, type TerrainId } from "./TerrainBackdrop";

export interface CourierFlight {
  id: number;
  target: TerrainId;
  direction: "forward" | "backward";
}

export function CourierTransit({ flight }: { flight: CourierFlight | null }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {flight && (
        <motion.div
          key={flight.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-14 left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2"
        >
          <div className="reborn-panel reborn-bevel-gold overflow-hidden rounded-lg px-4 py-2.5 backdrop-blur-md">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
              <span className="text-[var(--dota-muted)]">COURIER IN TRANSIT</span>
              <span className="font-semibold text-[var(--dota-gold)]">
                → {TERRAINS[flight.target].name}
              </span>
            </div>

            {/* Flight Track */}
            <div className="relative h-6 w-full overflow-hidden rounded bg-[var(--dota-void)]/90 px-2">
              <div className="absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-[var(--dota-border)] via-[var(--dota-gold)]/60 to-[var(--dota-border)]" />

              {/* Flying Courier Sprite */}
              <motion.div
                initial={{
                  x: flight.direction === "forward" ? "0%" : "86%",
                }}
                animate={{
                  x: flight.direction === "forward" ? "86%" : "0%",
                }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-full items-center"
              >
                <div
                  className={`flex items-center gap-1 text-[var(--dota-gold)] ${
                    flight.direction === "backward" ? "-scale-x-100" : ""
                  }`}
                >
                  {/* Speed trail */}
                  <span className="h-0.5 w-5 rounded-full bg-gradient-to-r from-transparent to-[var(--dota-gold)]" />
                  {/* Winged Courier SVG */}
                  <svg
                    viewBox="0 0 32 24"
                    className="h-5 w-6 drop-shadow-[0_0_6px_rgba(229,184,105,0.6)]"
                    fill="none"
                  >
                    {/* Wing */}
                    <path
                      d="M11 9 C7 3, 2 4, 4 9 C6 11, 9 11, 12 11 Z"
                      fill="var(--dota-arcane)"
                      opacity="0.9"
                    />
                    {/* Body */}
                    <ellipse cx="16" cy="14" rx="7" ry="4.5" fill="var(--dota-gold)" />
                    {/* Pack / Cargo */}
                    <rect
                      x="11"
                      y="9"
                      width="7"
                      height="4"
                      rx="1"
                      fill="var(--dota-crimson)"
                    />
                    {/* Head */}
                    <circle cx="23.5" cy="11.5" r="3" fill="var(--dota-gold)" />
                    {/* Ears */}
                    <path d="M22 9 L21 5 L23.5 8 Z" fill="var(--dota-gold)" />
                    <path d="M24.5 9 L25.5 5.5 L26 9 Z" fill="var(--dota-gold)" />
                  </svg>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
