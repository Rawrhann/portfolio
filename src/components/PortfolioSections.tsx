"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUp,
  Award,
  Building2,
  Calendar,
  Code2,
  Copy,
  ExternalLink,
  FolderGit2,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Shield,
  Terminal,
} from "lucide-react";
import {
  ABOUT_PARAGRAPHS,
  CERTIFICATIONS,
  EXPERIENCES,
  HERO_ROLES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  STATS,
  type ProjectCategory,
  type SkillCategory,
} from "@/data/portfolio";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";
import type { TerrainId } from "./TerrainBackdrop";

function SectionHeader({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description: string;
}) {
  return (
    <Reveal className="mb-10">
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--dota-gold)]">
        <span>{index}</span>
        <span className="reborn-divider flex-1 max-w-28" />
      </div>
      <h2 className="mt-2 font-display text-2xl font-bold tracking-wide text-[var(--dota-text)] sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--dota-subtext)] sm:text-base">
        {description}
      </p>
    </Reveal>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[var(--dota-border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01 // Overview"
          title="About Me"
          description="Bridging software development and network systems engineering with a dedication to robust, scalable solutions."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="reborn-panel rounded-lg p-6 sm:p-7 lg:col-span-7">
            <h3 className="mb-4 font-display text-sm font-semibold tracking-wider text-[var(--dota-gold)] uppercase">
              Background &amp; Focus
            </h3>
            <div className="space-y-4 text-sm leading-relaxed text-[var(--dota-subtext)] sm:text-base">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {STATS.map((stat) => (
              <StaggerItem
                key={stat.label}
                className="reborn-panel flex flex-col justify-between rounded-lg p-5 transition-colors hover:border-[var(--dota-gold)]/60"
              >
                <span className="font-display text-3xl font-bold text-[var(--dota-gold)]">
                  {stat.value}
                </span>
                <div className="mt-3">
                  <p className="text-sm font-semibold text-[var(--dota-text)]">{stat.label}</p>
                  <p className="mt-1 font-mono text-xs text-[var(--dota-muted)]">{stat.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-[var(--dota-border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="02 // Career Path"
          title="Industry Experience"
          description="Hands-on on-the-job training in software engineering and enterprise infrastructure."
        />

        <StaggerGroup className="space-y-6">
          {EXPERIENCES.map((exp) => (
            <StaggerItem
              key={`${exp.company}-${exp.period}`}
              className="reborn-panel rounded-lg p-6 transition-colors hover:border-[var(--dota-gold)]/60 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-lg font-bold text-[var(--dota-text)] sm:text-xl">
                    {exp.role}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 font-mono text-sm text-[var(--dota-gold)]">
                    <Building2 className="h-4 w-4 shrink-0" />
                    <span>{exp.company}</span>
                  </p>
                </div>
                <div className="flex flex-col items-start gap-1 font-mono text-xs text-[var(--dota-muted)] sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded border border-[var(--dota-border)] bg-[var(--dota-slot)] px-2.5 py-1 text-[var(--dota-radiant)]">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.period}
                  </span>
                  <span>
                    {exp.location} · {exp.hours}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--dota-subtext)]">
                {exp.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 24)} className="flex gap-2.5">
                    <span className="mt-1 font-mono text-xs text-[var(--dota-crimson)]">◆</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-[var(--dota-border)] bg-[var(--dota-void)]/80 px-2.5 py-1 font-mono text-xs text-[var(--dota-subtext)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

const ACCENT_MAP: Record<SkillCategory["accent"], string> = {
  mauve: "text-[var(--dota-gold)]",
  blue: "text-[var(--dota-arcane)]",
  teal: "text-[var(--dota-radiant)]",
  peach: "text-[var(--dota-crimson)]",
};

function SkillIcon({
  icon,
  accent,
}: {
  icon: SkillCategory["icon"];
  accent: SkillCategory["accent"];
}) {
  const cls = `h-4 w-4 ${ACCENT_MAP[accent]}`;
  switch (icon) {
    case "code":
      return <Code2 className={cls} />;
    case "cubes":
      return <Layers className={cls} />;
    case "shield":
      return <Shield className={cls} />;
    default:
      return <Terminal className={cls} />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[var(--dota-border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="03 // Loadout"
          title="Technical Skills"
          description="Technologies, frameworks, and methodologies I leverage to design and build systems."
        />

        <Reveal className="mb-6 grid gap-3 sm:grid-cols-3">
          {HERO_ROLES.map((item) => (
            <div
              key={item.role}
              className="reborn-panel flex items-center justify-between rounded-lg px-4 py-3"
            >
              <span className="font-display text-xs font-semibold tracking-wider text-[var(--dota-gold)] uppercase">
                {item.role}
              </span>
              <span className="font-mono text-xs text-[var(--dota-subtext)]">{item.focus}</span>
            </div>
          ))}
        </Reveal>

        <StaggerGroup className="grid gap-6 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => (
            <StaggerItem
              key={category.id}
              className="reborn-panel rounded-lg p-6 transition-colors hover:border-[var(--dota-gold)]/60"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <span className="rounded border border-[var(--dota-border)] bg-[var(--dota-slot)] p-2">
                  <SkillIcon icon={category.icon} accent={category.accent} />
                </span>
                <h3 className="font-display text-sm font-semibold tracking-wider text-[var(--dota-text)] uppercase">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-[var(--dota-border)] bg-[var(--dota-void)]/80 px-3 py-1.5 font-mono text-xs text-[var(--dota-subtext)] transition-colors hover:border-[var(--dota-gold)]/60 hover:text-[var(--dota-gold)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Full-Stack & Web" },
  { id: "software", label: "Software & Apps" },
  { id: "algorithms", label: "DSA & Algorithms" },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter));

  return (
    <section id="projects" className="border-b border-[var(--dota-border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="04 // Works"
          title="Featured Projects"
          description="A selection of applications, systems, and tools I have engineered."
        />

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={`rounded border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-[var(--dota-gold)] bg-gradient-to-b from-[#d9a852] to-[#a9792b] font-semibold text-[#111317]"
                    : "border-[var(--dota-border)] bg-[var(--dota-stone)] text-[var(--dota-subtext)] hover:border-[var(--dota-gold)]/60 hover:text-[var(--dota-text)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="reborn-panel flex flex-col justify-between rounded-lg p-6 transition-colors hover:border-[var(--dota-gold)]/70"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--dota-gold)]">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    {project.filePath}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[var(--dota-text)]">{project.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--dota-subtext)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-6">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--dota-border)] bg-[var(--dota-void)]/80 px-2.5 py-1 font-mono text-xs text-[var(--dota-subtext)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--dota-gold)] hover:underline"
                >
                  <span>{project.linkLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-b border-[var(--dota-border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="05 // Recognition"
          title="Certifications & Honors"
          description="Formal accreditations, academic awards, and speaking engagements."
        />

        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert) => (
            <StaggerItem
              key={cert.title}
              className="reborn-panel flex flex-col justify-between rounded-lg p-5 transition-colors hover:border-[var(--dota-gold)]/60"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <Award className="h-5 w-5 text-[var(--dota-gold)]" />
                  <span className="rounded border border-[var(--dota-gold)]/40 bg-[var(--dota-slot)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--dota-gold)]">
                    {cert.badge}
                  </span>
                </div>
                <h3 className="text-sm font-bold leading-snug text-[var(--dota-text)]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--dota-subtext)]">
                  {cert.issuer}
                </p>
              </div>
              <p className="mt-4 font-mono text-[11px] text-[var(--dota-muted)]">{cert.date}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

export function ContactSection({ onNotify }: { onNotify: (msg: string) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    onNotify("Email copied to clipboard");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`);
    const mailtoBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    onNotify("Opening your mail client...");
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="06 // Connect"
          title="Get In Touch"
          description="Have a question, collaboration idea, or opportunity? Feel free to reach out."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="reborn-panel rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[var(--dota-gold)]" />
                <div>
                  <h3 className="font-mono text-xs uppercase text-[var(--dota-muted)]">Email</h3>
                  <p className="mt-1 text-sm font-medium text-[var(--dota-text)]">{PROFILE.email}</p>
                </div>
              </div>
            </div>

            <div className="reborn-panel rounded-lg p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[var(--dota-radiant)]" />
                <div>
                  <h3 className="font-mono text-xs uppercase text-[var(--dota-muted)]">
                    Location
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--dota-text)]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="reborn-panel rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Linkedin className="mt-0.5 h-5 w-5 text-[var(--dota-arcane)]" />
                <div>
                  <h3 className="font-mono text-xs uppercase text-[var(--dota-muted)]">
                    LinkedIn
                  </h3>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-[var(--dota-arcane)] hover:underline"
                  >
                    marc-rohann-ching
                  </a>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="reborn-panel flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 font-mono text-xs font-semibold text-[var(--dota-text)] transition-colors hover:border-[var(--dota-gold)]"
            >
              <Copy className="h-4 w-4 text-[var(--dota-gold)]" />
              <span>Copy Email Address</span>
            </button>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="reborn-panel space-y-4 rounded-lg p-6 sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-[var(--dota-subtext)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Jane Doe"
                    className="w-full rounded border border-[var(--dota-border)] bg-[var(--dota-void)] px-3.5 py-2.5 text-sm text-[var(--dota-text)] placeholder:text-[var(--dota-muted)] focus:border-[var(--dota-gold)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-[var(--dota-subtext)]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. jane@example.com"
                    className="w-full rounded border border-[var(--dota-border)] bg-[var(--dota-void)] px-3.5 py-2.5 text-sm text-[var(--dota-text)] placeholder:text-[var(--dota-muted)] focus:border-[var(--dota-gold)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs text-[var(--dota-subtext)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Software Engineering Opportunity"
                  className="w-full rounded border border-[var(--dota-border)] bg-[var(--dota-void)] px-3.5 py-2.5 text-sm text-[var(--dota-text)] placeholder:text-[var(--dota-muted)] focus:border-[var(--dota-gold)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-[var(--dota-subtext)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your message here..."
                  className="w-full rounded border border-[var(--dota-border)] bg-[var(--dota-void)] px-3.5 py-2.5 text-sm text-[var(--dota-text)] placeholder:text-[var(--dota-muted)] focus:border-[var(--dota-gold)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded border border-[var(--dota-gold)]/75 bg-gradient-to-b from-[#d9a852] to-[#a9792b] px-5 py-3 text-sm font-semibold text-[#111317] shadow-md transition-opacity hover:opacity-90"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function StatusBarFooter({ onNavigate }: { onNavigate: (id: TerrainId) => void }) {
  return (
    <footer className="border-t border-[var(--dota-border)] bg-[var(--dota-stone)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 font-mono text-xs text-[var(--dota-muted)] sm:px-6">
        <div className="flex items-center gap-3">
          <span className="rounded border border-[var(--dota-gold)]/50 bg-[var(--dota-crimson)]/20 px-2 py-0.5 font-display text-[11px] font-semibold text-[var(--dota-gold)]">
            MRC
          </span>
          <span>&copy; 2026 {PROFILE.name}</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">next.js · reborn hud</span>
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("hero");
            }}
            aria-label="Scroll to top"
            className="inline-flex items-center gap-1 rounded border border-[var(--dota-border)] bg-[var(--dota-void)] px-2.5 py-1 text-[var(--dota-text)] transition-colors hover:border-[var(--dota-gold)] hover:text-[var(--dota-gold)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
