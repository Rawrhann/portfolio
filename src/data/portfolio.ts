export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  hours: string;
  bullets: string[];
  tags: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: "code" | "cubes" | "shield" | "terminal";
  accent: "mauve" | "blue" | "teal" | "peach";
  items: string[];
}

export type ProjectCategory = "all" | "web" | "software" | "algorithms";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  categories: Exclude<ProjectCategory, "all">[];
  tags: string[];
  link: string;
  linkLabel: string;
  filePath: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  badge: string;
}

export interface HeroAbility {
  hotkey: "Q" | "W" | "E" | "R";
  name: string;
  kind: "Active" | "Passive" | "Toggle" | "Ultimate";
  stack: string;
  description: string;
}

export const HERO_ABILITIES: HeroAbility[] = [
  {
    hotkey: "Q",
    name: "Full-Stack Forge",
    kind: "Active",
    stack: "Laravel 12 · Next.js · React",
    description:
      "Architects end-to-end web apps, relational databases, RBAC auth systems, and responsive UIs.",
  },
  {
    hotkey: "W",
    name: "Network Ward",
    kind: "Passive",
    stack: "Cisco CCNA · Aruba Central",
    description:
      "Configures enterprise onboarding, subnetting, and multi-site wireless health monitoring.",
  },
  {
    hotkey: "E",
    name: "Cloud Sentinel",
    kind: "Toggle",
    stack: "AWS Security Hub · Qualys · XDR",
    description:
      "Triages XDR security alerts, remediates cloud vulnerabilities, and documents incident responses.",
  },
  {
    hotkey: "R",
    name: "Containerize & Ship",
    kind: "Ultimate",
    stack: "Docker · WSL · Playwright",
    description:
      "Packages reproducible dev environments and enforces regression-free releases with E2E tests.",
  },
];

export const HERO_ROLES = [
  { role: "Core / Builder", focus: "Full-Stack Web & APIs" },
  { role: "Guardian", focus: "Enterprise Networking & Security" },
  { role: "Tactician", focus: "Automated Testing & Containers" },
];

export const PROFILE = {
  name: "Marc Rohann M. Ching",
  shortName: "Marc Rohann Ching",
  handle: "MRC",
  role: "Software Developer & Computer Engineer",
  headlineRoles: [
    "Full-Stack Software Developer",
    "Computer Engineering Student",
    "Cisco CCNA Certified",
    "Cybersecurity & Networking Enthusiast",
  ],
  summary:
    "Computer Engineering student at the Polytechnic University of the Philippines with a strong focus on full-stack software engineering and network infrastructure. Cisco CCNA Certified with completed internships in Laravel backend development and enterprise cybersecurity.",
  email: "rohannching19@gmail.com",
  location: "Guadalupe Nuevo, Makati City, Philippines",
  github: "https://github.com/Rawrhann",
  linkedin: "https://www.linkedin.com/in/marc-rohann-ching-962973167/",
  resumePath: "/resume.pdf",
  avatarPath: "/images/profile.png",
  siteUrl: "https://portfolio-rawrhann.vercel.app",
};

export const STATS = [
  {
    value: "2+",
    label: "Internships Completed",
    detail: "Software Dev & Cybersecurity",
  },
  {
    value: "1.00",
    label: "Top Academic Standing",
    detail: "PUP President's Lister (1.00–1.50 GWA)",
  },
  {
    value: "CCNA",
    label: "Cisco Certified",
    detail: "Introduction to Networks (ITN)",
  },
  {
    value: "550+",
    label: "Practicum Hours",
    detail: "Industry Experience Rendered",
  },
];

