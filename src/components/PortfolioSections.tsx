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
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  STATS,
  type ProjectCategory,
  type SkillCategory,
} from "@/data/portfolio";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";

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
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--ctp-mauve)]">
        <span>{index}</span>
        <span className="h-px w-8 bg-[var(--ctp-surface1)]" />
      </div>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ctp-text)] sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ctp-subtext0)] sm:text-base">
        {description}
      </p>
    </Reveal>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[var(--ctp-surface0)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01. overview"
          title="About Me"
          description="Bridging software development and network systems engineering with a dedication to robust, scalable solutions."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="rounded-xl border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-6 sm:p-7 lg:col-span-7">
            <h3 className="mb-4 font-mono text-sm font-semibold text-[var(--ctp-blue)]">
              // who_i_am.md
            </h3>
            <div className="space-y-4 text-sm leading-relaxed text-[var(--ctp-subtext1)] sm:text-base">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {STATS.map((stat) => (
              <StaggerItem
                key={stat.label}
                className="flex flex-col justify-between rounded-xl border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-5 transition-colors hover:border-[var(--ctp-surface2)]"
              >
                <span className="font-mono text-3xl font-bold text-[var(--ctp-mauve)]">
                  {stat.value}
                </span>
                <div className="mt-3">
                  <p className="text-sm font-semibold text-[var(--ctp-text)]">{stat.label}</p>
                  <p className="mt-1 font-mono text-xs text-[var(--ctp-subtext0)]">{stat.detail}</p>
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
    <section id="experience" className="border-b border-[var(--ctp-surface0)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="02. career_path"
          title="Industry Experience"
          description="Hands-on on-the-job training in software engineering and enterprise infrastructure."
        />

        <StaggerGroup className="space-y-6">
          {EXPERIENCES.map((exp) => (
            <StaggerItem
              key={`${exp.company}-${exp.period}`}
              className="rounded-xl border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-6 transition-colors hover:border-[var(--ctp-surface2)] sm:p-7"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-lg font-bold text-[var(--ctp-text)] sm:text-xl">
                    {exp.role}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 font-mono text-sm text-[var(--ctp-blue)]">
                    <Building2 className="h-4 w-4 shrink-0" />
                    <span>{exp.company}</span>
                  </p>
                </div>
                <div className="flex flex-col items-start gap-1 font-mono text-xs text-[var(--ctp-subtext0)] sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--ctp-surface0)] px-2.5 py-1 text-[var(--ctp-green)]">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.period}
                  </span>
                  <span>
                    {exp.location} · {exp.hours}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--ctp-subtext1)]">
                {exp.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 24)} className="flex gap-2.5">
                    <span className="mt-1 font-mono text-xs text-[var(--ctp-mauve)]">&gt;</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[var(--ctp-surface1)] bg-[var(--ctp-base)] px-2.5 py-1 font-mono text-xs text-[var(--ctp-subtext1)]"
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
  mauve: "text-[var(--ctp-mauve)]",
  blue: "text-[var(--ctp-blue)]",
  teal: "text-[var(--ctp-teal)]",
  peach: "text-[var(--ctp-peach)]",
};

function SkillIcon({ icon, accent }: { icon: SkillCategory["icon"]; accent: SkillCategory["accent"] }) {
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
    <section id="skills" className="border-b border-[var(--ctp-surface0)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="03. toolkit"
          title="Technical Skills"
          description="Technologies, frameworks, and methodologies I leverage to design and build systems."
        />

        <StaggerGroup className="grid gap-6 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => (
            <StaggerItem
              key={category.id}
              className="rounded-xl border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-6 transition-colors hover:border-[var(--ctp-surface2)]"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <span className="rounded-lg bg-[var(--ctp-surface0)] p-2">
                  <SkillIcon icon={category.icon} accent={category.accent} />
                </span>
                <h3 className="font-mono text-sm font-semibold text-[var(--ctp-text)]">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[var(--ctp-surface1)] bg-[var(--ctp-base)] px-3 py-1 font-mono text-xs text-[var(--ctp-subtext1)]"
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
  { id: "all", label: "all" },
  { id: "web", label: "full-stack & web" },
  { id: "software", label: "software & apps" },
  { id: "algorithms", label: "dsa & algorithms" },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter));

  return (
    <section id="projects" className="border-b border-[var(--ctp-surface0)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="04. works"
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
                className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-[var(--ctp-mauve)] bg-[var(--ctp-mauve)] font-semibold text-[var(--ctp-crust)]"
                    : "border-[var(--ctp-surface1)] bg-[var(--ctp-mantle)] text-[var(--ctp-subtext0)] hover:border-[var(--ctp-surface2)] hover:text-[var(--ctp-text)]"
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
              className="flex flex-col justify-between rounded-xl border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-6 transition-colors hover:border-[var(--ctp-mauve)]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ctp-sapphire)]">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    {project.filePath}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[var(--ctp-text)]">{project.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ctp-subtext0)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-6">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[var(--ctp-surface0)] px-2.5 py-1 font-mono text-xs text-[var(--ctp-subtext1)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--ctp-mauve)] hover:underline"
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
    <section id="certifications" className="border-b border-[var(--ctp-surface0)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="05. recognition"
          title="Certifications & Honors"
          description="Formal accreditations, academic awards, and speaking engagements."
        />

        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert) => (
            <StaggerItem
              key={cert.title}
              className="flex flex-col justify-between rounded-xl border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-5 transition-colors hover:border-[var(--ctp-surface2)]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <Award className="h-5 w-5 text-[var(--ctp-yellow)]" />
                  <span className="rounded bg-[var(--ctp-surface0)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--ctp-teal)]">
                    {cert.badge}
                  </span>
                </div>
                <h3 className="text-sm font-bold leading-snug text-[var(--ctp-text)]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ctp-subtext0)]">
                  {cert.issuer}
                </p>
              </div>
              <p className="mt-4 font-mono text-[11px] text-[var(--ctp-subtext1)]">{cert.date}</p>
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
          index="06. connect"
          title="Get In Touch"
          description="Have a question, collaboration idea, or opportunity? Feel free to reach out."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-5">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[var(--ctp-mauve)]" />
                <div>
                  <h3 className="font-mono text-xs uppercase text-[var(--ctp-subtext0)]">Email</h3>
                  <p className="mt-1 text-sm font-medium text-[var(--ctp-text)]">{PROFILE.email}</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[var(--ctp-green)]" />
                <div>
                  <h3 className="font-mono text-xs uppercase text-[var(--ctp-subtext0)]">
                    Location
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--ctp-text)]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-5">
              <div className="flex items-start gap-3">
                <Linkedin className="mt-0.5 h-5 w-5 text-[var(--ctp-blue)]" />
                <div>
                  <h3 className="font-mono text-xs uppercase text-[var(--ctp-subtext0)]">
                    LinkedIn
                  </h3>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-[var(--ctp-sapphire)] hover:underline"
                  >
                    marc-rohann-ching
                  </a>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--ctp-surface1)] bg-[var(--ctp-mantle)] px-4 py-3 font-mono text-xs font-semibold text-[var(--ctp-text)] transition-colors hover:border-[var(--ctp-mauve)]"
            >
              <Copy className="h-4 w-4 text-[var(--ctp-mauve)]" />
              <span>Copy Email Address</span>
            </button>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-xl border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] p-6 sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-[var(--ctp-subtext1)]"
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
                    className="w-full rounded-lg border border-[var(--ctp-surface1)] bg-[var(--ctp-base)] px-3.5 py-2.5 text-sm text-[var(--ctp-text)] placeholder:text-[var(--ctp-overlay0)] focus:border-[var(--ctp-mauve)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-[var(--ctp-subtext1)]"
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
                    className="w-full rounded-lg border border-[var(--ctp-surface1)] bg-[var(--ctp-base)] px-3.5 py-2.5 text-sm text-[var(--ctp-text)] placeholder:text-[var(--ctp-overlay0)] focus:border-[var(--ctp-mauve)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs text-[var(--ctp-subtext1)]"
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
                  className="w-full rounded-lg border border-[var(--ctp-surface1)] bg-[var(--ctp-base)] px-3.5 py-2.5 text-sm text-[var(--ctp-text)] placeholder:text-[var(--ctp-overlay0)] focus:border-[var(--ctp-mauve)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-[var(--ctp-subtext1)]"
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
                  className="w-full rounded-lg border border-[var(--ctp-surface1)] bg-[var(--ctp-base)] px-3.5 py-2.5 text-sm text-[var(--ctp-text)] placeholder:text-[var(--ctp-overlay0)] focus:border-[var(--ctp-mauve)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ctp-mauve)] px-5 py-3 font-mono text-sm font-semibold text-[var(--ctp-crust)] transition-opacity hover:opacity-90"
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

export function StatusBarFooter() {
  return (
    <footer className="border-t border-[var(--ctp-surface0)] bg-[var(--ctp-crust)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 font-mono text-xs text-[var(--ctp-subtext0)] sm:px-6">
        <div className="flex items-center gap-3">
          <span className="rounded bg-[var(--ctp-mauve)] px-2 py-0.5 font-semibold text-[var(--ctp-crust)]">
            MAIN
          </span>
          <span>&copy; 2026 {PROFILE.name}</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">utf-8 · next.js · catppuccin</span>
          <a
            href="#hero"
            aria-label="Scroll to top"
            className="inline-flex items-center gap-1 rounded border border-[var(--ctp-surface1)] bg-[var(--ctp-mantle)] px-2.5 py-1 text-[var(--ctp-text)] transition-colors hover:border-[var(--ctp-mauve)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
