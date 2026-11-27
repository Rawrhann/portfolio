"use client";

export type TerrainId =
  | "hero"
  | "about"
  | "experience"
  | "skills"
  | "projects"
  | "certifications"
  | "contact";

interface TerrainConfig {
  id: TerrainId;
  name: string;
  gradient: string;
  accentColor: string;
  secondaryColor: string;
}

export const TERRAINS: Record<TerrainId, TerrainConfig> = {
  hero: {
    id: "hero",
    name: "Radiant Fountain",
    gradient:
      "radial-gradient(ellipse 75% 55% at 18% 12%, rgba(74, 222, 128, 0.16), transparent 65%), radial-gradient(ellipse 65% 50% at 82% 18%, rgba(229, 184, 105, 0.18), transparent 65%), linear-gradient(180deg, #0f1916 0%, #10161e 55%, #0d1117 100%)",
    accentColor: "rgba(229, 184, 105, 0.14)",
    secondaryColor: "rgba(74, 222, 128, 0.12)",
  },
  about: {
    id: "about",
    name: "Radiant Jungle",
    gradient:
      "radial-gradient(ellipse 70% 55% at 25% 30%, rgba(34, 197, 94, 0.18), transparent 68%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(20, 184, 166, 0.14), transparent 65%), linear-gradient(180deg, #0d1814 0%, #101c1a 50%, #0d1418 100%)",
    accentColor: "rgba(74, 222, 128, 0.14)",
    secondaryColor: "rgba(45, 212, 191, 0.12)",
  },
  experience: {
    id: "experience",
    name: "Mid Lane River",
    gradient:
      "radial-gradient(ellipse 80% 45% at 50% 45%, rgba(56, 189, 248, 0.17), transparent 65%), radial-gradient(ellipse 55% 45% at 15% 20%, rgba(229, 184, 105, 0.12), transparent 65%), linear-gradient(160deg, #0d141e 0%, #111d2b 50%, #0d1219 100%)",
    accentColor: "rgba(56, 189, 248, 0.16)",
    secondaryColor: "rgba(229, 184, 105, 0.1)",
  },
  skills: {
    id: "skills",
    name: "Secret Shop Forge",
    gradient:
      "radial-gradient(ellipse 70% 55% at 75% 25%, rgba(245, 158, 11, 0.18), transparent 65%), radial-gradient(ellipse 60% 50% at 20% 75%, rgba(229, 184, 105, 0.14), transparent 65%), linear-gradient(180deg, #17130e 0%, #1a1612 55%, #111318 100%)",
    accentColor: "rgba(245, 158, 11, 0.16)",
    secondaryColor: "rgba(229, 184, 105, 0.14)",
  },
  projects: {
    id: "projects",
    name: "Roshan Pit & Dire Jungle",
    gradient:
      "radial-gradient(ellipse 70% 55% at 22% 30%, rgba(194, 60, 42, 0.22), transparent 65%), radial-gradient(ellipse 65% 50% at 82% 75%, rgba(234, 88, 12, 0.13), transparent 65%), linear-gradient(180deg, #181012 0%, #1a1216 50%, #101116 100%)",
    accentColor: "rgba(194, 60, 42, 0.18)",
    secondaryColor: "rgba(249, 115, 22, 0.12)",
  },
  certifications: {
    id: "certifications",
    name: "Ancient Sanctum",
    gradient:
      "radial-gradient(ellipse 75% 55% at 50% 20%, rgba(229, 184, 105, 0.2), transparent 65%), radial-gradient(ellipse 60% 50% at 85% 80%, rgba(56, 189, 248, 0.13), transparent 65%), linear-gradient(180deg, #14141d 0%, #171622 50%, #0e1118 100%)",
    accentColor: "rgba(229, 184, 105, 0.18)",
    secondaryColor: "rgba(56, 189, 248, 0.12)",
  },
  contact: {
    id: "contact",
    name: "Dire Citadel Waypoint",
    gradient:
      "radial-gradient(ellipse 70% 55% at 80% 30%, rgba(194, 60, 42, 0.18), transparent 65%), radial-gradient(ellipse 65% 50% at 20% 75%, rgba(229, 184, 105, 0.14), transparent 65%), linear-gradient(180deg, #140f15 0%, #12121a 55%, #0d1016 100%)",
    accentColor: "rgba(194, 60, 42, 0.16)",
    secondaryColor: "rgba(229, 184, 105, 0.12)",
  },
};

export function TerrainBackdrop({
  activeTerrain,
  theme,
}: {
  activeTerrain: TerrainId;
  theme: "dark" | "light";
}) {
  const terrainList = Object.values(TERRAINS);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Crossfading Terrain Layers */}
      {terrainList.map((terrain) => {
        const isActive = terrain.id === activeTerrain;
        return (
          <div
            key={terrain.id}
            style={{
              backgroundImage: terrain.gradient,
              opacity: isActive ? (theme === "light" ? 0.22 : 1) : 0,
            }}
            className="absolute inset-0 transition-opacity duration-700 ease-out"
          />
        );
      })}

      {/* Topographic Map Contour Lines (SVG) */}
      <svg
        className="terrain-drift absolute inset-0 h-full w-full opacity-[0.16]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        <defs>
          <pattern id="dota-grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              className="text-[var(--dota-border)]"
            />
          </pattern>
        </defs>
        <rect width="1440" height="900" fill="url(#dota-grid)" />
        {/* River & Terrain Contour Curves */}
        <path
          d="M-80,680 C240,560 420,640 720,460 C1020,280 1210,360 1520,200"
          fill="none"
          stroke="var(--dota-gold)"
          strokeWidth="1.2"
          strokeDasharray="6 8"
          opacity="0.45"
        />
        <path
          d="M-60,760 C260,640 460,710 760,520 C1060,330 1230,420 1520,270"
          fill="none"
          stroke="var(--dota-arcane)"
          strokeWidth="1"
          opacity="0.3"
        />
        <circle
          cx="260"
          cy="220"
          r="160"
          fill="none"
          stroke="var(--dota-gold)"
          strokeWidth="0.8"
          opacity="0.25"
        />
        <circle
          cx="1180"
          cy="660"
          r="210"
          fill="none"
          stroke="var(--dota-crimson)"
          strokeWidth="0.9"
          opacity="0.28"
        />
      </svg>

      {/* Subtle Terrain Zone Indicator Pill (Bottom Left) */}
      <div className="fixed bottom-14 left-4 hidden items-center gap-2 rounded border border-[var(--dota-border)] bg-[var(--dota-stone)]/85 px-3 py-1.5 font-mono text-[11px] text-[var(--dota-subtext)] backdrop-blur-md lg:inline-flex">
        <span className="h-2 w-2 rounded-full bg-[var(--dota-gold)]" />
        <span className="text-[var(--dota-muted)]">ZONE:</span>
        <span className="text-[var(--dota-gold)]">{TERRAINS[activeTerrain].name}</span>
      </div>
    </div>
  );
}