export const ABOUT_PARAGRAPHS = [
  "I am a Computer Engineering student specializing in software development. With a strong foundation in both software architectures and hardware systems, I build web applications, design backend APIs, and configure network environments.",
  "Currently pursuing my Bachelor of Science in Computer Engineering at PUP Sta. Mesa, Manila, where I maintained President's Lister standing throughout my 1st and 2nd academic years. Prior to college, I graduated with High Honors and as a Dean's Lister in STEM from the Higher School ng UMAK (HSU).",
  "I am passionate about problem-solving, clean code design, cloud security, and building intuitive digital tools that solve real problems.",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Development Intern",
    company: "CliqueHa Information Services OPC",
    period: "July 2026 – August 2026",
    location: "Quezon City & Makati City, Philippines",
    hours: "253 Hours Completed",
    bullets: [
      "Developed robust backend models, database migrations, and Eloquent ORM relationships using Laravel 12 framework.",
      "Engineered authentication systems, role-based access control (RBAC), and interactive Kanban task management modules.",
      "Configured containerized development environments utilizing Docker and Windows Subsystem for Linux (WSL).",
      "Implemented automated end-to-end testing with Playwright to verify workflow integrity and ensure regression-free releases.",
    ],
    tags: ["Laravel 12", "PHP", "Docker", "WSL", "Playwright", "MySQL", "REST APIs"],
  },
  {
    role: "Cybersecurity & Networking Intern",
    company: "Goldilocks Bakeshop Inc.",
    period: "July 2025 – September 2025",
    location: "Greenfield Tower, Mandaluyong City",
    hours: "300 Hours Completed",
    bullets: [
      "Configured and rolled out Aruba Onboard network authentication across corporate laptops and food plant user devices.",
      "Monitored multi-site network health, access points, and traffic using Aruba Central cloud management.",
      "Assisted in AWS cloud vulnerability remediation and security posture monitoring through AWS Security Hub and Qualys.",
      "Investigated security event alerts and generated comprehensive incident reports for Extended Detection and Response (XDR) tickets.",
    ],
    tags: [
      "Aruba Central",
      "Aruba Onboard",
      "AWS Security Hub",
      "Qualys",
      "Palo Alto Networks",
      "XDR Incident Analysis",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    icon: "code",
    accent: "mauve",
    items: ["Python", "JavaScript", "TypeScript", "PHP", "HTML5", "CSS3", "SQL", "C++"],
  },
  {
    id: "frameworks",
    title: "Frameworks & Web",
    icon: "cubes",
    accent: "blue",
    items: [
      "Laravel 12",
      "Next.js",
      "React",
      "Flask",
      "Vite",
      "Tailwind CSS",
      "Bootstrap",
      "CustomTkinter",
    ],
  },
  {
    id: "security",
    title: "Networking & Security",
    icon: "shield",
    accent: "teal",
    items: [
      "Cisco CCNA",
      "Aruba Central",
      "AWS Security Hub",
      "Qualys",
      "TCP/IP & Subnetting",
      "XDR Ticket Analysis",
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    icon: "terminal",
    accent: "peach",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "WSL & Linux",
      "Playwright",
      "MySQL & MariaDB",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "kanban",
    title: "Enterprise Task & Kanban System",
    description:
      "Full-featured enterprise task and kanban project management web application. Features role-based access control, relational database architecture, Docker containerization, and automated Playwright test suites.",
    categories: ["web"],
    tags: ["Laravel 12", "PHP", "Docker", "Playwright", "MySQL"],
    link: "https://github.com/Rawrhann",
    linkLabel: "Source Code",
    filePath: "~/projects/enterprise-kanban",
  },
  {
    id: "curricular",
    title: "Collaborative Curricular Activity Management",
    description:
      "Desktop and backend application built to track and manage student co-curricular activities. Developed using CustomTkinter for a polished desktop interface, backed by Flask and Flask-SQLAlchemy (SQLite3) for persistent data storage.",
    categories: ["software"],
    tags: ["Python", "Flask", "SQLite3", "CustomTkinter"],
    link: "https://github.com/Rawrhann",
    linkLabel: "Source Code",
    filePath: "~/projects/curricular-tracker",
  },
  {
    id: "dsa-visualizer",
    title: "Interactive DSA Visualizer & Mini-Games",
    description:
      "Interactive web application showcasing Data Structures and Algorithms visualizers alongside algorithmic minigames (Tic-Tac-Toe, Tower of Hanoi, Stack & Queue Garage Simulator, and Binary Search Tree traversals).",
    categories: ["algorithms", "web"],
    tags: ["React", "Vite", "JavaScript", "Algorithms"],
    link: "https://github.com/Rawrhann",
    linkLabel: "Source Code",
    filePath: "~/projects/dsa-visualizer",
  },
  {
    id: "arduino-sensor",
    title: "Arduino Heat & Gas Sensor Safety System",
    description:
      "Investigatory hardware-software engineering project implementing sensor telemetry, threshold monitoring, and automated alerts for environmental heat and hazardous gas detection using microcontrollers.",
    categories: ["software"],
    tags: ["Arduino", "C++", "Sensors", "Hardware"],
    link: "https://github.com/Rawrhann",
    linkLabel: "Documentation",
    filePath: "~/projects/arduino-safety",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy / PUP Sta. Mesa College of Engineering",
    date: "Issued: February 26, 2026",
    badge: "CERT",
  },
  {
    title: "Second Year President's Lister",
    issuer: "Polytechnic University of the Philippines (GWA 1.00–1.50)",
    date: "Academic Year 2024–2025",
    badge: "HONOR",
  },
  {
    title: "First Year President's Lister",
    issuer: "Polytechnic University of the Philippines (GWA 1.00–1.50)",
    date: "Academic Year 2023–2024",
    badge: "HONOR",
  },
  {
    title: "Bootcamp Speaker",
    issuer: '"Ready to Deploy: ICpEP SE – PUP Manila Skills Bootcamp"',
    date: "Year: 2026",
    badge: "SPEAKER",
  },
];
