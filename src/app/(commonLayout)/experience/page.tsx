import { Metadata } from "next";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";

export const metadata: Metadata = {
  title: "Professional Experience - Md. Nahid Mahmud",
  description: "My professional journey...",
  openGraph: {
    title: "Professional Experience - Md. Nahid Mahmud",
    description:
      "Explore my professional journey as a Full Stack Developer, showcasing my skills, achievements, and technologies used.",
    url: "https://nahid-mahmud.xyz/experience",
    siteName: "Your Portfolio",
    images: [
      {
        url: "/professionalExperience.png",
        width: 1200,
        height: 630,
        alt: "Professional Experience",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Experience - Md. Nahid Mahmud",
    description:
      "Explore my professional journey as a Full Stack Developer, showcasing my skills, achievements, and technologies used.",
    images: ["/professionalExperience.png"],
  },
};

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">Experience</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            A timeline of my professional career and technical milestones.
          </p>
        </div>

        <ExperienceTimeline spacingClassName="space-y-16" />
      </div>
    </div>
  );
}
