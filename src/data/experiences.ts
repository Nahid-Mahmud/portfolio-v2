export interface ExperienceItem {
  company: string;
  location: string;
  position: string;
  period: string;
  duration: string;
  current: boolean;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    company: "StayLah Travel Group",
    location: "Kuala Lumpur, Malaysia",
    position: "Full Stack Developer",
    period: "May 2026 - Oct 2026",
    duration: "6 mos",
    current: true,
    responsibilities: [
      "Merged 124+ PRs across 3 repositories, delivering major frontend features and UI improvements.",
      "Delivered 65 PRs for the core frontend, including dashboards, reports, calendars, filters, and responsive components.",
      "Contributed across 3 applications, improving UX, functionality, and frontend consistency.",
    ],
    technologies: ["Next.js", "TypeScript", "RTK Query", "Prisma", "Mongoose", "MongoDB", "PostgreSQL", "VPS"],
  },
  {
    company: "ExecuteML",
    location: "Dover, Delaware, USA",
    position: "Full-Stack Developer",
    period: "Sep 2025 - Jan 2026",
    duration: "4 mos",
    current: false,
    responsibilities: [
      "Built a RAG-powered AI interface with RTK Query and optimistic updates for zero-latency real-time UX.",
      "Fixed 50+ responsive UI bugs and built a pixel-accurate grid Timeline/Calendar across all device scales.",
      "Collaborated with data science teams to integrate AI-driven features into scalable web applications.",
    ],
    technologies: ["Next.js", "TypeScript", "RTK Query", "Prisma", "Mongoose", "MongoDB", "PostgreSQL"],
  },
  {
    company: "SM Technology",
    location: "Dhaka, Bangladesh",
    position: "Full Stack Developer",
    period: "Aug 2024 - Apr 2025",
    duration: "8 mos",
    current: false,
    responsibilities: [
      "Built 100% responsive React/Next.js UIs with TypeScript, improving page speed by 20% using SSG/SSR.",
      "Increased Google search visibility by 80% through SEO-focused frontend optimization.",
      "Led a frontend team of 12 developers, overseeing task distribution.",
      "Configured VPS and maintained CI/CD pipelines.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Express", "Prisma", "MongoDB", "PostgreSQL", "VPS"],
  },
];
